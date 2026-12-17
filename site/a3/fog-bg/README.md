# Celetric · 背景与底纹

复制 fog-bg.css 即可。父级用 fog-host，若已有 absolute、fixed、sticky 或自定义布局，保留原定位并加 isolation:isolate。移除原光束、光纹及其伪元素。只给一个屏幕大小的区块铺一层，不要铺整本长卷。

```html
<link rel="stylesheet" href="./fog-bg.css">
<section class="fog-host" style="color:#fff">
  <div class="fog-bg" data-fog="dark" aria-hidden="true"></div>
  <h1>Celetric</h1>
</section>
```

| data-fog | 场景 | 雾层 | 颗粒 | 正文 |
|---|---|---|---|---|
| dark | 封面、官网页尾 | 46% | 6.5% | #FFFFFF |
| light | 数据、流程、表格 | 26% | 5% | #15132F |
| accent | 章节转场、单个重点 | 56% | 7% | #FFFFFF，长文另铺 80% #090A22 |

正文对比至少 4.5∶1，大字和控件边缘至少 3∶1。亮区靠右，长文放左侧或实底卡片。雾层和颗粒在子层单独合成，父级不要设 opacity。不要把淡字、渐变字直接压在雾峰上。深浅切换同时改文字颜色。

只平移动画层，单程 32 秒，窄屏 40 秒。减动和打印静止。给底层加 data-fog-paused 可原位暂停，data-fog-static 固定静帧。长页面可选用同目录 ES 模块，渲染后 import { observeFog } from './fog-bg.js' 并调用 const stop = observeFog(container)，卸载前 stop()。有 CSP 时允许 img-src data: 才能显示颗粒，禁止时渐变和减动照常。
