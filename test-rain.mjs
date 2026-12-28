import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const code=readFileSync(process.argv[2] || new URL('./matrix-effect.js',import.meta.url),'utf8');
const from=code.indexOf('    // Rain engine:');
const to=code.indexOf('    // End rain engine');
assert.ok(from>=0&&to>from,'rain engine included');
let seed=14;
const math=Object.create(Math);
math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
const engine=vm.runInNewContext(code.slice(from,to)+';({newField, renderField, repertoire, pools})',{Math:math});
const {newField,renderField,repertoire,pools}=engine;
const base=repertoire({});
const letters=new Set(Object.values(pools).join(''));
assert.ok(letters.size>=80);
assert.ok(letters.has('ﾝ')&&letters.has('ﾜ')&&letters.has('0'));
assert.equal(base.chinese.length,0);
assert.ok(repertoire({simplified:true}).chinese.includes('云'));
assert.ok(repertoire({traditional:true}).chinese.includes('雲'));
let strokes=[];
const ctx={font:'',globalAlpha:1,fillStyle:'',fillText(g,x,y){
    strokes.push({g,x,y,alpha:this.globalAlpha,ink:this.fillStyle,font:this.font});
}};
const field=newField(1120,760,100,base);
const paint=(dt,options,opening=0)=>{
    strokes=[];
    renderField(ctx,field,dt,options,opening,1.5);
    return strokes;
};
const defaults={speed:100,opacity:26};
const a=paint(0,defaults);
const b=paint(.05,defaults);
assert.ok(a.length>60);
assert.ok(a.every(s=>letters.has(s.g)&&s.alpha>0&&s.alpha<.45));
assert.ok(new Set(a.map(s=>s.font)).size>=3);
assert.ok(new Set(a.map(s=>s.ink)).size>=4);
const cells=new Set(a.map(s=>s.x+'/'+s.y+'/'+s.g));
assert.ok(b.filter(s=>cells.has(s.x+'/'+s.y+'/'+s.g)).length>b.length*.82,'lit cells stay anchored');
assert.notDeepEqual(a,b);
assert.ok(paint(.05,{speed:100,opacity:0}).length===0);
const intro=paint(0,defaults,1);
assert.ok(Math.max(...intro.map(s=>s.alpha))>Math.max(...a.map(s=>s.alpha)));
for(const w of [265,416,1140,3840]){
    const custom=repertoire({custom:'星🌛'});
    const scene=newField(w,820,200,custom);
    for(let i=0;i<140;i++){
        strokes=[];
        renderField(ctx,scene,.08,{speed:300,opacity:100},0,1.25);
        assert.ok(strokes.every(s=>['星','🌛'].includes(s.g)&&s.x>=0&&s.x<w&&s.alpha>=0&&s.alpha<=1));
        assert.equal(ctx.globalAlpha,1);
    }
}
console.log('PASS default and custom repertoires, anchored cells, depth, opacity, narrow and 4K canvases');
const wide=repertoire({traditional:true});
const standard=newField(960,720,100,wide);
const baseY=standard.streams.map(s=>s.y+s.offset);
const baseX=standard.streams.map(s=>s.x);
const small=newField(960,720,100,wide,standard,70);
const layers=[12,14,16];
for(const [i,s] of small.streams.entries()){
    assert.ok(Math.abs(parseFloat(s.font)-layers[s.depth]*.7)<1e-6);
    assert.ok(Math.abs((s.y+s.offset)*.7-baseY[i])<1e-6,'head position retained');
    assert.equal(s.x,baseX[i]);
}
for(const pct of [50,70,100,125,140,155,200]){
    const scene=newField(476,776,200,wide,undefined,pct);
    const scale=pct/100;
    assert.ok(scene.streams.length>1);
    assert.ok(scene.streams[1].x-scene.streams[0].x>=18*scale-1e-6);
    for(const s of scene.streams)s.y=15;
    strokes=[];
    renderField(ctx,scene,.05,defaults,0,1.5);
    for(const s of scene.streams){
        const drawn=strokes.filter(g=>Math.abs(g.x-s.x)<.5);
        assert.ok(drawn.length>=2);
        assert.ok(Math.abs(parseFloat(drawn[0].font)-layers[s.depth]*scale)<1e-6);
        assert.ok(Math.abs((s.y-15)*scale-s.rate*.05)<1e-6,'size does not change fall velocity');
        for(let i=1;i<drawn.length;i++)assert.ok(drawn[i-1].y-drawn[i].y>=layers[s.depth]*scale);
    }
}
console.log('PASS 50–200% sizing, CJK spacing, position and speed');
