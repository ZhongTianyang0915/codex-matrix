import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const code=readFileSync(process.argv[2] || new URL('./matrix-effect.js',import.meta.url),'utf8');
const glyphKey='codex-matrix.glyphs.v1';
const rainKey='codex-matrix.rain.v1';
const languageKey='codex-matrix.language.v1';

function simulate(data=new Map(),blocked=false){
    const nodes=[];
    const painted=[];
    const windowEvents={};
    const timers=new Map();
    let timerId=0;
    class Element {
        constructor(tag){
            Object.assign(this,{tag,style:{},dataset:{},children:[],events:{},isConnected:true});
            nodes.push(this);
        }
        setAttribute(name,value){this[name]=value}
        append(...children){
            for(const child of children){child.parentNode=this;this.children.push(child)}
        }
        before(child){
            const siblings=this.parentNode.children;
            child.parentNode=this.parentNode;
            siblings.splice(siblings.indexOf(this),0,child);
        }
        attachShadow(){return new Element('shadow')}
        addEventListener(name,handler){(this.events[name]??=[]).push(handler)}
        dispatch(name,event={}){for(const handler of this.events[name]||[])handler(event)}
        click(){this.onclick?.()}
        remove(){this.isConnected=false}
        focus(){}
        getContext(){return {setTransform(){},clearRect(){},fillText(value){painted.push(value)}}}
        set innerHTML(value){assert.fail(`Unexpected HTML parsing of ${value}`)}
    }
    const env={
        navigator:{language:'en'},
        CSSStyleSheet:class{replaceSync(){}},
        document:{getElementById:()=>null,body:new Element('body'),adoptedStyleSheets:[],hidden:false,
            createElement(tag){
                const node=new Element(tag);
                if(tag==='div'){node.clientWidth=700;node.clientHeight=250}
                return node;
            },addEventListener(){}},
        getComputedStyle:()=>({position:'absolute',pointerEvents:'none'}),
        localStorage:{getItem:key=>data.get(key)??null,setItem(key,value){
            if(blocked)throw Error('readonly');
            data.set(key,value);
        }},
        matchMedia:()=>({matches:false,addEventListener(){}}),
        window:{addEventListener(name,handler,capture=false){
            (windowEvents[name]??=[]).push({handler,capture});
        }},
        setTimeout(callback){const id=++timerId;timers.set(id,callback);return id},
        clearTimeout(id){timers.delete(id)},
        performance:{now:()=>50},
        devicePixelRatio:1,
        __localMatrixSkipIntro:true
    };
    const context=vm.createContext(env);
    vm.runInContext('Math.random = () => .5',context);
    assert.equal(vm.runInContext(code,context),true);
    const panel=nodes.find(node=>node.className==='glyph-panel');
    assert.ok(panel,'Missing glyph panel');
    assert.equal(panel.parentNode.children[panel.parentNode.children.indexOf(panel)+1].tag,'footer');
    const storage=(key,newValue)=>{
        for(const {handler} of windowEvents.storage)handler({key,newValue});
    };
    const keydown=(fields,focused=null)=>{
        let stopped=false;
        const stop=()=>{stopped=true};
        const event={preventDefault(){},stopPropagation:stop,stopImmediatePropagation:stop,...fields};
        for(const {handler,capture} of windowEvents.keydown){
            if(capture && !stopped)handler(event);
        }
        if(focused && !stopped)focused.dispatch('keydown',event);
        for(const {handler,capture} of windowEvents.keydown){
            if(!capture && !stopped)handler(event);
        }
    };
    const frame=()=>{
        const [first]=timers;
        if(first){timers.delete(first[0]);first[1]()}
        return painted.splice(0);
    };
    const [scripts,custom,note]=panel.children;
    const [simplified,traditional]=scripts.children.map(label=>label.children[0]);
    const [field,apply]=custom.children;
    const [reset,pause]=panel.parentNode.children.find(node=>node.tag==='footer').children;
    const controls=nodes.find(node=>node.id==='local-codex-matrix-controls');
    const enterInField=()=>{
        panel.parentNode.parentNode.activeElement=field;
        let prevented=false;
        let stopped=false;
        controls.dispatch('keydown',{
            key:'Enter',preventDefault(){prevented=true},stopPropagation(){stopped=true}
        });
        assert.equal(stopped,true);
        return prevented;
    };
    return {data,storage,keydown,frame,simplified,traditional,field,apply,note,reset,pause,controls,enterInField,
        slider:nodes.find(node=>node.type==='range')};
}

const saved=app=>JSON.parse(app.data.get(glyphKey));
const setText=(app,value)=>{app.field.value=value;app.field.oninput()};
const setCheck=(field,checked)=>{field.checked=checked;field.onchange()};

const app=simulate();
assert.equal(app.simplified.checked,false);
assert.equal(app.traditional.checked,false);
assert.equal(app.field.value,'');
assert.equal(app.data.has(glyphKey),false);
app.slider.value='76';
app.slider.oninput();
setText(app,'\t漢 汉 A A 🛰🛰 <> &\u00A0\u034f\u0301\u200d\u202e\uFE0F\u{E0100}\ud800\u0001');
assert.equal(app.data.has(glyphKey),false);
app.apply.onclick();
assert.deepEqual(saved(app),{simplified:false,traditional:false,custom:'漢汉A🛰<>&'});
assert.equal(app.field.value,'漢汉A🛰<>&');

setCheck(app.simplified,true);
setCheck(app.traditional,true);
assert.deepEqual(saved(app),{simplified:true,traditional:true,custom:'漢汉A🛰<>&'});
const reopened=simulate(app.data);
assert.equal(reopened.simplified.checked,true);
assert.equal(reopened.traditional.checked,true);
assert.equal(reopened.field.value,'漢汉A🛰<>&');
setText(app,'draft');
setCheck(app.simplified,false);
assert.equal(saved(app).custom,'漢汉A🛰<>&');
app.storage(glyphKey,JSON.stringify({simplified:true,traditional:false,custom:' x x '}));
assert.equal(app.simplified.checked,true);
assert.equal(app.traditional.checked,false);
assert.equal(app.field.value,'draft');
assert.equal(app.slider.value,76);
app.storage(languageKey,'zh-CN');
assert.equal(app.apply.textContent,'应用');
assert.equal(app.field.placeholder,'自定义字符');
app.storage(languageKey,'zh-TW');
assert.equal(app.apply.textContent,'套用');
assert.equal(app.field.placeholder,'自訂字元');
app.storage(languageKey,'en');
assert.equal(app.apply.textContent,'Apply');

const long=Array.from({length:130},(_,i)=>String.fromCodePoint(0x20000+i));
setText(app,long.map(glyph=>glyph+glyph+' ').join(''));
app.apply.onclick();
assert.equal(saved(app).custom,long.slice(0,128).join(''));
setText(app,'\u200D \u0301');
app.apply.onclick();
assert.deepEqual(saved(app),{simplified:true,traditional:false,custom:''});
app.reset.onclick();
assert.deepEqual(saved(app),{simplified:false,traditional:false,custom:''});
assert.equal(JSON.parse(app.data.get(rainKey)).density,100);

const shortcut={code:'KeyM',ctrlKey:true,altKey:true};
app.keydown({...shortcut,getModifierState:name=>name==='AltGraph'});
assert.equal(app.controls.hidden,true);
app.keydown(shortcut);
assert.equal(app.controls.hidden,false);
app.field.dispatch('compositionstart');
setText(app,'選');
assert.equal(app.enterInField(),false);
app.apply.onclick();
assert.equal(saved(app).custom,'');
app.keydown({key:'Escape'},app.controls);
app.keydown({...shortcut,shiftKey:true},app.controls);
assert.equal(app.controls.hidden,false);
assert.equal(app.pause.textContent,'Pause');
app.field.dispatch('compositionend');
assert.equal(app.enterInField(),true);
assert.equal(saved(app).custom,'選');
app.keydown({key:'Escape',isComposing:true},app.controls);
assert.equal(app.controls.hidden,false);
app.keydown({...shortcut,shiftKey:true},app.controls);
assert.equal(app.pause.textContent,'Resume');
app.keydown({key:'Escape'},app.controls);
assert.equal(app.controls.hidden,true);
app.apply.onclick();
assert.equal(saved(app).custom,'選');
assert.equal(app.pause.textContent,'Resume');
assert.deepEqual(app.frame(),[]);

const drawing=simulate();
setText(drawing,'🛰🛰');
drawing.apply.onclick();
const glyphs=drawing.frame();
assert.ok(glyphs.length,'Expected canvas output');
assert.deepEqual([...new Set(glyphs)],['🛰']);
drawing.storage(glyphKey,null);
assert.equal(drawing.field.value,'');
const fallback=drawing.frame();
assert.ok(fallback.length);
assert.ok(fallback.every(glyph=>glyph!=='🛰'));

const malformed=simulate(new Map([[glyphKey,'{"custom":["a"],"simplified":"true","traditional":1}']]));
assert.equal(malformed.simplified.checked,false);
assert.equal(malformed.traditional.checked,false);
assert.equal(malformed.field.value,'');
const readOnly=simulate(new Map(),true);
setText(readOnly,'字');
readOnly.apply.onclick();
assert.equal(readOnly.note.textContent,'Applied for this session only');
assert.deepEqual([...new Set(readOnly.frame())],['字']);

console.log('PASS Matrix glyph controls, Unicode filtering, explicit apply, storage, locale, IME, reset and canvas output');
