(() => {
    const id = 'local-codex-matrix';
    if (document.getElementById(id)) return true;
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx || !document.body) return false;

    const host = document.createElement('div');
    host.id = id;
    host.dataset.rainVersion = '1.5.0';
    host.dataset.rainClear = 'full';
    host.setAttribute('aria-hidden', 'true');
    host.style.cssText = 'position:fixed;inset:0;z-index:2147483000;pointer-events:none;overflow:hidden';
    const shadow = host.attachShadow({ mode: 'closed' });
    const effect = new CSSStyleSheet();
    effect.replaceSync(`
      canvas { position:absolute;inset:0;width:100%;height:100% }
      .intro { position:absolute;inset:0;display:grid;place-content:center;text-align:center;
        background:radial-gradient(ellipse 48% 55% at center,#0b2619 0%,#04110a 58%,#030603 100%);
        color:#A9EBBA;font:16px "Fusion Pixel 12px Mono zh-Hant",Consolas,monospace;
        transition:opacity .32s ease; }
      .intro[data-done] { opacity:0 }
      .title { font-size:clamp(28px,8vw,106px); letter-spacing:.22em;
        margin-inline-start:.22em; text-shadow:0 0 32px #38d36370; }
      .meter { height:1px;background:#225338;margin-top:18px;overflow:hidden }
      .meter::after { content:"";display:block;height:1px;width:100%;background:#38D363;
        transform-origin:center;animation:fill .86s cubic-bezier(.2,.65,.3,1) both }
      .intro small { margin-top:13px;color:#8abf98;letter-spacing:.10em }
      @keyframes fill { from { transform:scaleX(0) } to { transform:scaleX(1) } }
    `);
    shadow.adoptedStyleSheets = [effect];
    const intro = document.createElement('div');
    intro.className = 'intro';
    const title = document.createElement('div');
    title.className = 'title';
    title.textContent = 'MATRIX';
    const meter = document.createElement('div');
    meter.className = 'meter';
    const hint = document.createElement('small');
    const langKey='codex-matrix.language.v1';
    const copy={
        en:{title:'Matrix rain',language:'Language',skip:'Skip',density:'Density',size:'Rain size',speed:'Speed',opacity:'Opacity',close:'Close',pause:'Pause',resume:'Resume',reset:'Reset',reduced:'Reduced motion is enabled',temporary:'This session only'},
        'zh-CN':{title:'Matrix 字符雨',language:'语言',skip:'跳过',density:'密度',size:'字符大小',speed:'速度',opacity:'不透明度',close:'关闭',pause:'暂停',resume:'继续',reset:'重置',reduced:'系统已启用减少动态效果',temporary:'仅本次生效'},
        'zh-TW':{title:'Matrix 字元雨',language:'語言',skip:'略過',density:'密度',size:'字元大小',speed:'速度',opacity:'不透明度',close:'關閉',pause:'暫停',resume:'繼續',reset:'重設',reduced:'系統已啟用減少動態效果',temporary:'僅本次有效'}
    };
    const preferred=globalThis.navigator?.language || 'en';
    const fallback=/^zh-(TW|HK|MO|Hant|CHT)\b/i.test(preferred)?'zh-TW':/^zh\b/i.test(preferred)?'zh-CN':'en';
    const locale=value=>Object.hasOwn(copy,value)?value:fallback;
    let language=fallback;
    try{language=locale(localStorage.getItem(langKey))}catch{}
    let words=copy[language];
    hint.textContent='Esc · '+words.skip;
    intro.append(title, meter, hint);
    shadow.append(intro, canvas);
    document.body.append(host);
    if (getComputedStyle(intro).position !== 'absolute' || getComputedStyle(host).pointerEvents !== 'none') {
        host.remove();
        return false;
    }

    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    // Rain engine: each stream writes into fixed cells, with a fractional
    // hand-off between the two leading glyphs. No text or window content is read.
    const pools = {
        kana:'ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜｦﾝｧｨｩｪｫｬｭｮｯ',
        digits:'0123456789', signs:'+-*/=<>:;|[]{}#%!?~', hex:'ABCDEF'
    };
    // Each pair is a different shape, so the switches have a visible effect.
    const forms=[
        '云风电龙门辉雾梦树叶蓝绿银镜时间线网声万众变点闪灯环虚数轨迹飞鱼归远长画书尘鸟听静轮转绮',
        '雲風電龍門輝霧夢樹葉藍綠銀鏡時間線網聲萬眾變點閃燈環虛數軌跡飛魚歸遠長畫書塵鳥聽靜輪轉綺'
    ];
    function repertoire(options) {
        const custom=Array.from(new Set(options.custom || ''));
        const chinese=Array.from(new Set((options.simplified?forms[0]:'')+(options.traditional?forms[1]:'')));
        return {custom,chinese,wide:chinese.length>0 || custom.some(c=>c.codePointAt(0)>255 && !/[ｦ-ﾟ]/.test(c))};
    }
    function glyph(set,last) {
        const pick=chars=>chars[Math.floor(Math.random()*chars.length)];
        let next;
        for(let i=0;i<3;i++) {
            if(set.chinese.length && Math.random()<.18) next=pick(set.chinese);
            else if(set.custom.length) next=pick(set.custom);
            else {
                const roll=Math.random();
                next=pick(roll<.6?pools.kana:roll<.82?pools.digits:roll<.95?pools.signs:pools.hex);
            }
            if(next!==last) break;
        }
        return next;
    }
    const layers = [
        {px:12,pitch:15,min:9,span:7,rate:3.1,shine:.62},
        {px:14,pitch:17,min:12,span:9,rate:5.0,shine:.86},
        {px:16,pitch:19,min:15,span:11,rate:6.4,shine:1}
    ];
    const typeface='"Fusion Pixel 12px Mono zh-Hant", Consolas, monospace';
    const tones=['#26B47F','#39DC87','#56EF93'];
    function normalizeSize(value) {
        return Number.isFinite(value) ? Math.min(200, Math.max(50, Math.round(value/5)*5)) : 100;
    }
    function newField(w,h,density,set,old,sizePct=100) {
        const scale=normalizeSize(sizePct)/100;
        const ideal=(w<620?25:22)*100/density;
        const count=Math.max(1,Math.min(400,Math.floor(w/Math.max((set.wide?18:11)*scale,ideal))));
        const gap=w/count;
        const streams=[];
        for(let n=0;n<count;n++) {
            const prev=old?.streams[n];
            const lane=(n+.5)/count;
            const edge=Math.abs(lane-.5)*2;
            const depth=prev?.depth ?? (Math.random()<.29?0:Math.random()<.65?1:2);
            const layer=layers[depth];
            const pitch=layer.pitch*scale;
            const s=prev || {depth, y:(Math.random()*(h+150)-50)/pitch, offset:Math.random(),
                rate:layer.rate*(.76+Math.random()*.53),light:.80+Math.random()*.20,
                len:layer.min+Math.floor(Math.random()*layer.span),trail:[]};
            if(!prev || old.set!==set) {
                s.trail=[];
                for(let j=0;j<s.len;j++)s.trail.push(glyph(set,s.trail[j-1]));
            }
            s.x=gap*(n+.5);
            s.weight=layer.shine*s.light*(.29+1.38*edge*edge);
            // Maintain head position in CSS pixels while the cell spacing changes.
            if(prev && prev.pitch!==pitch)s.y=(s.y+s.offset)*prev.pitch/pitch-s.offset;
            s.pitch=pitch;
            s.font=Number((layer.px*scale).toFixed(2))+'px '+typeface;
            streams.push(s);
        }
        return {w,h,streams,set,scale,glow:old?.glow};
    }

    function renderField(ctx,field,dt,settings,opening,ratio) {
        const {w,h,streams,set,scale}=field;
        if(settings.opacity<=0 || !w || !h)return;
        const snap=n=>Math.round(n*ratio)/ratio;
        ctx.textAlign='center';
        ctx.textBaseline='middle';
        for(const s of streams) {
            const layer=layers[s.depth];
            const before=Math.floor(s.y);
            s.y+=dt*s.rate*settings.speed/(100*scale);
            const front=Math.floor(s.y);
            if((front-s.len)*s.pitch>h){
                s.y=-1-Math.random()*7;
                s.rate=layer.rate*(.76+Math.random()*.53);
                continue;
            }
            for(let j=before;j<front;j++) {
                s.trail.pop();
                s.trail.unshift(glyph(set,s.trail[0]));
                if(Math.random()<.22) {
                    const k=2+Math.floor(Math.random()*(s.len-3));
                    s.trail[k]=glyph(set,s.trail[k-1]);
                }
            }
            const f=s.y-front;
            const blend=f*f*(3-2*f);
            const x=snap(s.x);
            const distance=Math.abs(x-w/2);
            const face=Math.max(.025,Math.min(1,(distance-Math.min(260,w*.195))/Math.max(36,w*.115)));
            const base=settings.opacity*.01*s.weight;
            const flash=opening*(.55+.40*layer.shine)*Math.min(1,settings.opacity/26);
            ctx.font=s.font;
            for(let j=0;j<s.len;j++) {
                const y=snap((front-j+s.offset)*s.pitch);
                if(y<0 || y>=h)continue;
                const top=Math.min(1,.36+y/118);
                const bottom=Math.min(1,.38+(h-y)/110);
                const clearTitle=Math.min(1,face+Math.max(0,Math.abs(y-h/2)-76)/100);
                const gain=base*top*bottom*(1-opening)+flash*clearTitle*s.light;
                const power=j===0 ? blend :
                    j===1 ? 1-.15*blend : .85*(1-(j-2+f)/(s.len-1))**1.63;
                const alpha=Math.min(1,gain*power);
                if(alpha<.004)continue;
                const leading=j===0 || (j===1 && f<.40);
                if(leading && alpha>.15 && ctx.createRadialGradient) {
                    // Reuse a tiny phosphor falloff. No per-glyph blur filters.
                    if(!field.glow){
                        const stamp=document.createElement('canvas');
                        stamp.width=stamp.height=40;
                        const brush=stamp.getContext('2d');
                        const halo=brush.createRadialGradient(20,20,0,20,20,20);
                        halo.addColorStop(0,'#58ffb655');
                        halo.addColorStop(.48,'#35e99619');
                        halo.addColorStop(1,'#1dbc8400');
                        brush.fillStyle=halo;brush.fillRect(0,0,40,40);
                        field.glow=stamp;
                    }
                    ctx.globalAlpha=Math.min(1,(alpha-.15)*1.7);
                    const radius=12*scale;
                    ctx.drawImage(field.glow,x-radius,y-radius,radius*2,radius*2);
                }
                ctx.fillStyle=leading?'#CCFFE0':j<3?'#80FFB8':tones[s.depth];
                ctx.globalAlpha=alpha;
                ctx.fillText(s.trail[j],x,y);
            }
        }
        ctx.globalAlpha=1;
    }
    // End rain engine
    let field,library,ratio=1,fade=0;
    function rebuildGlyphs(){
        library=repertoire(glyphOptions);
        if(width && height)size();
    }
    let width = 0;
    let height = 0;
    let introActive = !globalThis.__localMatrixSkipIntro && !preference.matches;
    host.dataset.phase = introActive ? 'opening' : 'background';
    let paused = false;
    let timer = 0;
    let painted = false;
    let last = 0;
    let introTimer = 0;

    // Keep the numeric settings separate from the UI language.
    const key = 'codex-matrix.rain.v1';
    const defs = [
        ['density',25,200], ['size',50,200,5], ['speed',10,300], ['opacity',0,100]
    ];
    const defaults = { density:100, size:100, speed:100, opacity:26 };
    let settings = {...defaults};
    let previousFocus;
    const controls = document.createElement('div');
    controls.style.cssText='position:fixed;right:16px;top:58px;z-index:2147483001;width:min(325px,calc(100vw - 32px));pointer-events:auto';
    controls.id = 'local-codex-matrix-controls';
    controls.hidden = true;
    const ui=controls.attachShadow({mode:'open'});
    const sheet=new CSSStyleSheet();
    sheet.replaceSync(`
      section{background:linear-gradient(155deg,#0d2119,#08150f 36%);color:#dafbe4;color-scheme:dark;
        border:1px solid #326349;border-radius:14px;box-sizing:border-box;max-height:calc(100vh - 74px);
        overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#326349 transparent;
        padding:16px 18px;box-shadow:0 10px 40px #0007;font:14px/1.4 "Segoe UI",sans-serif}
      header,label,footer{display:flex;align-items:center;justify-content:space-between;gap:6px}
      header{font-size:17px;font-weight:600;margin-bottom:15px}
      header span{display:flex;align-items:center;gap:9px}
      header span::before{content:"";width:3px;height:14px;background:#70f5b1;box-shadow:5px -3px #37b888,10px 2px #257558;margin-right:9px}
      header button{background:transparent;font-size:13px}
      :is(input,select,button):focus-visible{outline:2px solid #9cfdc4;outline-offset:3px}
      input[type=range]{display:block;cursor:pointer;box-sizing:border-box}
      input[type=range]:focus-visible{outline:1px solid #9cfdc4;outline-offset:2px;border-radius:4px}
      @media(max-height:620px){
        section{padding:12px 16px}
        header{margin-bottom:9px}
        input[type=range]{margin:2px 0 8px}
      }
      footer{border-top:1px solid #244533;padding-top:12px}
      footer+small{text-align:center;font-size:12px}
      output{color:#81e6aa;font:14px Consolas,monospace}
      input{width:100%;margin:4px 0 12px;accent-color:#5fe79c}
      select{font:inherit;cursor:pointer;padding:4px 8px;background:#10281c;color:inherit;border:1px solid #366b4d;border-radius:6px} button{cursor:pointer;border:1px solid #366b4d;color:inherit;background:#173624;border-radius:7px;padding:6px 10px}
      button:hover{background:#25583a} small{display:block;color:#a0c9b0;margin-top:12px}
    `);
    ui.adoptedStyleSheets=[sheet];
    function el(tag,parent,text){
        const node=document.createElement(tag);
        if(text)node.textContent=text;
        parent.append(node);
        return node;
    }
    const card=el('section',ui);
    card.setAttribute('role','dialog');
    const header=el('header',card);
    const heading=el('span',header);
    function close(){
        controls.hidden=true;
        if(previousFocus?.isConnected)previousFocus.focus({preventScroll:true});
    }
    const closeButton=el('button',header);closeButton.onclick=close;
    const langRow=el('label',card);
    langRow.style.marginBottom='15px';
    const langLabel=el('span',langRow);
    const select=el('select',langRow);
    for(const [code,name] of [['en','English'],['zh-CN','简体中文'],['zh-TW','繁體中文']]){
        el('option',select,name).value=code;
    }
    const sliders=defs.map(([name,min,max,step=1])=>{
        const label=el('label',card),caption=el('span',label),out=el('output',label);
        const field=el('input',card);
        field.type='range';field.id=name;label.htmlFor=name;field.min=min;field.max=max;field.step=step;
        field.oninput=()=>{settings[name]=Number(field.value);refresh(true,name==='density'||name==='size')};
        return {field,out,name,caption};
    });
    const footer=el('footer',card);
    const resetButton=el('button',footer);
    resetButton.onclick=()=>{settings={...defaults};resetGlyphs();refresh(true,true)};
    const pauseButton=el('button',footer);
    pauseButton.onclick=()=>{paused=!paused;updateMotion();refresh(false,false)};
    const hintLine=el('small',card);
    function translate(value){
        language=locale(value);words=copy[language];translateGlyphs(language);
        card.lang=language;
        card.setAttribute('aria-label',words.title);
        heading.textContent=words.title;
        closeButton.textContent=words.close;
        resetButton.textContent=words.reset;
        pauseButton.textContent=paused?words.resume:words.pause;
        hint.textContent='Esc · '+words.skip;
        langLabel.textContent=words.language;
        select.setAttribute('aria-label',words.language);
        select.value=language;
        for(const {caption,name} of sliders)caption.textContent=words[name];
        hintLine.textContent=preference.matches?words.reduced:'Ctrl + Alt + M   ·   Esc';
    }
    select.onchange=()=>{
        translate(select.value);
        try{localStorage.setItem(langKey,language)}catch{hintLine.textContent=words.temporary}
    };
    const glyphKey='codex-matrix.glyphs.v1';
    const glyphLimit=128;
    const glyphDefaults={simplified:false,traditional:false,custom:''};
    const invisibleGlyph=/[\p{White_Space}\p{Cc}\p{Cf}\p{Cs}\p{M}\p{Default_Ignorable_Code_Point}]/u;
    const glyphCopy={
        en:{script:'Chinese characters',simplified:'Simplified',traditional:'Traditional',custom:'Custom characters',apply:'Apply',blank:'Blank uses default characters',saved:'Applied',temporary:'Applied for this session only'},
        'zh-CN':{script:'汉字',simplified:'简体汉字',traditional:'繁体汉字',custom:'自定义字符',apply:'应用',blank:'留空使用默认字符',saved:'已应用',temporary:'仅本次会话生效'},
        'zh-TW':{script:'漢字',simplified:'簡體漢字',traditional:'繁體漢字',custom:'自訂字元',apply:'套用',blank:'留空使用預設字元',saved:'已套用',temporary:'僅本次工作階段有效'}
    };
    let glyphOptions={...glyphDefaults};
    let glyphNotice='blank';
    let glyphComposing=false;

    const glyphPanel=document.createElement('div');
    glyphPanel.className='glyph-panel';
    footer.before(glyphPanel);
    const scriptRow=el('div',glyphPanel);
    scriptRow.className='glyph-scripts';
    scriptRow.setAttribute('role','group');
    const glyphToggles=['simplified','traditional'].map(name=>{
        const label=el('label',scriptRow);
        const field=el('input',label);
        field.type='checkbox';
        field.name=name;
        field.onchange=()=>saveGlyphs({...glyphOptions,[name]:field.checked},false);
        return {name,field,caption:el('span',label)};
    });
    const customRow=el('div',glyphPanel);
    customRow.className='glyph-custom';
    const glyphField=el('input',customRow);
    glyphField.type='text';
    glyphField.value='';
    glyphField.spellcheck=false;
    glyphField.dir='auto';
    glyphField.setAttribute('autocomplete','off');
    glyphField.setAttribute('autocapitalize','off');
    glyphField.setAttribute('aria-describedby','matrix-glyph-note');
    glyphField.addEventListener('compositionstart',()=>{glyphComposing=true});
    glyphField.addEventListener('compositionend',()=>{glyphComposing=false});
    glyphField.addEventListener('blur',()=>{glyphComposing=false});
    glyphField.oninput=()=>setGlyphNotice('blank');
    const glyphApply=el('button',customRow);
    glyphApply.type='button';
    glyphApply.onclick=()=>{
        if(!glyphComposing)saveGlyphs({...glyphOptions,custom:cleanGlyphs(glyphField.value)},true);
    };
    const glyphNote=el('small',glyphPanel);
    glyphNote.id='matrix-glyph-note';
    glyphNote.setAttribute('aria-live','polite');
    for(const name of ['beforeinput','input','change','compositionstart','compositionupdate','compositionend','keypress','keyup']){
        glyphPanel.addEventListener(name,event=>event.stopPropagation());
    }

    const glyphSheet=new CSSStyleSheet();
    glyphSheet.replaceSync(`
      .glyph-panel{border-top:1px solid #29533b;margin:-2px 0 11px;padding-top:8px}
      .glyph-scripts,.glyph-custom{display:flex;align-items:center;gap:8px}
      .glyph-scripts{flex-wrap:wrap;column-gap:14px;margin-bottom:7px}
      .glyph-scripts label{min-width:0;justify-content:flex-start;cursor:pointer;font-size:13px}
      .glyph-scripts input{width:14px;height:14px;margin:0;flex:none}
      .glyph-custom input{box-sizing:border-box;flex:1;min-width:0;margin:0;padding:5px 8px;
        background:#10251a;color:inherit;border:1px solid #366b4d;border-radius:6px;font:inherit}
      .glyph-custom input::placeholder{color:#a0c9b0}
      .glyph-custom button{flex:none}
      .glyph-panel :is(input,button):focus-visible{outline:2px solid #81e6aa;outline-offset:2px}
      .glyph-panel small{margin-top:4px;min-height:1.4em}
    `);
    ui.adoptedStyleSheets=[...ui.adoptedStyleSheets,glyphSheet];

    function cleanGlyphs(value){
        const unique=new Set();
        if(typeof value==='string')for(const glyph of value){
            if(!invisibleGlyph.test(glyph))unique.add(glyph);
            if(unique.size===glyphLimit)break;
        }
        return [...unique].join('');
    }

    function readGlyphs(raw){
        let value;
        try{value=JSON.parse(raw)}catch{}
        return {
            simplified:value?.simplified===true,
            traditional:value?.traditional===true,
            custom:cleanGlyphs(value?.custom)
        };
    }

    function setGlyphNotice(notice){
        glyphNotice=notice;
        glyphNote.textContent=glyphCopy[language][notice];
    }

    function translateGlyphs(value){
        const labels=glyphCopy[value];
        scriptRow.setAttribute('aria-label',labels.script);
        for(const {name,caption} of glyphToggles)caption.textContent=labels[name];
        glyphField.setAttribute('aria-label',labels.custom);
        glyphField.placeholder=labels.custom;
        glyphApply.textContent=labels.apply;
        glyphNote.textContent=labels[glyphNotice];
    }

    function updateGlyphs(next,replaceDraft){
        const previous=glyphOptions;
        glyphOptions=next;
        for(const {name,field} of glyphToggles)field.checked=next[name];
        if(replaceDraft || (!glyphComposing && glyphField.value===previous.custom))glyphField.value=next.custom;
        if(previous.custom!==next.custom || previous.simplified!==next.simplified || previous.traditional!==next.traditional){
            rebuildGlyphs();
        }
    }

    function saveGlyphs(next,replaceDraft){
        updateGlyphs(next,replaceDraft);
        try{
            localStorage.setItem(glyphKey,JSON.stringify(next));
            setGlyphNotice(replaceDraft?'saved':'blank');
        }catch{setGlyphNotice('temporary')}
    }

    function resetGlyphs(){
        saveGlyphs({...glyphDefaults},true);
    }

    try{glyphOptions=readGlyphs(localStorage.getItem(glyphKey))}catch{}
    glyphField.value=glyphOptions.custom;
    for(const {name,field} of glyphToggles)field.checked=glyphOptions[name];
    rebuildGlyphs();
    window.addEventListener('storage',event=>{
        if(event.key===glyphKey || event.key===null){
            updateGlyphs(readGlyphs(event.newValue),false);
            setGlyphNotice('blank');
        }
    });
    translate(language);
    document.body.append(controls);
    function refresh(save,resize){
        sliders.forEach(({field,name,out})=>{field.value=settings[name];out.value=settings[name]+'%'});
        pauseButton.textContent=paused?words.resume:words.pause;
        hintLine.textContent=preference.matches?words.reduced:'Ctrl + Alt + M   ·   Esc';
        if(save)try{localStorage.setItem(key,JSON.stringify(settings))}catch{hintLine.textContent=words.temporary}
        if(resize)size();
        if(settings.opacity===0)stopDrawing();
        else if(width && height)wake();
    }
    function readOptions(data){
        let options;
        try{options=JSON.parse(data)}catch{}
        for(const [name,lo,hi] of defs){
            const n=options?.[name];
            settings[name]=name==='size'?normalizeSize(n):Number.isFinite(n)?Math.max(lo,Math.min(hi,n)):defaults[name];
        }
        refresh(false,false);
    }
    try{readOptions(localStorage.getItem(key))}catch{readOptions(null)}
    window.addEventListener('storage',e=>{
        if(e.key===langKey){translate(e.newValue);return}
        if(e.key!==key)return;
        const {density,size:oldSize}=settings;
        readOptions(e.newValue);
        if(density!==settings.density||oldSize!==settings.size)size();
    });
    window.addEventListener('keydown',e=>{
        if(glyphComposing || e.isComposing || e.keyCode===229 || e.getModifierState?.('AltGraph'))return;
        if(e.code==='KeyM'&&e.ctrlKey&&e.altKey&&!e.shiftKey&&!e.repeat){
            e.preventDefault();e.stopImmediatePropagation();
            if(!controls.hidden){close();return}
            previousFocus=document.activeElement;
            finishIntro();refresh(false,false);controls.hidden=false;sliders[0].field.focus();
        }else if(e.key==='Escape'&&!controls.hidden){
            e.preventDefault();e.stopImmediatePropagation();close();
        }
    },true);
    controls.addEventListener('keydown',e=>{
        e.stopPropagation();
        if(ui.activeElement===glyphField && e.key==='Enter' && !e.isComposing && !glyphComposing && e.keyCode!==229){
            e.preventDefault();glyphApply.click();
        }
    });

    function finishIntro() {
        if (!introActive) return;
        introActive = false;
        fade=paused||preference.matches||settings.opacity===0?0:1;
        host.dataset.phase = 'background';
        clearTimeout(introTimer);
        intro.setAttribute('data-done', '');
        setTimeout(() => intro.remove(), 340);
    }

    function size() {
        width=host.clientWidth;
        height=host.clientHeight;
        if(!width || !height){stopDrawing();return}
        const dpr=Math.min(devicePixelRatio||1,1.5);
        if(!field || field.w!==width || field.h!==height || dpr!==ratio) {
            ratio=dpr;
            canvas.width=Math.round(width*ratio);
            canvas.height=Math.round(height*ratio);
            painted=false;
            ctx.setTransform(ratio,0,0,ratio,0,0);
        }
        field=newField(width,height,settings.density,library,field,settings.size);
        wake();
    }

    function canDraw() {
        return !!field && width>0 && height>0 && settings.opacity > 0 && !paused && !preference.matches &&
            !document.hidden && host.isConnected;
    }

    function stopDrawing() {
        clearTimeout(timer);
        timer = 0;
        last = 0;
        fade = 0;
        if (painted) {
            ctx.clearRect(0, 0, width+1, height+1);
            painted = false;
        }
    }

    function draw(now) {
        timer = 0;
        if (!canDraw()) return;
        const step = last ? Math.min((now - last) / 1000, .1) : .05;
        last = now;
        ctx.clearRect(0, 0, width+1, height+1);
        painted = true;
        fade=Math.max(0,fade-step/.34);
        renderField(ctx,field,step,settings,introActive?1:fade,ratio);
        wake();
    }

    function wake() {
        if (timer || !canDraw()) return;
        timer = setTimeout(() => draw(performance.now()), 50);
    }

    function updateMotion() {
        stopDrawing();
        if (paused || preference.matches) finishIntro();
        wake();
    }

    window.addEventListener('resize', size);
    document.addEventListener('visibilitychange', updateMotion);
    preference.addEventListener('change', updateMotion);
    window.addEventListener('keydown', event => {
        if(glyphComposing || event.isComposing || event.keyCode===229 || event.getModifierState?.('AltGraph'))return;
        if (event.key === 'Escape' && introActive) finishIntro();
        if (event.code === 'KeyM' && event.ctrlKey && event.altKey && event.shiftKey && !event.repeat) {
            event.preventDefault();event.stopImmediatePropagation();
            paused = !paused;
            updateMotion();refresh(false,false);
        }
    },true);
    if (introActive) introTimer = setTimeout(finishIntro, 1100);
    else intro.remove();
    size();
    return true;
})()
