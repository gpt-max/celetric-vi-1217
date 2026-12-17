/* The same component and assets as the website download. No duplicate motion in the cover. */
window.CeletricSilkBook = function SilkBook({R,t}) {
  const h=R.createElement;
  const items=[
    ['A','官网母版','Original','首屏主视觉','Homepage hero','标题放左侧，右侧给产品。丝绸从卡片背后流过，细弧向右上方延伸。','Set the title on the left and the product on the right. Silk flows behind the card as fine arcs rise.'],
    ['B','掠光','Sweep','活动开场','Campaign opening','光从左下角扫入，右上方只放一句短标题。','Light sweeps in from the lower left. Place one short headline at the upper right.'],
    ['C','星环','Orbit','产品展示','Product reveal','把卡片或标志放在中心，三道带星光的轨道围绕主体。','Center a card or mark inside three rings of traveling light.'],
    ['D','星尘','Stardust','片尾与等待页','Closing or waiting screen','星光浮在深色夜空。把结束语放在中间，留出下方的蓝色微光。','Sparks drift across a dark sky. Center the closing line above the blue horizon.'],
    ['E','极光','Aurora','PPT 分节页','Slide divider','让大幅丝绸铺满宽屏。左下角放章节编号和大标题。','Fill a wide slide with silk. Set the chapter number and title at the lower left.'],
    ['F','留白','Quiet','正文与数据页','Text and data','光影收在右侧三分之一，左侧排正文、表格和图注。','Light stays in the right third. Keep paragraphs, tables and captions on the left.']
  ];
  const [index,select]=R.useState(0),[type,show]=R.useState(false),[motion,move]=R.useState('auto');
  const [status,update]=R.useState('idle'),[extra,open]=R.useState(false);
  const layer=R.useRef(null),controller=R.useRef(null);
  const [id,cn,en,useCn,useEn,zh,eng]=items[index];
  const path='./a3/silk-bg/';
  R.useLayoutEffect(()=>{
    const el=layer.current;
    const observe=e=>update(e.detail);
    el.addEventListener('silkstate',observe);
    // The book shows a scaled slide. The web component retains the site's mobile crop.
    const stage=el.parentElement;
    const fit=()=>{el.style.transform='scale('+stage.getBoundingClientRect().width/1920+')'};
    const resize=new ResizeObserver(fit);
    resize.observe(stage);
    fit();
    const instance=window.CeletricSilk.mount(el,motion);
    controller.current=instance;
    return ()=>{el.removeEventListener('silkstate',observe);resize.disconnect();instance.destroy()};
  },[id]);
  R.useEffect(()=>{controller.current.motion(motion)},[motion]);
  const paused=['paused','static','poster'].includes(status);
  function download(file,name,label,cls=''){
    return h('a',{className:cls,href:file,download:name},label,h('svg',{width:15,height:15,viewBox:'0 0 16 16',fill:'none','aria-hidden':true},
      h('path',{d:'M8 1v10m-4-4 4 4 4-4M2 14h12',stroke:'currentColor',strokeWidth:1.6,strokeLinecap:'round',strokeLinejoin:'round'})));
  }
  function sample(){
    if(id==='C')return h('img',{src:'./media/brand.webp',alt:'Celetric',className:'silk-mark'});
    const words=[
      ['CELETRIC','一起点亮纽约','Light up New York'],
      ['CELETRIC','今夜见','See you tonight'],
      [],
      ['CELETRIC','感谢观看','Thank you'],
      ['02　/　CELETRIC','品牌识别','Brand identity'],
      ['CELETRIC','从门店到屏幕','From store to screen']
    ][index];
    return h('div',{className:'silk-sample'},h('span',null,words[0]),h('strong',null,t(words[1],words[2])),
      id==='F' && h('span',null,t('从一张餐券开始，记录顾客从下单到到店的每一步。','Follow a guest from the first voucher purchase to redemption in store.')));
  }
  return h('div',{className:'vi-lib silk-book'},
    h('div',{className:'silk-display'},
      h('div',{className:'silk-left'},
        h('div',{className:'cs-host silk-canvas','data-scene':id},
          h('div',{ref:layer,key:id,'aria-hidden':true,className:'cs-bg','data-silk':id,'data-wide':''}),type&&sample()),
        h('div',{className:'silk-controls'},
          h('button',{type:'button',disabled:status==='poster',onClick:()=>move(paused?'play':'pause')},
            h('svg',{width:15,height:15,viewBox:'0 0 16 16','aria-hidden':true,fill:'currentColor'},h('path',{d:paused?'M4 2L14 8 4 14Z':'M3 2H6V14H3ZM10 2H13V14H10Z'})),
            status==='poster'?t('静态图','Still'):paused?t('播放','Play'):t('暂停','Pause')),
          h('button',{type:'button','aria-pressed':type,onClick:()=>show(!type)},type?t('只看底纹','Hide sample'):t('试排文字','Add sample')),
          h('a',{href:path+'demo.html?v='+id,target:'_blank',rel:'noopener noreferrer'},t('全屏预览','Open preview')))),
      h('div',{className:'silk-picker'},
        h('div',{className:'silk-choices',role:'group','aria-label':t('选择底纹','Choose a background')},
          ...items.map(([v,z,e],i)=>h('button',{key:v,type:'button','aria-pressed':index===i,onClick:()=>select(i)},
            h('img',{src:'./a3/silk-thumbs/'+v+'.jpg',alt:'',width:160,height:90}),h('span',null,h('b',null,v),t(z,e))))),
        h('div',{className:'silk-info','aria-live':'polite'},
          h('h2',null,t(useCn,useEn)),h('p',null,t(zh,eng))),
        h('div',{className:'silk-links'},
          download(path+id+'.jpg','Celetric-'+id+'.jpg',id+t(' 静态图',' still')+' · JPG'),
          download('./a3/silk-slides/'+id+'.mp4','Celetric-'+id+'.mp4',id+t(' 动态版',' motion')+' · 5s')))),
    h('div',{className:'vi-rules silk-files'},
      h('h2',null,t('官网与演示文稿','Web and slides')),
      h('div',null,h('p',null,t('官网组件把原片、弧线和星光分层播放。系统减弱动态时默认静止。PPT 可直接插入 16∶9 的无字图片或视频。','The web component layers the original film, arcs and stars. Reduced motion starts on a still. Insert a clean 16∶9 image or video directly into slides.')),
        h('div',{className:'silk-downloads'},
          download('./a3/silk-bg.zip','silk-bg.zip',t('下载官网组件','Download web kit'),'vi-solid'),
          download('./a3/silk-slides.zip','silk-slides.zip',t('下载 PPT 素材','Download slide kit'),'vi-solid')))),
    h('details',{className:'silk-aux',onToggle:e=>open(e.currentTarget.open)},
      h('summary',null,t('辅助底纹 · 三种雾底','Secondary backgrounds · Three mists')),
      extra&&h(window.CeletricSilkBook.Mist,{R,t})));
};
window.CeletricSilkBook.Mist=({R,t})=>window.CeletricVI.background(R,t);
