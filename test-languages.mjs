import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const code=readFileSync(process.argv[2] || new URL('./matrix-effect.js',import.meta.url),'utf8');
function simulate(language, data=new Map(), blocked=false) {
    const events={}, nodes=[];
    class Element {
        constructor(tag){Object.assign(this,{tag,style:{},dataset:{},children:[],isConnected:true});nodes.push(this)}
        setAttribute(k,v){this[k]=v}
        append(...list){for(const n of list)n.parentNode=this;this.children.push(...list)}
        before(n){n.parentNode=this.parentNode;this.parentNode.children.splice(this.parentNode.children.indexOf(this),0,n)}
        attachShadow(){return new Element('shadow')}
        addEventListener(){}
        remove(){this.isConnected=false}
        getContext(){return {setTransform(){},clearRect(){}}}
        focus(){}
    }
    const env={
        navigator:{language},CSSStyleSheet:class{replaceSync(){}},
        document:{getElementById:()=>null,body:new Element('body'),adoptedStyleSheets:[],
            createElement:tag=>new Element(tag),addEventListener(){},hidden:false},
        getComputedStyle:()=>({position:'absolute',pointerEvents:'none'}),
        localStorage:{getItem:k=>data.get(k)??null,setItem(k,v){if(blocked)throw Error('readonly');data.set(k,v)}},
        matchMedia:()=>({matches:false,addEventListener(){}}),
        window:{addEventListener(k,cb){(events[k]??=[]).push(cb)}},
        devicePixelRatio:1,setTimeout:()=>1,clearTimeout(){}
    };
    assert.equal(vm.runInNewContext(code,env),true);
    const one=tag=>nodes.find(n=>n.tag===tag);
    const select=one('select');
    assert.ok(select,'Missing language selector');
    return {one,select,buttons:nodes.filter(n=>n.tag==='button'),events,data,nodes};
}
const pref='codex-matrix.rain.v1';
const legacy={density:126,speed:81,opacity:19};
const shared=new Map([[pref,JSON.stringify(legacy)]]);
const original=simulate('zh-HK',shared);
const range=app=>app.nodes.find(n=>n.id==='size');
const size=range(original);
assert.ok(size,'size control must exist');
assert.deepEqual([size.min,size.max,size.step,size.value].map(Number),[50,200,5,100]);
assert.equal(shared.get(pref),JSON.stringify(legacy),'no preference write on upgrade');
size.value=145;size.oninput();
assert.deepEqual(JSON.parse(shared.get(pref)),{...legacy,size:145});
assert.equal(range(simulate('en',shared)).value,145);
for(const [lang,label] of [['en','Rain size'],['zh-CN','字符大小'],['zh-TW','字元大小']]){
    original.select.value=lang;original.select.onchange();
    const caption=original.nodes.find(n=>n.htmlFor==='size');
    assert.equal(caption.children[0].textContent,label);
    assert.equal(size.value,145);
}
for(const [raw,value] of [[0,50],[500,200],[121,120],['200',100],[null,100],[undefined,100]]){
    for(const cb of original.events.storage)cb({key:pref,newValue:JSON.stringify({...legacy,size:raw})});
    assert.equal(size.value,value);
}
size.value=185;size.oninput();
original.buttons[1].onclick();
assert.equal(size.value,100);
console.log('PASS size bounds, upgrade from three sliders, reload, language, sync and reset');
const app=simulate('zh-HK');
assert.equal(app.select.value,'zh-TW');
assert.equal(app.buttons[0].textContent,'關閉');
const slider=app.one('input');
slider.value=76;slider.oninput();
for(const [lang,close,pause,resume] of [['en','Close','Pause','Resume'],['zh-CN','关闭','暂停','继续'],['zh-TW','關閉','暫停','繼續']]){
    app.select.value=lang;app.select.onchange();
    assert.equal(app.buttons[0].textContent,close);
    assert.equal(app.buttons[2].textContent,pause);
    app.buttons[2].onclick();assert.equal(app.buttons[2].textContent,resume);
    app.buttons[2].onclick();assert.equal(slider.value,76);
    assert.equal(simulate('de',app.data).select.value,lang);
}
const peer=simulate('en');
for(const cb of peer.events.storage)cb({key:'codex-matrix.language.v1',newValue:'zh-CN'});
assert.equal(peer.buttons[0].textContent,'关闭');
assert.equal(simulate('zh-SG').select.value,'zh-CN');
assert.equal(simulate('fr-FR').select.value,'en');
const noStorage=simulate('en',new Map(),true);
noStorage.select.value='zh-TW';noStorage.select.onchange();
assert.equal(noStorage.buttons[0].textContent,'關閉');
console.log('PASS Matrix language selection, controls, persistence, fallback, cross-pane updates and slider preservation');
