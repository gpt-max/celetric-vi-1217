/* Celetric VI · chapters 13 and 18, hosted in the book's React tree. */
window.CeletricVI = (() => {
  const presets = [
    ['dark','深空','Deep space',46,6.5,'官网页尾、封面与开场。','Footers, covers and openings.'],
    ['light','晨雾','Daybreak',26,5,'长表、步骤与数据页。','Tables, steps and data pages.'],
    ['accent','暮霞','Dusk',56,7,'章节过场与单个重点。','Interludes and a single highlight.']
  ];
  function tools(React) {
    const h=React.createElement;
    return { h,
      box:(cls,...kids)=>h('div',{className:cls},...kids),
      text:(cls,...kids)=>h('span',{className:cls},...kids),
      img:(src,cls='')=>h('img',{src:'./media/'+src,alt:'',className:cls}),
      fog:(mode,props={})=>h('span',{className:'fog-bg','aria-hidden':true,'data-fog':mode,...props}),
      btn:(cls,fn,label,attrs={})=>h('button',{type:'button',className:cls,onClick:fn,...attrs},label)
    };
  }
  // A text arrow outside the WOFF2 subset would fetch the full CJK font.
  function arrow(h) {
    return h('svg',{width:16,height:16,viewBox:'0 0 16 16',fill:'none','aria-hidden':true,style:{display:'inline-block',marginLeft:6}},
      h('path',{d:'M8 2v11m-5-5 5 5 5-5',stroke:'currentColor',strokeWidth:1.6,strokeLinecap:'round',strokeLinejoin:'round'}));
  }
  function setup(R,t,what) {
    const {h,box,text}=tools(R);
    const isUI=what==='ui';
    const file=isUI?'a3/library.js':'a3/fog-bg/fog-bg.css';
    return box('vi-rules vi-usage',h('h2',null,t('接入页面','Use in a page')),
      box('vi-files',h('p',null,isUI?
        t('表格金额靠右。切换套餐时，卡片、选中行与手机券面一起更新。步骤用两位数，标签用实底表示选中。','Align amounts to the right. A change of meal updates the cards, selected row and phone. Use two digits for steps and fill the active chip.'):
        t('给区块加 fog-host，把雾层放在第一个子元素。窄屏单程 40 秒，桌面 32 秒。系统开启减弱动态后自动静止。','Apply fog-host to the section, then make the mist its first child. A pass takes 40 seconds on mobile or 32 on desktop. Reduced motion turns off drift.')),
        h('code',null,isUI?'a3/library.js  +  a3/library.css':'<div class="fog-bg" data-fog="'+what+'" aria-hidden="true"></div>'),
        box('vi-links',h('a',{href:'./'+file,download:''},file,arrow(h)),
          isUI?h('a',{href:'./a3/ui-kit.zip',download:'ui-kit.zip'},t('下载 UI 示例','Download UI kit'),arrow(h)):
          h('a',{href:'./a3/fog-bg/fog-bg.js',download:''},'fog-bg.js',arrow(h)))));
  }
  function background(R,t){
    const {h,box,text,img,fog,btn}=tools(R);
    const [idx,choose]=R.useState(0);
    const [stop,pause]=R.useState(false);
    const [art,toggle]=R.useState(true);
    const [mode,cn,en,alpha,grain,z,e]=presets[idx];
    const light=idx===1;
    return box('vi-lib vi-textures',
      box('vi-preview',
        box('vi-stage fog-host vi-'+mode,
          fog(mode,{'data-fog-paused':stop?'':undefined}),
          art && img('plate1.webp','vi-planet'),
          box('vi-stage-copy',text('vi-label','CELETRIC　 /　 NYC'),
            h('strong',null,t('一起点亮纽约','Light up New York')),
            text('vi-sub',text('',t('AI 直播','AI Live')),'　',text('',t('AI 剪辑','AI Edit')),'　',text('',t('AI 碰一碰','AI Tap')))),
          text('vi-label vi-ref','0'+(idx+1)+'　 /　 '+en.toUpperCase())),
        box('vi-tuner',
          box('vi-mast',h('h2',null,t('选一层雾','Choose a mist')),text('vi-small','01–03')),
          box('vi-choices',...presets.map(([key,zh,eng],i)=>btn('vi-swatch',()=>choose(i),
            [h('span',{key:'tone',className:'vi-mini fog-host'},fog(key,{'data-fog-static':''})),h('span',{key:'name'},t(zh,eng))],
            {key,'aria-pressed':idx===i}))),
          h('div',{'aria-live':'polite',className:'vi-summary'},h('p',null,t(z,e)),
            box('vi-stats',...[[t('雾层','Mist'),alpha+'%'],[t('颗粒','Grain'),grain+'%'],[t('字色','Type'),light?'#15132F':'#FFFFFF']].map(([a,b])=>h('div',{key:a},text('vi-small',a),h('b',null,b))))),
          box('vi-tools',btn('vi-line vi-motion',()=>pause(!stop),stop?t('继续流动','Resume'):t('暂停流动','Pause'),{'aria-pressed':stop}),
            btn('vi-line',()=>toggle(!art),art?t('只看底纹','Hide planet'):t('显示星球','Show planet'),{'aria-pressed':!art})),
          h('a',{href:'./a3/fog-bg.zip',download:'fog-bg.zip',className:'vi-solid'},t('下载雾底组件','Download fog-bg'),arrow(h)))),
      box('vi-rules',h('h2',null,t('文字与背景','Type over mist')),
        h('p',null,t('正文对比至少 4.5∶1，大字和控件边缘至少 3∶1。把长文排在左侧，避开右侧亮区。强调底上的长文加一层 80% 深空色。','Aim for 4.5∶1 for body text and 3∶1 for large type and control boundaries. Keep paragraphs left of the glow. On Dusk, add an 80% deep-space backing.'))),setup(R,t,mode));
  }
  function elements(R,t,showFiles=false){
    const {h,box,text,img,fog,btn}=tools(R);
    const [index,set]=R.useState(0);
    const items=[['kbbq.webp','烤肉双人餐','BBQ for two',48,36],['hotpot.webp','火锅双人餐','Hot pot for two',56,42],['tea.webp','双杯下午茶','Tea for two',16,12]];
    const [photo,z,e,was,now]=items[index];
    const days=[[7,13,8,15,9,18,16],[5,6,8,10,7,12,16],[4,3,7,9,4,6,9]][index];
    const names=[t('烤肉','BBQ'),t('火锅','Hot pot'),t('下午茶','Tea')];
    const steps=[t('选套餐','Choose'),t('买餐券','Buy'),t('到店核销','Redeem')];
    return box('vi-lib',box('vi-examples fog-host',fog('light'),
      box('vi-column',
        box('vi-mast',text('vi-label',t('门店示例　 /　 演示数据','SAMPLE STORE　 /　 DEMO DATA')),
          box('vi-filters',...names.map((n,i)=>btn('vi-chip',()=>set(i),n,{key:n,'aria-pressed':index===i})))),
        box('vi-cardrow',
          box('vi-metric fog-host',fog('dark',{'data-fog-static':''}),
            text('vi-label',t('本周核销','REDEEMED')),h('strong',null,days.reduce((a,b)=>a+b)),text('vi-period',t('本周一至周日','Mon – Sun')),
            h('div',{role:'img','aria-label':t('周一至周日','Mon to Sun')+' '+days.join(', '),className:'vi-bars'},...days.map((n,i)=>h('i',{key:i,style:{height:(n*5)+'%'}})))),
          box('vi-price',text('vi-label',t('双人券价','VOUCHER PRICE')),h('strong',null,'$'+now,h('s',null,'$'+was)),
            text('vi-chip vi-benefit',t('省 $','Save $')+(was-now)))),
        box('vi-steps',...steps.map((n,i)=>h('div',{key:n},text('vi-num','0'+(i+1)),h('b',null,n)))),
        box('vi-orders',h('table',null,
          h('thead',null,h('tr',null,...[t('套餐','Meal'),t('原价','Menu'),t('券价','Price'),t('状态','Status')].map(x=>h('th',{key:x,scope:'col'},x)))),
          h('tbody',null,...items.map(([,zh,en,a,b],i)=>h('tr',{key:en,'data-chosen':i===index},h('th',{scope:'row'},t(zh,en)),h('td',null,'$'+a),h('td',null,'$'+b),h('td',null,t('在售','Live')))))))),
      box('vi-side',
        h('div',{className:'vi-phone','aria-live':'polite'},
          img(photo,'vi-dish'),box('vi-info',text('vi-label','CELETRIC　 /　 GO'),h('strong',null,t(z,e)),text('vi-small',t('两人用餐 · 到店出示','For two · Dine in')),h('b',null,'$'+now,h('s',null,'$'+was)),text('vi-receipt',t('双人餐券','Voucher for two')))),
        box('vi-icons',...['Live','Edit','Tap','Coupon','Store'].map(x=>h('img',{key:x,src:'./media/'+x+'.svg',alt:x}))),
        text('vi-small',t('24 px 图标 · 1.75 px 圆头线','24 px icons · 1.75 px round stroke')))),showFiles && setup(R,t,'ui'));
  }
  return {background,elements,presets};
})();
