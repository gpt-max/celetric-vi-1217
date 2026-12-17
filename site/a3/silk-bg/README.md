# Celetric · 丝绸光影

解压后双击 demo.html 试用。可用 ?v=C 直接选款，&still 固定静帧，&clean 隐藏工具栏。6 张 JPG 均为 1920 × 1080，包含轨道和星光。

| 款式 | 用法 |
| --- | --- |
| A 官网母版 | 左标题、右产品。官网原视频从第 4 秒起播，配原轨道 SVG、三道 CSS 椭圆和七颗星 |
| B 掠光 | 活动开场。光从左下扫入，标题放右上 |
| C 星环 | 产品展示。卡片或标志居中 |
| D 星尘 | 等待页、片尾。结束语放中心 |
| E 极光 | PPT 分节。编号和大标题放左下 |
| F 留白 | 正文、表格。文字放左侧三分之二 |

## 网页接入

把整个 silk-bg 目录放在页面旁边。给区块指定高度或放入正常排版的内容。样式表放进 head，脚本在容器之后加载。

```html
<link rel="stylesheet" href="./silk-bg/silk.css">
<section class="cs-host" style="min-height:65vh;color:white">
  <div class="cs-bg" data-silk="A" aria-hidden="true"></div>
  <h1>Celetric</h1>
  <button type="button" id="silk-toggle">播放</button>
</section>
<script src="./silk-bg/silk.js"></script>
<script>
  const layer = document.querySelector('.cs-bg')
  const toggle = document.querySelector('#silk-toggle')
  layer.addEventListener('silkstate', event => {
    toggle.textContent = event.detail === 'playing' ? '暂停' : '播放'
    toggle.hidden = event.detail === 'poster'
  })
  const background = CeletricSilk.mount(layer)
  toggle.onclick = () => background.motion(layer.dataset.state === 'playing' ? 'pause' : 'play')
</script>
```

把 data-silk 改为 A 至 F 之一。切换款式先调用 background.destroy()，再更新属性并重新挂载。组件卸载时也调用 destroy()。

默认 auto 跟随系统减弱动态和省流量设置。只有进入视口后才加载视频，离屏或切到后台暂停。视频加载失败会退到原始海报，浏览器不执行脚本时由 CSS 显示整幅 JPG。只需静帧可直接使用对应 JPG。打印请打开背景图形。

## PPT

把同名 JPG 设为背景。需要动态效果时，插入素材包里的同名 MP4，铺满 16∶9 页面，置于底层，设置自动播放。5 秒无声实录适合短转场，片尾可停在末帧，长时网页播放使用组件里的官网原片。
