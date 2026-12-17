/* Celetric Silk. Host one layer per surface. All media resolve beside this file. */
window.CeletricSilk = (() => {
  const root = new URL('.',document.currentScript.src);
  const template = document.createElement('template');
  template.innerHTML = `
    <div class="cs-media" aria-hidden="true"><video data-start="4" muted loop playsinline disablepictureinpicture controlslist="nodownload noplaybackrate noremoteplayback" preload="none">
    <source data-src="hero-com-v3.webm" type="video/webm">
    <source data-src="hero-com-v3.mp4" type="video/mp4"></video></div>
    <div class="cs-rings" aria-hidden="true">
    <i class="cs-ring cs-r1" data-depth=".25"></i>
    <i class="cs-ring cs-r2" data-depth=".45"></i>
    <i class="cs-ring cs-r3" data-depth=".7"></i></div>
    <div class="cs-stars" aria-hidden="true">
    <i class="cs-star" data-depth="0.6" style="left:8%;top:18%;width:22px;height:22px;animation-delay:0.0s"><svg class="cs-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5c.6 5.2 4.3 8.9 9.5 9.5-5.2.6-8.9 4.3-9.5 9.5-.6-5.2-4.3-8.9-9.5-9.5 5.2-.6 8.9-4.3 9.5-9.5z"/></svg></i>
    <i class="cs-star" data-depth="0.9" style="left:22%;top:72%;width:14px;height:14px;animation-delay:0.7s"><svg class="cs-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5c.6 5.2 4.3 8.9 9.5 9.5-5.2.6-8.9 4.3-9.5 9.5-.6-5.2-4.3-8.9-9.5-9.5 5.2-.6 8.9-4.3 9.5-9.5z"/></svg></i>
    <i class="cs-star" data-depth="0.4" style="left:46%;top:12%;width:18px;height:18px;animation-delay:1.4s"><svg class="cs-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5c.6 5.2 4.3 8.9 9.5 9.5-5.2.6-8.9 4.3-9.5 9.5-.6-5.2-4.3-8.9-9.5-9.5 5.2-.6 8.9-4.3 9.5-9.5z"/></svg></i>
    <i class="cs-star" data-depth="0.8" style="left:64%;top:80%;width:12px;height:12px;animation-delay:2.1s"><svg class="cs-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5c.6 5.2 4.3 8.9 9.5 9.5-5.2.6-8.9 4.3-9.5 9.5-.6-5.2-4.3-8.9-9.5-9.5 5.2-.6 8.9-4.3 9.5-9.5z"/></svg></i>
    <i class="cs-star" data-depth="0.5" style="left:78%;top:24%;width:26px;height:26px;animation-delay:2.8s"><svg class="cs-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5c.6 5.2 4.3 8.9 9.5 9.5-5.2.6-8.9 4.3-9.5 9.5-.6-5.2-4.3-8.9-9.5-9.5 5.2-.6 8.9-4.3 9.5-9.5z"/></svg></i>
    <i class="cs-star" data-depth="0.7" style="left:90%;top:62%;width:16px;height:16px;animation-delay:3.5s"><svg class="cs-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5c.6 5.2 4.3 8.9 9.5 9.5-5.2.6-8.9 4.3-9.5 9.5-.6-5.2-4.3-8.9-9.5-9.5 5.2-.6 8.9-4.3 9.5-9.5z"/></svg></i>
    <i class="cs-star" data-depth="1.1" style="left:36%;top:46%;width:10px;height:10px;animation-delay:4.2s"><svg class="cs-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5c.6 5.2 4.3 8.9 9.5 9.5-5.2.6-8.9 4.3-9.5 9.5-.6-5.2-4.3-8.9-9.5-9.5 5.2-.6 8.9-4.3 9.5-9.5z"/></svg></i></div>`;
  const active = new WeakMap();
  function mount(layer, motion='auto') {
    if (active.has(layer)) return active.get(layer);
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const fine = matchMedia('(hover:hover) and (pointer:fine)');
    const events = new AbortController();
    const {signal} = events;
    const view = 'IntersectionObserver' in window ? new IntersectionObserver(entries=>{
      visible=entries[entries.length-1].isIntersecting; sync();
    }) : null;
    let visible=!view, armed=false, failed=false, running=false, raf=0, request=0;
    layer.setAttribute('aria-hidden','true');
    layer.replaceChildren(template.content.cloneNode(true));
    const video=layer.querySelector('video');
    const deep=layer.querySelectorAll('[data-depth]');
    video.muted=true;
    video.poster=new URL('hero-com-v3.webp',root).href;
    // D has three independent depths. Fixed positions keep slide stills repeatable.
    if(layer.dataset.silk==='D') {
      for(let i=0;i<3;i++){
        const dust=document.createElement('i');
        dust.className='cs-dust';
        dust.style.cssText='--cs-size:'+(2.1+i*1.2)+'px;animation-delay:-'+(i*4)+'s;animation-duration:'+(22-i*5)+'s';
        dust.style.backgroundImage=Array.from({length:24},(_,j)=>{
          const n=i*24+j+1;
          return 'radial-gradient(circle at '+(n*61.8%99).toFixed(1)+'% '+((n*n*3.71+21)%96).toFixed(1)+'%,'+
            ['#d4ccffcc','#ffcbeb','#b2c5ff'][n%3]+',transparent var(--cs-size))';
        }).join(',');
        layer.append(dust);
      }
    }
    function fallback(){
      failed=true;
      video.pause();
      video.removeAttribute('src');
      video.querySelectorAll('source').forEach(s=>s.removeAttribute('src'));
      video.load();
      sync();
    }
    function sync(){
      if(signal.aborted) return;
      const moving = !failed && (motion==='play' || (motion==='auto' && !reduce.matches && !navigator.connection?.saveData));
      const next = moving && visible && !document.hidden;
      const state = failed?'poster':!moving?(motion==='pause'?'paused':'static'):next?'playing':'idle';
      if(layer.dataset.state!==state) {
        layer.dataset.state=state;
        layer.dispatchEvent(new CustomEvent('silkstate',{detail:state}));
      }
      if(next===running)return;
      running=next;
      const id=++request;
      if(!next){ video.pause();return; }
      if(!armed){
        armed=true;
        video.addEventListener('loadedmetadata',()=>{video.currentTime=Number(video.dataset.start)}, {once:true,signal});
        video.addEventListener('error',fallback,{once:true,signal});
        video.querySelectorAll('source').forEach(s=>s.src=new URL(s.dataset.src,root).href);
        video.querySelector('source:last-child').addEventListener('error',fallback,{once:true,signal});
        video.preload='auto';
        video.load();
      }
      video.play().catch(()=>{if(id===request&&!signal.aborted&&!failed) fallback()});
    }
    function parallax(e){
      if(!running || !fine.matches || reduce.matches || raf)return;
      raf=requestAnimationFrame(()=>{
        raf=0;
        if(!running)return;
        const mx=e.clientX/innerWidth-.5, my=e.clientY/innerHeight-.5;
        deep.forEach(el=>{
          el.style.setProperty('--cs-px',(-mx*40*el.dataset.depth).toFixed(1)+'px');
          el.style.setProperty('--cs-py',(-my*30*el.dataset.depth).toFixed(1)+'px');
        });
        video.style.setProperty('--cs-hx',(-mx*18).toFixed(1)+'px');
        video.style.setProperty('--cs-hy',(-my*12).toFixed(1)+'px');
      });
    }
    window.addEventListener('pointermove',parallax,{passive:true,signal});
    document.addEventListener('visibilitychange',sync,{signal});
    reduce.addEventListener('change',sync,{signal});
    view?.observe(layer);
    sync();
    const handle={
      motion(value){motion=value;sync()},
      destroy(){
        events.abort();view?.disconnect();cancelAnimationFrame(raf);
        video.pause();layer.replaceChildren();delete layer.dataset.state;active.delete(layer);
      }
    };
    active.set(layer,handle);
    return handle;
  }
  return {mount};
})();
