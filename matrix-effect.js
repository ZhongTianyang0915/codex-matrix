(() => {
    const id = 'local-codex-matrix';
    if (document.getElementById(id)) return true;
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx || !document.body) return false;

    const host = document.createElement('div');
    host.id = id;
    host.dataset.rainVersion = '1.2.0';
    host.setAttribute('aria-hidden', 'true');
    host.style.cssText = 'position:fixed;inset:0;z-index:2147483000;pointer-events:none;overflow:hidden';
    const shadow = host.attachShadow({ mode: 'closed' });
    const effect = new CSSStyleSheet();
    effect.replaceSync(`
      canvas { position:absolute;inset:0;width:100%;height:100% }
      .intro { position:absolute;inset:0;display:grid;place-content:center;text-align:center;
        background:radial-gradient(ellipse at center,#0a1d10 0%,#030603 66%);
        color:#A9EBBA;font:16px "Fusion Pixel 12px Mono zh-Hant",Consolas,monospace;
        transition:opacity .32s ease; }
      .intro[data-done] { opacity:0 }
      .title { font-size:clamp(38px,8vw,106px); letter-spacing:.22em;
        margin-inline-start:.22em; text-shadow:0 0 32px #38d36370; }
      .meter { height:1px;background:#163c24;margin-top:18px;overflow:hidden }
      .meter::after { content:"";display:block;height:1px;width:100%;background:#38D363;
        transform-origin:left;animation:fill .86s cubic-bezier(.2,.65,.3,1) both }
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
        en:{title:'Matrix rain',language:'Language',skip:'Skip',density:'Density',speed:'Speed',opacity:'Opacity',close:'Close',pause:'Pause',resume:'Resume',reset:'Reset',reduced:'Reduced motion is enabled',temporary:'This session only'},
        'zh-CN':{title:'Matrix 字符雨',language:'语言',skip:'跳过',density:'密度',speed:'速度',opacity:'不透明度',close:'关闭',pause:'暂停',resume:'继续',reset:'重置',reduced:'系统已启用减少动态效果',temporary:'仅本次生效'},
        'zh-TW':{title:'Matrix 字元雨',language:'語言',skip:'略過',density:'密度',speed:'速度',opacity:'不透明度',close:'關閉',pause:'暫停',resume:'繼續',reset:'重設',reduced:'系統已啟用減少動態效果',temporary:'僅本次有效'}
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
    const symbols = '0123456789ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉ+/<>:';
    const randomGlyph = () => symbols[Math.floor(Math.random() * symbols.length)];
    let columns = [];
    let width = 0;
    let height = 0;
    let introActive = !globalThis.__localMatrixSkipIntro && !preference.matches;
    host.dataset.phase = introActive ? 'opening' : 'background';
    let paused = false;
    let timer = 0;
    let painted = false;
    let last = 0;
    let introTimer = 0;

    // Keep the three numeric settings separate from the UI language.
    const key = 'codex-matrix.rain.v1';
    const defs = [
        ['density',25,200], ['speed',10,300], ['opacity',0,100]
    ];
    const defaults = { density:100, speed:100, opacity:26 };
    let settings = {...defaults};
    let previousFocus;
    const controls = document.createElement('div');
    controls.style.cssText='position:fixed;right:16px;top:58px;z-index:2147483001;width:min(305px,92vw);pointer-events:auto';
    controls.id = 'local-codex-matrix-controls';
    controls.hidden = true;
    const ui=controls.attachShadow({mode:'open'});
    const sheet=new CSSStyleSheet();
    sheet.replaceSync(`
      section{background:#091811;color:#dafbe4;color-scheme:dark;border:1px solid #357459;border-radius:15px;
        padding:18px;box-shadow:0 10px 40px #0007;font:14px/1.4 "Segoe UI",sans-serif}
      header,label,footer{display:flex;align-items:center;justify-content:space-between;gap:6px}
      header{font-size:17px;font-weight:600;margin-bottom:15px}
      output{color:#81e6aa;font:14px Consolas,monospace}
      input{width:100%;margin:6px 0 15px;accent-color:#5fe79c}
      select{font:inherit;padding:4px 8px;background:#10281c;color:inherit;border:1px solid #366b4d;border-radius:6px} button{cursor:pointer;border:1px solid #366b4d;color:inherit;background:#173624;border-radius:7px;padding:6px 10px}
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
    const sliders=defs.map(([name,min,max])=>{
        const label=el('label',card),caption=el('span',label),out=el('output',label);
        const field=el('input',card);
        field.type='range';field.id=name;label.htmlFor=name;field.min=min;field.max=max;
        field.oninput=()=>{settings[name]=Number(field.value);refresh(true,name==='density')};
        return {field,out,name,caption};
    });
    const footer=el('footer',card);
    const resetButton=el('button',footer);
    resetButton.onclick=()=>{settings={...defaults};refresh(true,true)};
    const pauseButton=el('button',footer);
    pauseButton.onclick=()=>{paused=!paused;updateMotion();refresh(false,false)};
    const hintLine=el('small',card);
    function translate(value){
        language=locale(value);words=copy[language];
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
            settings[name]=Number.isFinite(n)?Math.max(lo,Math.min(hi,n)):defaults[name];
        }
        refresh(false,false);
    }
    try{readOptions(localStorage.getItem(key))}catch{readOptions(null)}
    window.addEventListener('storage',e=>{
        if(e.key===langKey){translate(e.newValue);return}
        if(e.key!==key)return;
        const density=settings.density;
        readOptions(e.newValue);
        if(density!==settings.density)size();
    });
    window.addEventListener('keydown',e=>{
        if(e.code==='KeyM'&&e.ctrlKey&&e.altKey&&!e.shiftKey&&!e.repeat){
            e.preventDefault();e.stopImmediatePropagation();
            if(!controls.hidden){close();return}
            previousFocus=document.activeElement;
            finishIntro();refresh(false,false);controls.hidden=false;sliders[0].field.focus();
        }else if(e.key==='Escape'&&!controls.hidden){
            e.preventDefault();e.stopImmediatePropagation();close();
        }
    },true);
    controls.addEventListener('keydown',e=>e.stopPropagation());

    function finishIntro() {
        if (!introActive) return;
        introActive = false;
        host.dataset.phase = 'background';
        clearTimeout(introTimer);
        intro.setAttribute('data-done', '');
        setTimeout(() => intro.remove(), 340);
    }

    function size() {
        width = host.clientWidth;
        height = host.clientHeight;
        const ratio = Math.min(devicePixelRatio || 1, 1.5);
        canvas.width = Math.round(width * ratio);
        canvas.height = Math.round(height * ratio);
        painted = false;
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
        ctx.font = '15px "Fusion Pixel 12px Mono zh-Hant", Consolas, monospace';
        const gap = (width >= 900 ? 23 : 27) * 100 / settings.density;
        columns = Array.from({ length: Math.ceil(width / gap) }, (_, index) => ({
            x: index * gap + 6,
            y: Math.random() * (height + 250) - 150,
            speed: 44 + Math.random() * 139,
            tail: Array.from({ length: 8 + Math.floor(Math.random() * 12) }, randomGlyph)
        }));
        wake();
    }

    function canDraw() {
        return settings.opacity > 0 && !paused && !preference.matches &&
            !document.hidden && host.isConnected;
    }

    function stopDrawing() {
        clearTimeout(timer);
        timer = 0;
        last = 0;
        if (painted) {
            ctx.clearRect(0, 0, width, height);
            painted = false;
        }
    }

    function draw(now) {
        timer = 0;
        if (!canDraw()) return;
        const step = last ? Math.min((now - last) / 1000, .1) : .05;
        last = now;
        ctx.clearRect(0, 0, width, height);
        painted = true;
        for (const column of columns) {
            column.y += step * column.speed * settings.speed / 100;
            if (column.y - column.tail.length * 17 > height) column.y = -20 - Math.random() * 300;
            if (Math.random() < .22) column.tail[Math.floor(Math.random() * column.tail.length)] = randomGlyph();
            const center = Math.abs(column.x / Math.max(1, width) - .51);
            const strength = introActive ? .71 : (.06 + Math.min(.20, center * .4)) * settings.opacity / 26;
            for (let i = 0; i < column.tail.length; i++) {
                const y = column.y - i * 17;
                if (y < -17 || y > height + 17) continue;
                ctx.globalAlpha = strength * (1 - i / column.tail.length) ** 1.65;
                ctx.fillStyle = i === 0 ? '#A9EBBA' : '#38D363';
                ctx.fillText(column.tail[i], column.x, y);
            }
        }
        ctx.globalAlpha = 1;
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
        if (event.key === 'Escape' && introActive) finishIntro();
        if (event.code === 'KeyM' && event.ctrlKey && event.altKey && event.shiftKey && !event.repeat) {
            paused = !paused;
            updateMotion();refresh(false,false);
        }
    });
    if (introActive) introTimer = setTimeout(finishIntro, 1100);
    else intro.remove();
    size();
    return true;
})()
