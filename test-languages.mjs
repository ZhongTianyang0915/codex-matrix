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
    return {one,select,buttons:nodes.filter(n=>n.tag==='button'),events,data};
}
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
