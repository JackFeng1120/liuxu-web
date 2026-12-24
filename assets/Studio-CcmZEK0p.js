import{c as L,t as Ke,r as p,M as We,R as e,C as Xe,F as Ge,a as te,b as et,S as tt,i as at,d as nt,T as I,e as ot,P as st,f as it,g as oe,A as rt,L as se,h as lt,j as ct,X as dt,k as pt,H as Ee,l as ze,m as ut,n as mt}from"./index-mXBrzqHr.js";const Le={name:"download",size:24,node:[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]]};Le.node;const je=L(Le),Ae={name:"expand",size:24,node:[["path",{d:"m15 15 6 6",key:"1s409w"}],["path",{d:"m15 9 6-6",key:"ko1vev"}],["path",{d:"M21 16v5h-5",key:"1ck2sf"}],["path",{d:"M21 8V3h-5",key:"1qoq8a"}],["path",{d:"M3 16v5h5",key:"1t08am"}],["path",{d:"m3 21 6-6",key:"wwnumi"}],["path",{d:"M3 8V3h5",key:"1ln10m"}],["path",{d:"M9 9 3 3",key:"v551iv"}]]};Ae.node;const Me=L(Ae),Oe={name:"list-tree",size:24,node:[["path",{d:"M8 5h13",key:"1pao27"}],["path",{d:"M13 12h8",key:"h98zly"}],["path",{d:"M13 19h8",key:"c3s6r1"}],["path",{d:"M3 10a2 2 0 0 0 2 2h3",key:"1npucw"}],["path",{d:"M3 5v12a2 2 0 0 0 2 2h3",key:"x1gjn2"}]]};Oe.node;const ht=L(Oe),De={name:"minimize-2",size:24,node:[["path",{d:"m14 10 7-7",key:"oa77jy"}],["path",{d:"M20 10h-6V4",key:"mjg0md"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M4 14h6v6",key:"rmj7iw"}]]};De.node;const ft=L(De),He={name:"mouse-pointer-click",size:24,node:[["path",{d:"M14 4.1 12 6",key:"ita8i4"}],["path",{d:"m5.1 8-2.9-.8",key:"1go3kf"}],["path",{d:"m6 12-1.9 2",key:"mnht97"}],["path",{d:"M7.2 2.2 8 5.1",key:"1cfko1"}],["path",{d:"M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z",key:"s0h3yz"}]]};He.node;const bt=L(He),Te={name:"smartphone",size:24,node:[["rect",{x:"6",y:"2",width:"12",height:"20",rx:"2",ry:"2",key:"681lq1"}],["path",{d:"M12 18h.01",key:"mhygvu"}]]};Te.node;const Fe=L(Te),Re={name:"square-pen",size:24,node:[["path",{d:"M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7",key:"1m0v6g"}],["path",{d:"M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z",key:"ohrbg2"}]],aliases:["pen-box","edit","pen-square"]};Re.node;const gt=L(Re),N={booking:{label:"课程预约",title:"晨光瑜伽",brief:"让上班族快速查看课程、选择时间并预约一次体验课。",audience:"城市上班族",items:["晨间流瑜伽","肩颈舒缓","核心普拉提"],action:"立即预约",accent:"#6354E8",style:"clean",path:["选择课程","确认预约","预约成功"]},tasks:{label:"任务清单",title:"今天清单",brief:"按优先级梳理今天的事项，逐项查看并完成。",audience:"独立设计师",items:["确认首页布局","整理设计规范","准备评审材料"],action:"完成任务",accent:"#087F82",style:"dark",path:["今日任务","任务详情","任务已完成"]},shop:{label:"商品选购",title:"日用选物",brief:"浏览精选家居好物，选择数量并确认模拟订单。",audience:"年轻家庭",items:["磨砂陶瓷杯","原木托盘","亚麻收纳袋"],action:"提交订单",accent:"#B45F38",style:"warm",path:["精选商品","确认订单","模拟订单已提交"]}},P={clean:"清透",dark:"深色",warm:"暖调"},ie={"#6354E8":"鸢尾紫","#2965DD":"湖蓝","#087F82":"松石绿","#B45F38":"陶土橙","#BA4477":"玫瑰红"};function re(a){const{label:t,path:n,items:s,...l}=N[a];return{...l,items:s.join(`
`),scene:a}}function le(a){return"liuxu:studio:"+a+":1"}function qe(a){try{const t=JSON.parse(localStorage.getItem(le(a)));if(t&&Object.hasOwn(N,t.scene)&&Object.entries(t.drafts).every(([n,s])=>Object.hasOwn(N,n)&&s.scene===n&&Object.keys(re(n)).every(l=>typeof s[l]=="string")&&Object.hasOwn(P,s.style)&&Object.hasOwn(ie,s.accent))&&t.drafts[t.scene])return t}catch{}return{scene:"booking",drafts:{booking:re("booking")}}}function Q(a){return{...a,items:a.items.split(/[\n，,、]+/).map(t=>t.trim()).filter(Boolean)}}function xt(a){const t=Q(a);for(const[n,s]of[["title","产品名称"],["brief","需求描述"],["audience","目标用户"],["action","主按钮文案"]])if(!t[n]?.trim())return{key:n,message:"请填写"+s};return t.items.length?t.items.length>8||t.items.some(n=>n.length>32)?{key:"items",message:"最多 8 项，每项不超过 32 个字"}:null:{key:"items",message:"请至少写一项展示内容"}}function yt(a,t){const{scene:n,title:s,audience:l,brief:d,items:u,action:c,accent:m,style:r}=Q(a),{path:k,label:v}=N[n];return["# "+s+" · "+(t==="design"?"UI 设计说明":"产品原型说明"),"","## 目标用户",l,"","## 需求",d,"","## "+v+"流程",k.join(" → "),"","## 展示内容",...u.map(M=>"- "+M),"","## 操作与验收","- 主按钮文案为「"+c+"」。","- "+(n==="booking"?"选择课程后可更改日期和时段，确认后应显示预约信息。":n==="tasks"?"可选择任务并标记完成，返回列表后状态与计数同步。":"选择商品后可更改数量，总价随之更新，提交后应显示订单结果。"),"- 模拟体验不包含实际交易或服务。","",...t==="design"?["## 视觉风格",P[r]+"，主色 "+m]:["## 原型说明","在浏览器中打开配套 HTML，可测试返回、修改和完成路径。"]].join(`
`)}const $e={booking:{list:"选择预约项目",detail:"确认预约",action:"立即预约",success:"预约成功",hint:"选择项目后，可查看接下来五天的可约时段。",warning:"仅模拟预约，不会占用真实名额。",noun:"项",icon:"calendar"},tasks:{list:"今日任务",detail:"任务详情",action:"完成任务",success:"任务已完成",hint:"按优先级排列，选择任务查看详情。",warning:"完成状态仅在本次体验中保留。",noun:"项",icon:"tasks"},shop:{list:"精选商品",detail:"确认订单",action:"提交订单",success:"模拟订单已提交",hint:"选择一件商品，查看价格并调整数量。",warning:"仅模拟下单，不会扣款或发货。",noun:"件",icon:"bag"}},kt={calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-13 5h3m3 0h2"/>',tasks:'<rect x="4" y="4" width="16" height="17" rx="3"/><path d="M9 3h6v4H9zM8 14l3 3 5-6"/>',bag:'<path d="M4 7h16l1 12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2L4 7Zm4 2V6a4 4 0 0 1 8 0v3"/>',arrow:'<path d="m9 6 6 6-6 6"/>',back:'<path d="M20 12H4m7-7-7 7 7 7"/>',reset:'<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>',check:'<path d="m5 12 4 4L19 6"/>',minus:'<path d="M5 12h14"/>',plus:'<path d="M5 12h14M12 5v14"/>',box:'<path d="m3 7 9-5 9 5v10l-9 5-9-5V7Zm0 0 9 5 9-5m-9 5v10m-4.5-17.5 9 5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'},E=a=>`<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${kt[a]}</svg>`;function F(a,t=""){const n=typeof a=="string"&&a.trim()?a.trim():t,s={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};return n.replace(/[&<>"']/g,l=>s[l])}function wt(a){const t=typeof a=="string"&&/^#[0-9a-f]{6}$/i.test(a)?a:"#4c51c6",[n,s,l]=t.slice(1).match(/../g).map(u=>{const c=parseInt(u,16)/255;return c<=.04045?c/12.92:((c+.055)/1.055)**2.4}),d=.2126*n+.7152*s+.0722*l>.179;return`--accent:${t};--ink:${d?"#000":"#fff"};--line:${d?"#777":t}`}function vt(a,t,n){const s=[39,69,29,89,49][n%5],l=[45,60,30][n%3],d={tasks:n===0?"高优先级":n===1?"中优先级":"普通优先级",booking:`${l} 分钟 · 单次体验`,shop:`示例价 ¥${s}`},u=a==="shop"?E("box"):String(n+1).padStart(2,"0");return`<li><button type="button" data-testid="proto-item-${n}" class="item" data-index="${n}" data-price="${s}">
    <span class="number" aria-hidden="true"><span>${u}</span>${E("check")}</span>
    <span class="copy"><strong>${F(t)}</strong><small class="meta">${d[a]}</small><small class="last"></small></span>
    ${E("arrow")}
  </button></li>`}function ae(a,t){return t.map((n,s)=>`<button type="button" data-testid="proto-${a}-${s}" data-choice="${s}" aria-pressed="${s===0}">${n}</button>`).join("")}function Et(a){return a==="booking"?`<fieldset><legend>预约日期</legend><div class="choices dates" id="dates">${ae("date",Array(5).fill(""))}</div></fieldset>
      <fieldset><legend>开始时间</legend><div class="choices times" id="times">${ae("time",["09:00","10:30","14:00","15:30"])}</div></fieldset>`:a==="tasks"?`<label for="note">任务备注 <span>（选填）</span></label>
      <textarea id="note" data-testid="proto-note" rows="3" maxlength="160" placeholder="记录完成情况或下一步安排"></textarea>`:`<div class="quantity"><b>购买数量</b><div class="stepper">
      <button type="button" id="minus" data-testid="proto-minus" aria-label="减少数量">${E("minus")}</button>
      <output id="qty" data-testid="proto-qty">1</output>
      <button type="button" id="plus" data-testid="proto-plus" aria-label="增加数量">${E("plus")}</button>
    </div></div>
    <fieldset><legend>收货方式</legend><div class="choices" id="delivery">${ae("delivery",["快递包邮","门店自取"])}</div></fieldset>`}function Ce(a={}){const t=Object.hasOwn($e,a.scene)?a.scene:"booking",n=$e[t],s=F(a.title,"我的原型"),l=F(a.brief),d=F(a.audience),u=Array.isArray(a.items)?a.items.filter(m=>typeof m=="string"&&m.trim()):[];u.length===0&&u.push({booking:"体验预约",tasks:"今日待办",shop:"示例商品"}[t]);const c=l||d?`<details><summary>原型说明</summary>
    ${l?`<p>${l}</p>`:""}${d?`<p>适用人群　${d}</p>`:""}</details>`:"";return`<!doctype html>
<html lang="zh-CN"><head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; connect-src 'none'">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${s} · 交互原型</title>
<style>:root{${wt(a.accent)}}${zt}</style>
</head><body>
<header><div class="bar"><div class="brand"><span class="logo">${E(n.icon)}</span><b>${s}</b></div>
<button type="button" id="reset" data-testid="proto-reset">${E("reset")}重新开始</button></div></header>
<main data-scene="${t}" data-page="list">
  <section id="list">
    <div class="heading"><h1 tabindex="-1">${n.list}</h1><span id="count">共 ${u.length} ${n.noun}</span></div>
    <p class="hint">${n.hint}</p>
    ${t==="tasks"?`<progress aria-label="完成进度" value="0" max="${u.length}"></progress>`:""}
    <ul>${u.map((m,r)=>vt(t,m,r)).join("")}</ul>
    ${c}
  </section>
  <section id="detail" hidden>
    <button id="back" type="button" data-testid="proto-back">${E("back")}返回列表</button>
    <h1 tabindex="-1">${n.detail}</h1>
    <div class="chosen"><span class="mark">${E(t==="booking"?"clock":n.icon)}</span>
      <div class="copy"><strong id="chosen-name"></strong><small id="chosen-meta"></small></div></div>
    ${Et(t)}
    <div id="summary" data-testid="proto-summary" aria-live="polite"></div>
    <button type="button" class="primary" id="submit" data-testid="proto-submit">${F(a.action,n.action)}</button>
  </section>
  <section id="result" data-testid="proto-result" hidden>
    <div class="success">${E("check")}</div>
    <h1 tabindex="-1">${n.success}</h1>
    <div class="receipt"><strong id="receipt-name"></strong><p id="receipt-meta"></p><p id="receipt-note"></p></div>
    <button type="button" class="primary" id="home" data-testid="proto-home">返回列表</button>
  </section>
  <footer>${n.warning}</footer>
</main>
<script>${Mt}<\/script>
</body></html>`}const zt=`
*{box-sizing:border-box}
body{margin:0;background:#fafafa;color:#222328;font:15px/1.6 system-ui,"PingFang SC","Microsoft YaHei",sans-serif;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}
[hidden],p:empty,small:empty{display:none!important}
h1,p,ul,fieldset,legend{margin:0;padding:0}
button,textarea{font:inherit;color:inherit}
button{background:none;border:0;padding:0;display:inline-flex;align-items:center;justify-content:center;gap:6px;cursor:pointer;min-height:44px;touch-action:manipulation;overflow-wrap:anywhere}
button:disabled{color:#b8b9be;cursor:default}
button:active:not(:disabled){transform:translateY(1px)}
:focus-visible{outline:3px solid var(--line);outline-offset:3px}
h1:focus{outline:0}
svg{display:block;flex-shrink:0}
.bar,main{width:min(100%,720px);margin:auto;padding-inline:clamp(16px,4.8vw,36px)}
header{background:white;border-bottom:1px solid #e4e5e7}
.bar,.brand,.heading,.quantity,.chosen,.stepper,.number,.mark,.logo,.success{display:flex;align-items:center}
.bar,.heading,.quantity{justify-content:space-between;gap:12px}
.bar{min-height:64px;padding-block:8px}
.brand{gap:10px;min-width:0;font-size:17px;line-height:1.35}
.logo,.mark,.number,.success{flex-shrink:0;justify-content:center;border-radius:10px}
.logo,.success,.primary,.item.done .number{background:var(--accent);color:var(--ink)}
.logo{width:33px;height:33px}
#reset,#back{color:#5e6067;font-size:13px;flex-shrink:0}
#reset svg,#back svg{width:16px;height:16px}
main{padding-block:clamp(22px,5vw,40px) 20px}
h1{font-size:clamp(23px,4.3vw,29px);line-height:1.35;letter-spacing:-.025em}
#count{font-size:13px;color:#656770}
.hint,small,.receipt p,label span{color:#64666f;font-size:14px}
.hint{margin-top:6px}
progress{display:block;appearance:none;width:100%;height:5px;border:0;margin:18px 0 -3px;border-radius:6px;overflow:hidden;background:#e6e6ea;accent-color:var(--accent)}
progress::-webkit-progress-bar{background:#e6e6ea}
progress::-webkit-progress-value{background:var(--accent)}
progress::-moz-progress-bar{background:var(--accent)}
ul,.chosen,.receipt{list-style:none;background:white;border:1px solid #dedfe2;margin-top:20px;border-radius:14px}
li+li{border-top:1px solid #e9e9eb}
.item,.chosen{width:100%;padding:17px;gap:14px;text-align:left;justify-content:flex-start;border-radius:12px}
.mark,.number{background:#f0f1f3;color:#61636b;font-size:14px;font-weight:600;width:42px;height:42px}
.number>svg,.item.done .number span,.item.done .meta{display:none}
.item.done .number>svg{display:block}
.item>svg{color:#8a8c93;width:17px}
.copy{flex:1;min-width:0}
strong,small{display:block}
strong{font-size:16px;font-weight:650;line-height:1.45}
small{margin-top:4px;font-size:13px}
.last{font-weight:550;color:#3c3e45}
details{margin:18px 0 0;color:#656770;font-size:13px}
summary{cursor:pointer;width:fit-content;padding-block:6px}
details p{margin-top:4px;white-space:pre-wrap}
#back{margin:-12px 0 5px}
fieldset{border:0;min-width:0}
legend,label,.quantity{display:block;padding-top:22px;font-size:15px;font-weight:600}
.quantity{display:flex}
label span{font-weight:400}
.choices{display:grid;grid-auto-columns:minmax(0,1fr);grid-auto-flow:column;gap:8px;margin-top:10px}
.choices button,.stepper,textarea{border:1px solid #d9dbe0;border-radius:9px;background:#fff}
.choices button{font-size:14px;line-height:1.4;padding:8px 2px;min-width:0}
.choices button[aria-pressed=true]{color:var(--ink);background:var(--accent);border-color:var(--line);font-weight:600}
.dates button{white-space:pre-line}
.stepper button{width:40px}
.stepper svg{width:17px}
output{min-width:30px;text-align:center}
textarea{width:100%;display:block;margin-top:10px;padding:12px;resize:vertical}
#summary{margin:22px 0 12px;font-size:14px;font-weight:550}
.primary{width:100%;min-height:48px;padding:10px 16px;border-radius:10px;font-weight:650;font-size:16px}
#result{text-align:center;padding-top:16px}
.success{width:56px;height:56px;border-radius:50%;margin:0 auto 18px}
.success svg{width:30px;height:30px}
.receipt{margin-bottom:22px;padding:20px;text-align:left}
.receipt p{margin-top:8px;white-space:pre-wrap}
footer{font-size:12px;color:#6d7078;text-align:center;padding-top:20px}
@media(hover:hover){.item:hover{background:#f5f5f7}#back:hover,#reset:hover{text-decoration:underline}.choices button[aria-pressed=false]:hover{border-color:#777}.primary:hover{filter:brightness(.95)}}
@media(max-width:380px){.item,.chosen{gap:10px;padding:14px 12px}.choices{gap:5px}.choices button{font-size:13px}.mark,.number{width:37px;height:37px}.brand{font-size:16px}.bar{min-height:58px}strong{font-size:15px}}
`,Mt=String.raw`
(() => {
  'use strict'
  const byId = id => document.getElementById(id)
  const main = document.querySelector('main')
  const scene = main.dataset.scene
  const rows = Array.from(document.querySelectorAll('.item'))
  const submit = byId('submit')
  const primaryAction = submit.textContent
  const outcome = byId('result').querySelector('h1')
  const success = outcome.textContent
  const records = new Map()
  const notes = new Map()
  const dateLabels = []
  let current = 0
  let quantity = 1

  function show(page) {
    for (const view of main.querySelectorAll('section')) view.hidden = view.id !== page
    main.dataset.page = page
    byId(page).querySelector('h1').focus({preventScroll:true})
    window.scrollTo(0, 0)
  }

  function choose(group, index) {
    Array.from(byId(group).children).forEach((el, i) => el.setAttribute('aria-pressed', String(i === index)))
  }

  function selected(group) {
    return byId(group).querySelector('[aria-pressed=true]')
  }

  function summary() {
    if (scene === 'booking') {
      return dateLabels[Number(selected('dates').dataset.choice)] + '　' + selected('times').textContent
    }
    if (scene === 'tasks') {
      return records.has(current) ? '已完成，重新打开后将回到待办列表。' : '待完成 · ' + byId('chosen-meta').textContent
    }
    return selected('delivery').textContent + ' · ' + quantity + ' 件　合计 ¥' + Number(rows[current].dataset.price) * quantity
  }

  function refresh() {
    if (scene === 'shop') {
      byId('qty').textContent = quantity
      byId('minus').disabled = quantity <= 1
      byId('plus').disabled = quantity >= 99
    }
    byId('summary').textContent = summary()
  }

  function updateList() {
    rows.forEach((row, i) => {
      const saved = records.get(i)
      row.classList.toggle('done', Boolean(saved))
      row.querySelector('.last').textContent = saved ? saved.label : ''
    })
    if (scene === 'tasks') {
      byId('count').textContent = '已完成 ' + records.size + ' / ' + rows.length
      document.querySelector('progress').value = records.size
    }
  }

  function openDetail(i) {
    current = i
    const record = records.get(i)
    const row = rows[i]
    byId('chosen-name').textContent = row.querySelector('strong').textContent
    byId('chosen-meta').textContent = row.querySelector('.meta').textContent
    submit.textContent = primaryAction
    if (scene === 'booking') {
      choose('dates', record ? record.date : 0)
      choose('times', record ? record.time : 0)
      if (record) submit.textContent = '更新预约'
    } else if (scene === 'tasks') {
      byId('note').value = notes.get(i) || ''
      byId('note').readOnly = Boolean(record)
      if (record) submit.textContent = '重新打开任务'
    } else {
      quantity = 1
      choose('delivery', 0)
    }
    refresh()
    show('detail')
  }

  function finish() {
    if (main.dataset.page !== 'detail') return
    const prior = records.has(current)
    const message = summary()
    byId('receipt-name').textContent = byId('chosen-name').textContent
    byId('receipt-note').textContent = ''
    byId('receipt-meta').textContent = message
    outcome.textContent = success
    if (scene === 'booking') {
      if (prior) outcome.textContent = '预约已更新'
      records.set(current, {label:'已预约 · ' + message, date:Number(selected('dates').dataset.choice),
        time:Number(selected('times').dataset.choice)})
    } else if (scene === 'tasks') {
      if (prior) {
        records.delete(current)
        outcome.textContent = '任务已重新打开'
      } else {
        const note = byId('note').value.trim()
        notes.set(current, note)
        records.set(current, {label:'已完成'})
        byId('receipt-note').textContent = note
      }
      byId('receipt-meta').textContent = '已完成 ' + records.size + ' / ' + rows.length + ' 项任务'
    } else {
      records.set(current, {label:'上次模拟下单 · ' + quantity + ' 件'})
    }
    updateList()
    show('result')
  }

  if (scene === 'booking') {
    const start = new Date()
    Array.from(byId('dates').children).forEach((button, i) => {
      const day = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i + 1)
      const month = day.getMonth() + 1
      const date = day.getDate()
      const weekday = '周' + '日一二三四五六'[day.getDay()]
      dateLabels.push(month + '月' + date + '日 ' + weekday)
      button.textContent = (i ? weekday : '明天') + '\n' + month + '/' + date
      button.setAttribute('aria-label', dateLabels[i])
    })
  }

  if (scene === 'shop') {
    byId('minus').onclick = () => { quantity = Math.max(1, quantity - 1); refresh() }
    byId('plus').onclick = () => { quantity = Math.min(99, quantity + 1); refresh() }
  }
  document.querySelectorAll('.choices button').forEach(button => {
    button.onclick = () => { choose(button.parentElement.id, Number(button.dataset.choice)); refresh() }
  })
  rows.forEach((row, i) => { row.onclick = () => openDetail(i) })
  byId('back').onclick = byId('home').onclick = () => show('list')
  byId('reset').onclick = () => {
    records.clear()
    notes.clear()
    if (byId('note')) byId('note').value = ''
    if (document.querySelector('details')) document.querySelector('details').open = false
    updateList()
    show('list')
  }
  submit.onclick = finish
  updateList()
})()
`,Ne={booking:{title:"晨光瑜伽",action:"立即预约",heading:"预约课程",hero:"舒展一下，<br>自在出发。",kicker:"新客体验课",accent:"#6354e8",items:["晨间流瑜伽","肩颈舒缓","核心普拉提"]},tasks:{title:"今天清单",action:"完成任务",heading:"我的任务",hero:"把今天的事，<br>一件件做好。",kicker:"今日计划",accent:"#087f82",items:["确认首页布局","整理设计规范","准备评审材料"]},shop:{title:"日用选物",action:"提交订单",heading:"本期精选",hero:"小小好物，<br>点亮日常。",kicker:"居家灵感集",accent:"#b45f38",items:["磨砂陶瓷杯","原木托盘","亚麻收纳袋"]}},_e={clean:["#f5f6fa","#ffffff","#202439","#676b7f","#e7e8ef","#eeedff"],warm:["#f9f3e9","#fffdf7","#362b24","#776354","#eae0d1","#fae6cc"],dark:["#10131c","#1c202d","#f5f5fc","#bfc3d4","#353c51","#292e46"]},Be=a=>String(a??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),V=(a,t)=>Be(typeof a=="string"&&a.trim()||t);function qt(a,t){const[n,s,l,d,u,c]=_e[t],m=f=>f.slice(1).match(/../g).map(g=>parseInt(g,16)),r=(f,g,y)=>"#"+m(f).map((Z,j)=>Math.round(Z*(1-y)+m(g)[j]*y).toString(16).padStart(2,"0")).join("");function k(f){const g=m(f).map(y=>y/255).map(y=>y<=.04045?y/12.92:((y+.055)/1.055)**2.4);return g[0]*.2126+g[1]*.7152+g[2]*.0722}const v=k(a)>.179?"#000000":"#ffffff",M=r(s,a,t==="dark"?.16:.075);let w=a;for(let f=1;f<=10;f++){const g=(k(w)+.05)/(k(M)+.05);if(Math.max(g,1/g)>=4.5)break;w=r(a,l,f/10)}const h={bg:n,surface:s,ink:l,sub:d,line:u,tone:w,on:v,tint:M,accent:a,hero:r(c,a,.065)};return Object.entries(h).map(([f,g])=>"--"+f+":"+g).join(";")}const $t={bag:"M5 8h14l1 13H4L5 8ZM8 10V7a4 4 0 0 1 8 0v3",info:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 11v5M12 7.5v.2",check:"m5 12 4.5 4.5L19 7",close:"M6 6l12 12M6 18 18 6",plus:"M5 12h14M12 5v14",minus:"M5 12h14",arrow:"M4 12h16m-7-7 7 7-7 7",sun:"M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"},C=a=>`<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${$t[a]}"/></svg>`,Ct={booking:`
    <circle cx="117" cy="75" r="63" fill="#ffcb7c" stroke="none"/>
    <path fill="#fff0bc" stroke="none" d="M83 44q17-24 45-12 5-7 17-2 12 2 15 13z"/>
    <path fill="#78ad83" d="M166 119q-12-48 19-65 6 34-19 65M165 118q1-32 36-38-6 24-36 38"/>
    <path d="M170 113l11-44m-11 43 20-23"/>
    <ellipse cx="109" cy="138" rx="97" ry="8" fill="#2d2947" opacity=".14" stroke="none"/>
    <path fill="#ff8966" d="M30 131l136-4 33 9-157 4z"/>
    <path fill="#ffba88" d="M92 66q-21-29-38-30L29 18q-6-5-10-2-3 4 5 11l24 20q17 1 32 33z"/>
    <path fill="#292139" d="M80 60Q63 49 75 36q5-5 11-4-7-14 6-17 16-2 14 15 11 2 13 16l-17 27z"/>
    <path fill="#ffbc8e" d="M111 42q-6 3-14-1-1 8-10 9-8-5-8 1 0 5 7 6l-1 10 15 4 2-9q11 1 10-9l4-1z"/>
    <path d="M104 48q2 2 4 0m-3 9 4-1M86 30q6-3 14-1"/>
    <path fill="#ffb783" d="M83 64q-16 10-17 27l-3 10 28 8 7-19 9-17 28-23 10-20q4-6 2-14-1-4-4-1l-2 6-3-2-8 21-29 20-3 5z"/>
    <path fill="var(--accent)" d="M79 64l8 3q6 13 16-4l8 7q-11 8-10 16l-5 9-27-6q0-14 10-25z"/>
    <path fill="#303352" d="M63 98q-18 8-21 22-4 10 19 13l64 1q12-1 11-7-2-8-22-8l-24-2 4-10z"/>
    <path fill="var(--accent)" d="M77 119q17-18 53-20 16-1 19 10 3 10-20 19l-30 6-13-9 32-13-28 11z"/>
    <path fill="#ffbc8e" d="M83 123q-17-2-24 5-4 5 5 6l30-1 5-9zM131 120q8-5 17-2l13 7q3 4-2 6l-24-2z"/>
    <path fill="#303352" d="M53 111q14-7 40 2l43 7-3 13-52-4-21-6"/>
    <path fill="none" d="M22 66l2 8 7 2-7 2-2 8-2-8-8-2 8-2zM171 27l3 6m-4 1 7-7"/>`,tasks:`
    <path fill="#ffca6a" stroke="none" d="M41 135Q-4 95 26 44T112 20q82-10 77 52t-71 67z"/>
    <path fill="#fffbed" d="m77 17 96 16-20 99-98-18z"/>
    <path fill="var(--accent)" d="m73 19 5-8 97 17 2 6-105-1z"/>
    <path fill="#fffef4" d="m72 18 99 16-19 94-98-15z"/>
    <path fill="none" d="m89 14-2 11m15-9-2 11m16-8-2 11m16-8-2 11m16-8-2 11m16-8-2 11"/>
    <g transform="rotate(10 116 60)" stroke-width="2.6">
      <path fill="#c0e0ac" d="M81 41h12v12H81zM81 64h12v12H81z"/>
      <path fill="none" d="m82 45 5 4 8-10m-13 29 5 4 8-10M104 46h39m-39 6h20m-20 16h38m-38 6h26"/>
    </g>
    <path fill="#ff9063" d="m130 108 58-75 10 9-60 73-16 7z"/>
    <path fill="#ffefd7" d="m130 108 8 7-16 7z"/>
    <path d="m180 44 10 8M75 134q60 4 114-2" stroke-width="3"/>
    <path fill="#e98347" d="M46 125q-34 4-32-17 2-14 13-8 6 5-2 9 3 7 21 4z"/>
    <path fill="#ff9256" d="M39 99Q22 80 33 50l18 14q13-4 24 0l21-12q5 20-3 34l7 20q22 0 28 16 4 13-14 13H56q-27-1-17-36Z"/>
    <path fill="#fff2da" d="M59 95q14 7 26-3 12 23 3 41H63q5-16-4-38z"/>
    <path fill="none" d="M40 73q6 8 11 1m20 0q5 6 10-3M56 83q5 5 8-1m-6-5 5 1-3 3zM42 84l-19 1m53-3 24-4M52 63l5 5m10-6-3 7m-16 42 1 15q12-4 14 5m28-8q12-12 19 1m-70-22 7 2m-7 8 5 2"/>
    <path fill="#fffef7" d="m14 32 7 1 4 8 3-9 8-3-9-3-4-10-2 10z"/>`,shop:`
    <circle cx="113" cy="75" r="66" fill="#f7c578" stroke="none"/>
    <path fill="#ffeba7" d="M173 35l3 9 8 4-8 2-2 8-4-8-9-3 9-3zM30 65l6 2m-5 5 3-9"/>
    <path fill="#6ea183" d="M75 85Q49 39 16 35q6 30 59 50M75 79Q82 43 46 9q-7 38 29 70M80 88q-6-44 28-57-2 39-28 57"/>
    <path fill="none" d="M79 94 35 48m40 42L52 28M80 93l17-45"/>
    <ellipse cx="108" cy="137" rx="89" ry="8" fill="#302638" opacity=".14" stroke="none"/>
    <path fill="#aa6644" d="M65 94q80-14 130 1l-7 28q-76 18-127 2z"/>
    <path fill="#e39e69" d="M62 107q65 11 133-12l-2 18q-62 19-132 9z"/>
    <path fill="#fff0d0" d="M55 68Q38 83 40 118q19 19 51 12 7-40-14-62z"/>
    <path fill="#fffdf3" d="M51 63l31 1 1 7-34 1z"/>
    <path fill="none" d="M50 94q13 9 33 1m-38 9q16 13 41 2"/>
    <path fill="#ff9355" d="m80 48 12-7 24 56-21 4z"/>
    <path fill="#ffecc7" d="m90 50 36-16 18 44-41 15z"/>
    <path fill="var(--accent)" d="m101 49 17-7 4 11-17 7z"/>
    <path fill="#fff4df" fill-rule="evenodd" d="M154 72q30-14 33 6 1 22-38 22l1-12q25 0 24-10 1-6-19 3z"/>
    <path fill="var(--accent)" d="M104 67q-1 51 15 56l28-1q14-8 14-56z"/>
    <ellipse cx="132" cy="66" rx="29" ry="6" fill="#fff8d7"/>
    <path fill="#78452e" d="M109 68q22-7 46 0-20 5-46 0z"/>
    <path fill="none" stroke="#fff6d6" stroke-width="4" d="M112 80q7 34 13 34"/>
    <path fill="none" d="M138 52q-9-7 2-14t0-14m11 25q-7-7 1-12"/>`};function Nt(a){return`<svg class="art" aria-hidden="true" viewBox="0 0 210 154" fill="none" stroke="#2b2b42" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">${Ct[a]}</svg>`}const St=['<path fill="#fff5e6" d="M32 14q13-6 12 6 0 8-13 9v-5q9-2 8-6-2-2-7 1"/><path fill="#df7755" d="M8 12h26l-2 20q-10 9-21 1z"/><ellipse fill="#fff1cf" cx="21" cy="12" rx="13" ry="3"/><path d="M13 19l1 8" stroke="#fff6da"/>','<path fill="#a45b37" d="M3 21l23-10 19 8v7L22 37 4 29z"/><path fill="#ecab70" d="M3 21l23-10 19 8-23 11z"/><path fill="#ffc384" d="M9 21l17-7 13 5-17 8z"/>','<path fill="#edbb64" d="M11 13l8 2 18-2 5 25-26 4-10-5z"/><path fill="#fff1d4" d="M14 16l23-3 5 25-26 4z"/><path fill="none" d="M19 19Q17-2 25 5q6-1 6 13M12 15Q14 0 22 6"/><path fill="#79aa81" d="M23 25q8-6 11 2-3 7-11 3z"/>'];function It(a){return`<svg class="product" aria-hidden="true" viewBox="0 0 48 48" stroke="#433735" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">${St[a%3]}</svg>`}function Lt(a,t,n){const s=[39,69,29,89,49][n%5],l=["07:30","08:30","09:30","10:00","10:30","11:00","11:15","11:30"][n%8],d={booking:`<b class="time">${l}</b>`,tasks:`<b class="seq">${String(n+1).padStart(2,"0")}</b>`,shop:It(n)},u={booking:`${[45,60,30][n%3]} 分钟 · ${["入门","全级别","进阶"][n%3]}`,tasks:n===0?"高优先级":n===1?"中优先级":"普通优先级",shop:`¥${s} / 件`};return`<button class="row" data-item="${n}" aria-pressed="${n===0}" data-time="${l}" data-price="${s}">
    ${d[a]}
    <span class="item-body"><strong class="label">${Be(t)}</strong><small class="meta">${u[a]}</small></span>
    <span class="state"></span><span class="mark">${C("check")}</span>
  </button>`}function jt(a){return a==="booking"?`<div class="dates" role="group" aria-label="选择日期">${Array.from({length:5},(t,n)=>`<button data-day="${n}" aria-pressed="${n===0}"><small></small><b></b></button>`).join("")}</div>
    <div class="tabbar periods" role="group" aria-label="选择时段">
      <button data-period="0" aria-pressed="true">上午</button>
      <button data-period="1" aria-pressed="false">下午</button>
      <button data-period="2" aria-pressed="false">晚上</button>
    </div>`:a==="tasks"?`<div class="tabbar" role="group" aria-label="筛选任务">
    <button data-filter="all" aria-pressed="true">全部</button>
    <button data-filter="open" aria-pressed="false">待办</button>
    <button data-filter="done" aria-pressed="false">已完成</button>
  </div>`:""}const At=`
*{box-sizing:border-box}
[hidden]{display:none!important}
html{background:var(--bg);color:var(--ink);font:15px/1.5 "PingFang SC","Microsoft YaHei",system-ui,sans-serif;overflow-wrap:anywhere;-webkit-text-size-adjust:100%}
body,h1,h2,p{margin:0}
body{font-variant-numeric:tabular-nums}
button{cursor:pointer;font:inherit;color:inherit;border:0;background:none;padding:0;touch-action:manipulation;-webkit-tap-highlight-color:transparent;transition:background-color .16s,border-color .16s,transform .16s}
button:active:not(:disabled){transform:scale(.975)}
button:disabled{cursor:default;opacity:.4}
button:focus-visible{outline:3px solid var(--tone);outline-offset:2px}
.icon{width:21px;height:21px;stroke:currentColor;fill:none;stroke-linecap:round;stroke-linejoin:round;stroke-width:1.9;flex:none}
main{max-width:460px;margin:0 auto;min-height:100vh;min-height:100dvh;display:flex;flex-direction:column;padding:0 18px}
header,.bar,.heading,.stepper,.row,.primary,.count,.info,.dialog-top{display:flex;align-items:center}
header{gap:10px;padding:13px 0}
h1{font-size:19px;line-height:1.3;flex:1;letter-spacing:-.4px}
.logo,.mark,.close,.ok-icon{display:grid;place-items:center;flex:none}
.logo{background:var(--accent);color:var(--on);width:33px;height:33px;border-radius:11px}
.logo .icon{width:23px;height:23px}
.info{margin-right:-7px;min-height:40px;padding:0 7px;gap:4px;color:var(--sub);font-size:12px;flex:none}
.info .icon{width:18px}
.hero{background:var(--hero);position:relative;display:flex;align-items:center;padding:18px 0 19px 6%;min-height:145px;isolation:isolate;overflow:hidden;border-radius:23px}
.hero span{font-size:12px;font-weight:650;letter-spacing:1px}
.hero h2{font-size:clamp(19px,6vw,26px);line-height:1.33;letter-spacing:-.6px;margin-top:7px}
.art{width:53%;position:absolute;right:0;bottom:3%;max-height:97%;z-index:-1}
.heading{justify-content:space-between;margin:21px 0 12px}
h2{font-size:18px;line-height:1.4}
#count{color:var(--sub);font-size:13px}
.dates,.tabbar{display:grid;gap:7px;margin-bottom:14px}
.dates{grid-template-columns:repeat(5,1fr)}
.dates button,.tabbar button{display:grid;place-items:center;min-height:40px;border-radius:14px;background:var(--surface);color:var(--sub)}
.dates button{padding:7px 0;gap:1px}
.dates small{font-size:12px}
.dates b{font-size:18px;font-weight:640;color:var(--ink)}
.dates button[aria-pressed=true],.tabbar button[aria-pressed=true]{background:var(--accent);color:var(--on)}
.dates button[aria-pressed=true] b{color:inherit}
.tabbar{grid-template-columns:repeat(3,1fr);font-size:14px}
.periods{background:var(--line);gap:0;border-radius:12px;padding:3px}
.periods button{border-radius:10px;background:none;min-height:34px}
.periods button[aria-pressed=true]{color:var(--tone);background:var(--surface);font-weight:650}
#progress{background:var(--line);height:6px;margin:1px 0 15px;border-radius:5px;overflow:hidden}
#progress span{display:block;background:var(--tone);height:100%;transition:width .2s}
#items{display:grid;gap:9px}
.row{width:100%;gap:12px;padding:12px 14px;min-height:73px;border-radius:17px;background:var(--surface);text-align:left;border:1.5px solid transparent}
.row[aria-pressed=true]{border-color:var(--tone);background:var(--tint)}
.row[aria-pressed=true] .mark,.ok-icon{background:var(--accent);color:var(--on);border-color:transparent}
.row:not([aria-pressed=true]) .mark .icon{visibility:hidden}
.mark{width:21px;height:21px;border-radius:50%;border:1.5px solid var(--line);box-shadow:0 0 0 .5px var(--sub)}
.mark .icon{width:15px;height:15px;stroke-width:3}
.time{font-size:17px;font-weight:660;color:var(--tone);letter-spacing:-.5px}
.item-body{display:grid;flex:1;gap:3px;min-width:0}
.label{font-size:15px;font-weight:640;line-height:1.42}
.meta,.state{font-size:12px;color:var(--sub)}
.state{font-weight:600;color:var(--tone)}
.state:empty{display:none}
.done .label{text-decoration:line-through;color:var(--sub)}
.product,.seq{background:var(--bg);border-radius:12px;flex:none;width:46px;height:46px;padding:5px}
.product{background:#f7ebd7}
.seq{display:grid;place-items:center;color:var(--tone);font-size:15px;width:39px;height:39px}
body[data-scene=shop] .meta{font-size:14px;color:var(--tone);font-weight:600}
#empty{text-align:center;padding:28px 0;color:var(--sub)}
#feedback{padding:10px 5px 14px;color:var(--tone);font-size:13px;text-align:center}
#feedback:empty{padding:8px}
footer{margin-top:auto;position:sticky;bottom:0;padding:12px 18px max(10px,env(safe-area-inset-bottom));margin-inline:-18px;background:var(--surface);border-top:1px solid var(--line);z-index:1}
.bar,.stepper,.dialog-top{justify-content:space-between;gap:12px}
.stepper{padding-bottom:12px;border-bottom:1px solid var(--line);margin-bottom:12px}
.stepper label{font-size:14px}
.count{gap:15px;background:var(--bg);border-radius:12px;font-size:16px;font-weight:650}
.count button{display:grid;place-items:center;width:40px;height:40px}
.count .icon{width:17px}
.summary{min-width:0;flex:1}
.summary small,.note{font-size:12px;color:var(--sub)}
#summary{display:block;font-size:15px;line-height:1.4}
body[data-scene=shop] #summary{font-size:22px;color:var(--tone)}
.primary{border-radius:15px;min-height:50px;background:var(--accent);color:var(--on);font-weight:650;justify-content:center;gap:10px;font-size:16px;padding:11px 15px;line-height:1.4}
#cta{width:50%;max-width:215px}
.note{text-align:center;font-size:11px;margin-top:8px}
dialog{background:var(--surface);color:var(--ink);width:min(350px,calc(100% - 32px));padding:22px 22px 24px;border:none;border-radius:24px;box-shadow:0 15px 80px #0d12252e;max-height:90dvh}
dialog::backdrop{background:#12132a66;backdrop-filter:blur(3px)}
dialog .primary{width:100%;margin-top:19px}
dialog p{margin-top:9px;white-space:pre-wrap}
dialog h3{margin:16px 0 3px;color:var(--sub);font-size:13px;font-weight:500}
dialog h3+p{margin:0}
.close{width:36px;height:36px;background:var(--bg);border-radius:50%}
.ok-icon{width:50px;height:50px;border-radius:50%;margin:0 auto 12px}
.ok-icon .icon{width:28px;height:28px}
#result{text-align:center}
#receipt{color:var(--sub);font-size:14px}
@media (min-width:480px){main{padding-top:10px}.hero{min-height:168px}footer{border-radius:20px 20px 0 0;border:1px solid var(--line)}}
@media (max-width:355px){main{padding:0 13px}.row{gap:9px;padding:10px}.hero{min-height:126px}.hero h2{font-size:19px}.art{width:51%}footer{margin-inline:-13px;padding-inline:13px}.primary{padding:10px 9px;gap:5px;font-size:15px}.heading{margin-top:16px}}
@media (max-height:540px){footer{position:static}}
@media (prefers-reduced-motion:reduce){*{transition:none!important}}
`,Ot=String.raw`
(() => {
  const one = selector => document.querySelector(selector)
  const all = selector => Array.from(document.querySelectorAll(selector))
  const scene = document.body.dataset.scene
  const rows = all('[data-item]')
  const days = all('[data-day]')
  const periods = all('[data-period]')
  const tabs = all('[data-filter]')
  const action = one('#cta span')
  const original = action.textContent
  const status = one('#feedback')
  const summary = one('#summary')
  let selected = rows[0]
  let date = days[0]
  let filter = 'all'
  let qty = 1

  function dayText(day) {
    return day.dataset.date + ' ' + day.firstChild.textContent
  }
  const now = new Date()
  days.forEach((day, i) => {
    const when = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i + 1)
    day.dataset.date = (when.getMonth() + 1) + '月' + when.getDate() + '日'
    day.firstChild.textContent = i === 0 ? '明天' : '周' + '日一二三四五六'[when.getDay()]
    day.lastChild.textContent = when.getDate()
    day.setAttribute('aria-label', dayText(day))
    day.onclick = () => {date = day; status.textContent = ''; draw()}
  })
  periods.forEach((period, i) => {
    period.onclick = () => {
      periods.forEach(button => button.setAttribute('aria-pressed', button === period))
      rows.forEach(row => {
        const clock = row.querySelector('.time')
        const [hour, minute] = row.dataset.time.split(':')
        clock.textContent = String(Number(hour) + [0, 5, 10][i]).padStart(2, '0') + ':' + minute
      })
      draw()
    }
  })
  tabs.forEach(tab => {
    tab.onclick = () => {filter = tab.dataset.filter; status.textContent = ''; draw()}
  })
  rows.forEach(row => {
    row.onclick = () => {
      if (selected !== row) qty = 1
      selected = row
      status.textContent = ''
      draw()
    }
  })

  function draw() {
    if (scene === 'tasks') {
      tabs.forEach(tab => tab.setAttribute('aria-pressed', tab.dataset.filter === filter))
      let done = 0
      rows.forEach(row => {
        const complete = row.classList.contains('done')
        done += Number(complete)
        row.hidden = filter !== 'all' && complete !== (filter === 'done')
        row.querySelector('.state').textContent = complete ? '已完成' : ''
      })
      one('#count').textContent = '已完成 ' + done + ' / ' + rows.length
      one('#progress span').style.width = (done / rows.length * 100) + '%'
      if (!selected || selected.hidden) selected = rows.find(row => !row.hidden)
      one('#empty').hidden = Boolean(selected)
      one('#empty').textContent = filter === 'done' ? '还没有完成的任务' : '今天的任务都完成了'
      one('#cta').disabled = !selected
      action.textContent = selected && selected.classList.contains('done') ? '重新打开' : original
      summary.textContent = selected ? selected.querySelector('.label').textContent : '暂无任务'
    } else if (scene === 'booking') {
      days.forEach(day => day.setAttribute('aria-pressed', day === date))
      summary.textContent = date.dataset.date + ' ' + selected.querySelector('.time').textContent
    } else {
      one('#minus').disabled = qty <= 1
      one('#plus').disabled = qty >= 9
      one('#qty').textContent = qty
      summary.textContent = '¥' + (Number(selected.dataset.price) * qty)
    }
    rows.forEach(row => row.setAttribute('aria-pressed', row === selected))
  }

  if (scene === 'shop') {
    one('#minus').onclick = () => {qty = Math.max(1, qty - 1); draw()}
    one('#plus').onclick = () => {qty = Math.min(9, qty + 1); draw()}
  }
  one('#cta').onclick = () => {
    if (!selected) return
    const name = selected.querySelector('.label').textContent
    if (scene === 'tasks') {
      const done = selected.classList.toggle('done')
      status.textContent = (done ? '任务已完成 · ' : '任务已重新打开 · ') + name
      draw()
    } else {
      one('#receipt').textContent = scene === 'booking'
        ? name + '\n' + dayText(date) + ' ' + selected.querySelector('.time').textContent
        : name + ' × ' + qty + '\n合计 ' + summary.textContent
      one('#result').showModal()
    }
  }
  one('#about').onclick = () => one('#details').showModal()
  all('[data-close]').forEach(button => {
    button.onclick = () => button.closest('dialog').close()
  })
  draw()
})()
`;function Se(a={}){const t=typeof a?.scene=="string"&&Object.hasOwn(Ne,a.scene)?a.scene:"booking",n=Ne[t],s=typeof a?.style=="string"&&Object.hasOwn(_e,a.style)?a.style:"clean",l=typeof a?.accent=="string"&&/^#[0-9a-f]{6}$/i.test(a.accent)?a.accent:n.accent,d=V(a?.title,n.title),u=V(a?.action,n.action),c=Array.isArray(a?.items)?a.items.filter(h=>typeof h=="string"&&h.trim()):[],m=c.length?c:n.items,r=t==="booking"?m.length+" 节可约":t==="shop"?m.length+" 件好物":"",k={booking:"预约时间",tasks:"当前任务",shop:"合计"}[t],v={booking:"仅供模拟体验，不会占用真实名额",tasks:"完成状态仅在本次体验中保留",shop:"模拟订单，不会扣款或发货"}[t],M=t==="booking"?"预约成功":"模拟订单已提交",w={booking:"sun",tasks:"check",shop:"bag"}[t];return`<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; base-uri 'none'; form-action 'none'">
<title>${d}</title>
<style>:root{${qt(l,s)};color-scheme:${s==="dark"?"dark":"light"}}${At}</style>
</head>
<body data-scene="${t}" data-style="${s}">
<main>
  <header>
    <div class="logo">${C(w)}</div><h1>${d}</h1>
    <button id="about" class="info" aria-haspopup="dialog">${C("info")}设计说明</button>
  </header>
  <section class="hero">
    <div><span>${n.kicker}</span><h2>${n.hero}</h2></div>
    ${Nt(t)}
  </section>
  <section aria-labelledby="heading">
    <div class="heading"><h2 id="heading">${n.heading}</h2><span id="count">${r}</span></div>
    ${t==="tasks"?'<div id="progress" aria-hidden="true"><span></span></div>':""}
    ${jt(t)}
    <div id="items">${m.map((h,f)=>Lt(t,h.trim(),f)).join("")}</div>
    <p id="empty" hidden></p>
    <p id="feedback" role="status"></p>
  </section>
  <footer>
    ${t==="shop"?`<div class="stepper"><label for="qty">购买数量</label><div class="count">
      <button id="minus" aria-label="减少数量">${C("minus")}</button><output id="qty">1</output>
      <button id="plus" aria-label="增加数量">${C("plus")}</button>
    </div></div>`:""}
    <div class="bar">
      <div class="summary"><small>${k}</small><strong id="summary" aria-live="polite"></strong></div>
      <button class="primary" id="cta"><span>${u}</span>${C(t==="tasks"?"check":"arrow")}</button>
    </div>
    <p class="note">${v}</p>
  </footer>
</main>
<dialog id="details" aria-labelledby="about-title">
  <div class="dialog-top"><h2 id="about-title">设计说明</h2><button class="close" data-close aria-label="关闭">${C("close")}</button></div>
  <h3>使用场景</h3><p>${V(a?.brief,n.heading)}</p>
  <h3>面向人群</h3><p>${V(a?.audience,"所有用户")}</p>
  <button class="primary" data-close>返回体验</button>
</dialog>
${t==="tasks"?"":`<dialog id="result" aria-labelledby="success" aria-describedby="receipt">
  <div class="ok-icon">${C("check")}</div><h2 id="success">${M}</h2>
  <p id="receipt"></p><p class="note">${v}</p>
  <button class="primary" data-close>知道了</button>
</dialog>`}
<script>${Ot}<\/script>
</body>
</html>`}const Dt=[[gt,"blue"],[ht,"teal"],[pt,"rose"],[Fe,"purple"]],ne=Array.from({length:4},(a,t)=>({id:String(t),type:"stage",position:{x:0,y:t*149},data:{}})),T={padding:.12,minZoom:.38,maxZoom:1.15};function Ht({data:a}){const{i:t,title:n,detail:s,status:l,design:d,accent:u}=a,[c,m]=!d&&t===2?[bt,"orange"]:Dt[t];return e.createElement("div",{className:"studio-node "+l},t!==0&&e.createElement(Ee,{type:"target",id:"in",position:ze.Top}),e.createElement("div",{className:"tile "+m},e.createElement(c,{size:20})),e.createElement("div",{className:"node-text"},e.createElement("b",null,n),e.createElement("p",null,s)),l==="running"?e.createElement(se,{className:"spin accent",size:17}):l==="done"?e.createElement("span",{className:"step-ok"},e.createElement(oe,{size:14})):d&&t===2?e.createElement("span",{className:"swatch",style:{background:u}}):e.createElement(ut,{className:"node-go",size:16}),t!==3&&e.createElement(Ee,{type:"source",id:"out",position:ze.Bottom}))}const Tt={stage:Ht};function Ie(a,t,n){const s=document.createElement("a"),l=URL.createObjectURL(new Blob([t],{type:n+";charset=utf-8"}));s.href=l,s.download=a.replace(/[\\/:*?"<>|\x00-\x1f]/g,"_"),document.body.append(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(l),3e3)}function Ft({documentHtml:a,expanded:t,setExpanded:n,ready:s,exportHtml:l,edit:d,rev:u,design:c}){const m=p.useRef(null);return p.useEffect(()=>{t&&m.current?.focus();function r(k){k.key==="Escape"&&n(!1)}return window.addEventListener("keydown",r),()=>window.removeEventListener("keydown",r)},[t]),e.createElement("section",{className:"live-preview"+(t?" maximized":""),"aria-label":"预览区"},e.createElement("div",{className:"preview-window"},e.createElement("div",{className:"preview-top"},e.createElement("b",null,e.createElement("span",{className:s?"ready":""}),s?c?"设计稿已生成":"原型已生成":"即时预览"),e.createElement("div",null,e.createElement(I,{label:"重置预览交互",icon:mt,onClick:d}),e.createElement("button",{ref:m,className:"icon-btn","data-testid":"studio-expand","aria-label":t?"收起预览":"放大预览",title:t?"收起预览":"放大预览",onClick:()=>n(!t)},t?e.createElement(ft,{size:17}):e.createElement(Me,{size:17})))),e.createElement("div",{className:"preview-content"},e.createElement("iframe",{key:u,sandbox:"allow-scripts",title:"作品预览",srcDoc:a})),t&&e.createElement("div",{className:"preview-actions"},e.createElement("button",{onClick:()=>n(!1)},"返回编辑"),e.createElement("button",{className:"primary","data-testid":"expanded-download",onClick:l},e.createElement(je,{size:15}),"下载 HTML"))),e.createElement("button",{className:"mobile-cover",onClick:()=>n(!0),"aria-label":"打开交互预览"},e.createElement("span",null,e.createElement(Me,{size:15}),"点击体验")))}function _t({mode:a}){const t=a==="design",n=Ke.find(o=>o.id===a),s=t?"prototype":"design",l=t?"产品原型":"UI 设计",[d,u]=p.useState(()=>qe(a)),{scene:c,drafts:m}=d,r=m[c],[k,v]=p.useState(ne),[M,w]=p.useState(-1),[h,f]=p.useState(-1),[g,y]=p.useState(!1),[Z,j]=p.useState(!1),[O,q]=p.useState(!1),[D,U]=p.useState(null),[ce,de]=p.useState(!0),[Ve,Y]=p.useState(0),[pe,J]=p.useState(""),[ue,R]=p.useState(r),S=p.useRef(null),me=p.useRef(null),he=p.useRef(null),fe=p.useRef(null),K=p.useRef(0),W=p.useRef({}),be=p.useRef(!0),$=h===4,x=h>=0&&h<4,_=t?"设计稿":"交互原型",ge=Q(r),A=[[t?"设计需求":"产品需求",r.title+" · "+r.audience,"title"],[t?"内容结构":"梳理页面",t?N[c].label+" · "+ge.items.length+" 项内容":{booking:"课程 → 预约 → 结果",tasks:"列表 → 详情 → 完成",shop:"商品 → 下单 → 结果"}[c],"items"],[t?"视觉风格":"交互规则",t?P[r.style]+" · "+ie[r.accent]:"主操作 · "+r.action,t?"style":"action"],[t?"生成设计稿":"生成原型",$?"已完成 · 可预览和下载":t?"移动界面 · HTML":"3 个步骤 · HTML","generate"]],Pe=p.useMemo(()=>{const o=Q(ue);return(t?Se:Ce)(o)},[ue,t]),Qe=k.map((o,i)=>({...o,data:{i,design:t,accent:r.accent,title:A[i][0],detail:A[i][1],status:i===h?"running":i<h?"done":i===M?"focused":""},ariaLabel:A[i][0]})),Ze=[0,1,2].map(o=>{const i=h>o?"#7262ed":"#a7afc4";return{id:"link-"+o,source:String(o),target:String(o+1),sourceHandle:"out",targetHandle:"in",type:"smoothstep",animated:x&&h===o+1,style:{stroke:i,strokeWidth:2},markerEnd:{type:We.ArrowClosed,color:i}}});p.useEffect(()=>{document.title="流序 · "+n.title+"工作流";const o=new ResizeObserver(()=>requestAnimationFrame(()=>S.current?.fitView(T)));o.observe(me.current);const i=z=>{z.target.closest("[data-popup]")||y(!1)},b=z=>{z.key==="Escape"&&y(!1)};return document.addEventListener("pointerdown",i),document.addEventListener("keydown",b),()=>{K.current++,o.disconnect(),document.removeEventListener("pointerdown",i),document.removeEventListener("keydown",b)}},[]),p.useEffect(()=>{try{localStorage.setItem(le(a),JSON.stringify(d)),de(!0)}catch{de(!1)}},[d]),p.useEffect(()=>{if(be.current){be.current=!1;return}const o=setTimeout(()=>R(r),220);return()=>clearTimeout(o)},[r]),p.useEffect(()=>{O&&he.current?.showModal()},[O]);function B(o){clearTimeout(fe.current),J(o),fe.current=setTimeout(()=>J(""),2600)}function X(o){x||(u({scene:c,drafts:{...m,[c]:{...r,...o}}}),f(-1),U(null))}function xe(o,i=!1){if(x)return;const b=!i&&m[o]||re(o);u({scene:o,drafts:{...m,[o]:b}}),R(b),f(-1),U(null),w(-1),Y(z=>z+1),i&&(v(ne),requestAnimationFrame(()=>S.current?.fitView(T)),B("已恢复当前场景的示例内容"))}function ye(o){const i=W.current[o];i&&(i.scrollIntoView({block:"center",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"}),i.focus({preventScroll:!0}))}function Ue(o){if(!x){if(o===3){$?j(!0):ke();return}w(o),ye(A[o][2])}}function G(){const o=xt(r);return U(o),o?(j(!1),requestAnimationFrame(()=>ye(o.key)),!1):!0}async function ke(){if(x||!G())return;const o=++K.current;w(-1),y(!1),R(r);for(let i=0;i<4;i++)if(f(i),await new Promise(b=>setTimeout(b,matchMedia("(prefers-reduced-motion: reduce)").matches?75:295)),o!==K.current)return;f(4),Y(i=>i+1)}function we(){G()&&(Ie(r.title+"-"+_+".html",(t?Se:Ce)(ge),"text/html"),B("HTML 已导出，可离线打开体验"))}function Ye(){G()&&(Ie(r.title+"-"+_+"说明.md",yt(r,a),"text/markdown"),B("已导出设计与交互说明"))}function Je(){const o=qe(s),i={...r,style:t?r.style:o.drafts[c]?.style||r.style};try{localStorage.setItem(le(s),JSON.stringify({scene:c,drafts:{...o.drafts,[c]:i}})),location.assign("./?flow="+s)}catch{q(!1),B("当前浏览器无法保存，请先导出说明。")}}function H(o,i,b={}){const z=b.rows?"textarea":"input";return e.createElement("label",{className:"field"},e.createElement("span",null,i,b.hint&&e.createElement("small",null,b.hint)),e.createElement(z,{ref:ee=>W.current[o]=ee,value:r[o],name:o,"data-testid":"studio-"+o,onFocus:()=>w(o==="items"?1:o==="action"?2:0),onChange:ee=>X({[o]:ee.target.value}),maxLength:b.max||32,rows:b.rows,autoComplete:"off","aria-invalid":D?.key===o}),D?.key===o&&e.createElement("em",{role:"alert"},D.message))}const ve=x?A[h][0]+"…":$?"下载 HTML":"生成"+_;return e.createElement("main",{className:"studio"},e.createElement("header",{className:"top"},e.createElement("div",{className:"brand"},e.createElement("img",{src:"./flow.svg",alt:""}),e.createElement("b",null,"流序")),e.createElement("span",{className:"slash"},"/"),e.createElement("div",{className:"top-title","data-popup":!0},e.createElement("button",{className:"title-btn","data-testid":"menu",onClick:()=>y(!g)},e.createElement("h1",null,n.title),e.createElement(Xe,{size:15})),g&&e.createElement("div",{className:"popover file-menu"},e.createElement(Ge,{active:a}),e.createElement("button",{disabled:x,onClick:()=>{y(!1),q(!0)}},e.createElement(te,{size:16}),"恢复当前示例"),e.createElement("small",null,ce?"已自动保存到本机":"本机存储不可用"))),e.createElement("span",{className:"saved"},e.createElement(et,{size:16}),ce?"已保存到本机":"本机存储不可用"),e.createElement("div",{className:"top-actions"},e.createElement(tt,{active:a}),e.createElement("button",{className:"run-tab",onClick:()=>{R(r),j(!0)}},e.createElement(Fe,{size:16}),"预览"))),e.createElement("div",{className:"workspace studio-space"},e.createElement("section",{className:"studio-canvas"},e.createElement("div",{className:"pipeline",ref:me},e.createElement("div",{className:"pipeline-caption"},e.createElement("span",null,t?"UI 设计工作流":"产品原型工作流"),e.createElement("small",null,$?"已完成":x?h+1+" / 4":"点击步骤可编辑")),e.createElement("div",{className:"flow-zone"},e.createElement(at,{nodes:Qe,edges:Ze,nodeTypes:Tt,fitView:!0,fitViewOptions:T,onInit:o=>S.current=o,onNodesChange:o=>v(i=>nt(o.filter(b=>b.type==="position"||b.type==="dimensions"),i)),onNodeClick:(o,i)=>Ue(+i.id),nodesConnectable:!1,nodesDraggable:!x,deleteKeyCode:null,minZoom:.25,maxZoom:1.5,proOptions:{hideAttribution:!0},panOnDrag:!0,zoomOnDoubleClick:!1})),e.createElement("div",{className:"pipeline-tools floating group"},e.createElement(I,{icon:ot,label:"缩小",onClick:()=>S.current?.zoomOut({duration:180})}),e.createElement(I,{icon:st,label:"放大",onClick:()=>S.current?.zoomIn({duration:180})}),e.createElement("i",null),e.createElement(I,{icon:it,label:"适应画布",onClick:()=>S.current?.fitView({...T,duration:200})}),e.createElement(I,{icon:te,label:"整理步骤",onClick:()=>{v(ne),requestAnimationFrame(()=>S.current?.fitView({...T,duration:180}))}}))),e.createElement(Ft,{expanded:Z,setExpanded:j,ready:$,rev:Ve,design:t,documentHtml:Pe,exportHtml:we,edit:()=>Y(o=>o+1)})),e.createElement("aside",{className:"panel studio-panel"},e.createElement("div",{className:"panel-head"},e.createElement(n.Icon,{className:"accent",size:18}),e.createElement("h2",null,t?"设计设置":"原型设置"),e.createElement(I,{icon:te,label:"恢复当前示例",disabled:x,onClick:()=>q(!0)})),e.createElement("div",{className:"panel-scroll"},e.createElement("fieldset",{disabled:x,className:"studio-form"},e.createElement("div",{className:"samples"},Object.entries(N).map(([o,i])=>e.createElement("button",{key:o,"aria-pressed":c===o,"data-testid":"scene-"+o,onClick:()=>xe(o)},i.label))),H("title","产品名称"),H("brief","需求描述",{rows:2,max:240}),H("audience","目标用户"),H("items",c==="booking"?"课程列表":c==="tasks"?"任务列表":"商品列表",{rows:3,max:280,hint:"每行一项，最多 8 项"}),t&&e.createElement(e.Fragment,null,e.createElement("h4",null,"界面风格"),e.createElement("div",{className:"styles"},Object.entries(P).map(([o,i],b)=>e.createElement("button",{key:o,ref:z=>{r.style===o&&(W.current.style=z)},className:o,"aria-pressed":r.style===o,onClick:()=>{w(2),X({style:o})}},e.createElement("span",null,e.createElement("i",null),e.createElement("i",null),e.createElement("i",null)),i)))),H("action","主按钮文案",{max:14}),e.createElement("div",{className:"paints"},e.createElement("h4",null,"主题色"),Object.entries(ie).map(([o,i])=>e.createElement("button",{key:o,title:i,"aria-label":i,"aria-pressed":r.accent===o,onClick:()=>X({accent:o})},e.createElement("span",{style:{background:o}},r.accent===o&&e.createElement(oe,{size:15}))))),e.createElement("p",{className:"studio-note"},"根据所选场景和字段在本机套用模板。预览中的操作均为模拟，无需账号或订单号。"))),e.createElement("div",{className:"studio-footer"},e.createElement("div",{"aria-live":"polite",className:"studio-feedback "+($?"complete":"")},$?e.createElement(e.Fragment,null,e.createElement(oe,{size:15}),_,"已生成",e.createElement("button",{className:"carry","data-testid":"transfer",onClick:()=>q("transfer")},"继续做",l,e.createElement(rt,{size:14}))):x?e.createElement(e.Fragment,null,e.createElement(se,{className:"spin",size:14}),"第 ",h+1," 步 · ",A[h][0]):D?e.createElement("span",{className:"danger"},D.message):e.createElement(e.Fragment,null,e.createElement("span",null,"本地模板生成，无需账号或订单号"))),e.createElement("div",{className:"studio-ctas"},$?e.createElement("button",{className:"primary","data-testid":"studio-download",onClick:we},e.createElement(je,{size:16}),ve):e.createElement("button",{className:"primary","data-testid":"studio-run",onClick:ke,disabled:x},x?e.createElement(se,{className:"spin",size:16}):e.createElement(lt,{fill:"currentColor",size:15}),ve),e.createElement("button",{className:"note-button",disabled:x,onClick:Ye,title:"下载需求说明"},e.createElement(ct,{size:16}),"导出说明"))))),O&&e.createElement("dialog",{ref:he,"aria-label":O==="transfer"?"沿用当前内容":"恢复当前示例",onCancel:()=>q(!1)},O==="transfer"?e.createElement(e.Fragment,null,e.createElement("h2",null,"将当前内容带入",l,"？"),e.createElement("p",null,"「",r.title,"」的名称、需求、用户、列表、按钮文案和主题色会替换「",l,"」中「",N[c].label,"」的对应内容。其他场景和当前草稿都会保留。"),e.createElement("div",{className:"dialog-buttons"},e.createElement("button",{onClick:()=>q(!1)},"取消"),e.createElement("button",{className:"primary","data-testid":"confirm-transfer",onClick:Je},"带入并打开"))):e.createElement(e.Fragment,null,e.createElement("h2",null,"恢复",N[c].label,"示例？"),e.createElement("p",null,"此工作流下的当前场景将恢复默认文字、颜色和布局，其他场景的草稿会保留。"),e.createElement("div",{className:"dialog-buttons"},e.createElement("button",{onClick:()=>q(!1)},"取消"),e.createElement("button",{className:"primary",onClick:()=>{xe(c,!0),q(!1)}},"确认恢复")))),pe&&e.createElement("div",{className:"toast",role:"status"},pe,e.createElement(I,{icon:dt,label:"关闭提示",onClick:()=>J("")})))}export{_t as default};
