'use strict'
const mediaRoot=new URL('media/',document.currentScript.src)
const $=id=>document.getElementById(id)
const all=s=>[...document.querySelectorAll(s)]
const fmt=n=>n.toLocaleString('en-US')
const sum=a=>a.reduce((x,y)=>x+y,0)
const sign=n=>n>0?'+':''
const icon=k=>`<svg aria-hidden="true"><use href="#${k}"/></svg>`
const photo=(file,alt)=>`<button class="photo" aria-label="放大查看，${alt}"><img src="${new URL(file,mediaRoot).href}" alt="${alt}"><span>${icon('expand')}</span></button>`
const source=(url,title)=>`<a href="${url}" rel="noreferrer" target="_blank">${title}</a>`
function tabs(id,labels,current,change){
 const box=$(id)
 box.innerHTML=labels.map((t,i)=>`<button aria-pressed="${current===i}">${t}</button>`).join('')
 Array.from(box.children).forEach((el,i)=>el.onclick=()=>{
  for(const b of box.children)b.setAttribute('aria-pressed',String(el===b))
  change(i)
 })
 change(current)
}
const nav=$('nav'),menu=document.querySelector('.hamburger')
function toggle(v){nav.classList.toggle('open',v);menu.setAttribute('aria-expanded',v);menu.innerHTML=icon(v?'close':'menu')}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
document.addEventListener('click',e=>{
 if(!e.composedPath().includes(menu)&&nav.classList.contains('open'))toggle(false)
 const img=e.target.closest('.photo')?.querySelector('img')
 if(img){
  const box=$('lightbox'),target=box.querySelector('img')
  target.src=img.src;target.alt=img.alt;box.querySelector('p').textContent=img.alt
  box.showModal()
 }
})
all('dialog').forEach(d=>{
 d.querySelector('.close').onclick=()=>d.close()

 d.addEventListener('click',e=>{
  if(e.target!==d)return
  const r=d.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()
 })
})
all('.note-open').forEach(b=>b.onclick=()=>$('notes').showModal())
const links=all('#nav a'),scrollbar=document.querySelector('.scroll')
const benchLinks=all('.benchlinks a'),benchBar=document.querySelector('.benchbar')
function locationUpdate(){
 let active=links.filter(a=>$(a.hash.slice(1)).getBoundingClientRect().top<160).at(-1)||links[0]
 if(scrollY+innerHeight>=document.documentElement.scrollHeight-2)active=links.at(-1)
 links.forEach(a=>{
  a.classList.toggle('active',a===active)
  if(a===active)a.setAttribute('aria-current','location')
  else a.removeAttribute('aria-current')
 })
 const currentBench=$('hybio').getBoundingClientRect().top<=benchBar.getBoundingClientRect().bottom+1?'#hybio':'#scienceboard'
 for(const a of benchLinks){
  if(a.hash===currentBench)a.setAttribute('aria-current','location')
  else a.removeAttribute('aria-current')
 }
 scrollbar.style.width=100*scrollY/(document.documentElement.scrollHeight-innerHeight)+'%'
}
addEventListener('scroll',locationUpdate,{passive:true})
addEventListener('load',locationUpdate)
addEventListener('resize',locationUpdate)

// The request and the returned passage travel in opposite directions.
// The last path is software feedback to the agent, not an update to the index.
const architectureSteps=[
 {label:'建库',nodes:['source','cards','library'],edges:['process','publish'],
  detail:'Demo Forge 将 <strong>KAlgebra 手册与源码</strong>切成带出处的卡片。建库后，智能体可以分别查阅操作说明和实现细节。'},
 {label:'提问',nodes:['agent','library'],edges:['recall:0'],
  detail:'HY4 要删除变量 euler。任务开始时，手册提示<strong>双击数值可以编辑</strong>，但没有说明如何删除。智能体用 Recall 继续追问。'},
 {label:'取证',nodes:['library','agent'],edges:['recall:1'],
  detail:'Viewer 在 KAlgebra 资料库里找到了编辑窗口的源码。第二条结果出现了 <strong>Remove Variable</strong>，说明删除按钮就在编辑窗口里。'},
 {label:'操作',nodes:['agent','desktop'],edges:['desktop:0'],
  detail:'把两条线索放在一起，智能体先<strong>双击 euler 的数值</strong>，再点击编辑窗口左下角的删除按钮。'},
 {label:'验证',nodes:['desktop','agent'],edges:['desktop:1'],
  detail:'智能体再次查看变量列表，确认 <strong>euler 已消失，e 仍保留</strong>。这次运行在第 4 回合完成，并通过了任务检查。'}
]
const sysBox=$('systemMap'),sysPlay=$('sysPlay'),sysSteps=$('sysSteps')
let sysIndex=0,sysTimer=null
sysSteps.innerHTML=architectureSteps.map(({label})=>`<button type="button" aria-controls="sysDetail">${label}</button>`).join('<i aria-hidden="true"></i>')
const stepButtons=all('#sysSteps button')
function showArchitecture(i){
 sysIndex=i
 const step=architectureSteps[i]
 stepButtons.forEach((b,k)=>b.setAttribute('aria-pressed',i===k))
 all('#systemMap [data-node]').forEach(n=>n.classList.toggle('is-lit',step.nodes.includes(n.dataset.node)))
 all('#systemMap [data-edge]').forEach(line=>{
  const key=line.dataset.edge
  Array.from(line.children).forEach((wire,j)=>wire.classList.toggle('is-lit',step.edges.includes(key)||step.edges.includes(key+':'+j)))
 })
 $('sysDetail').innerHTML=step.detail
}
function setArchitecturePlay(running){
 clearInterval(sysTimer)
 sysTimer=null
 sysBox.toggleAttribute('data-playing',running)
 const label=running?'暂停示例':sysIndex===architectureSteps.length-1?'重新播放':'播放示例'
 sysPlay.innerHTML=icon(running?'pause':'play')+label
 sysPlay.setAttribute('aria-label',label)
 if(running)sysTimer=setInterval(()=>{
  showArchitecture(sysIndex+1)
  if(sysIndex===architectureSteps.length-1)setArchitecturePlay(false)
 },4000)
}
stepButtons.forEach((button,i)=>button.onclick=()=>{
 showArchitecture(i)
 setArchitecturePlay(false)
})
sysPlay.onclick=()=>{
 if(sysIndex===architectureSteps.length-1)showArchitecture(0)
 setArchitecturePlay(!sysTimer)
}
showArchitecture(0)
setArchitecturePlay(false)
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(([entry])=>{
  if(!entry.isIntersecting&&sysTimer)setArchitecturePlay(false)
 })
 observer.observe(sysBox)
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)setArchitecturePlay(false)})
document.addEventListener('click',e=>{
 if(sysTimer&&e.target.closest('.note-open, a[href^="#"]'))setArchitecturePlay(false)
})


tabs('covTabs',['核心覆盖率','累计资料'],0,k=>{
 const hi=k?8000:100
 const value=n=>k?fmt(n):n.toFixed(2)+'%'
 const pt=(n,i)=>[58+i*143,225-n/hi*196]
 let svg=`<svg viewBox="0 0 538 266" role="img" aria-label="四轮采集变化">`
 for(let i=0;i<5;i++){
  const y=225-i*49
  svg+=`<path d="M55 ${y}H491" stroke="#e3e8f3" stroke-dasharray="4 4"/><text text-anchor="end" x="44" y="${y+5}">${hi*i/4}${k?'':'%'}</text>`
 }
 ;['首轮','扩充一','扩充二','扩充三'].forEach((s,i)=>svg+=`<text x="${58+143*i}" y="255">${s}</text>`)
 Object.values(DATA.coverage).forEach((series,j)=>{
  const color=j?'#08a8a7':'#3b5dff',path=series.map((row,i)=>pt(row[1-k],i).join(',')).join(' L')
  svg+=`<defs><linearGradient id="fill${j}" x2="0" y2="1"><stop stop-color="${color}" stop-opacity=".18"/><stop offset="1" stop-color="${color}" stop-opacity=".015"/></linearGradient></defs><path d="M${path}V225 H58Z" fill="url(#fill${j})"/><path d="M${path}" fill="none" stroke="${color}" stroke-width="3" stroke-linejoin="round"/>`
  series.forEach((row,i)=>{
   const n=row[1-k],[x,y]=pt(n,i),above=k?(i>0?j:!j):!j
   svg+=`<circle cx="${x}" cy="${y}" r="5" stroke="${color}" stroke-width="3" fill="white"/><text style="fill:${color};font-weight:600" x="${x}" y="${y+(above?-13:23)}">${value(n)}</text>`
  })
 })
 $('coverage').innerHTML=svg+'</svg>'
})
const shots=[
 [[6,'知识卡片','C 把目标移到画面中心，G 才会飞向目标。'],[7,'原文','在 Celestia 快捷键表中核对 Center 和 Goto。']],
 [[2,'搜索','输入 lighting soft，第二条结果指向光照命令说明。'],[3,'知识卡片','soft 和 flat 都只用环境光，区别在于是否保留阴影。'],[4,'原文','对照手册中的光照示意图，观察方块下方的阴影。'],[5,'配图','RCSB PDB 的图 7 用颜色表示不同位置的预测置信度。'],[1,'概览','按软件独立建库，Viewer 展示文档、章节与知识卡片。']],
 [[9,'采样地图','美国 EPA 南加州湾采样图中，绿色圆点越大，监测项目越多。'],[8,'搜索','查询 v.db.addcolumn，核对给属性表添加字段的命令和示例。']],
 [[11,'图文示例','红色直线与蓝色抛物线在 (1, 1) 相切。'],[10,'矩阵运算','按行输入矩阵，核对二阶行列式的计算结果。']],
 [[12,'知识卡片','IsConnected.image 给出了连续映射保留连通性的条件。'],[13,'原文','对照 mathlib 源码，检查原集合连通、函数在该集合上连续两个前提。']],
 [[14,'知识卡片','在表格中横跨两列并居中，核对 multicolumn 的前两个参数。'],[15,'原文','在示例里找到跨列标题的位置，替换文字时保留列数和对齐方式。']]
]
const colors=['#5392f9','#7e79ef','#009fa2','#6d9fff','#3959e8','#7480ce']
tabs('libraries',DATA.library.map(([name,n,c],i)=>`<span>${name}</span><span>${fmt(n)}</span><span><i style="--w:${c/73703*100}%;--c:${colors[i]}"></i>${fmt(c)}</span>`),2,i=>{
 const [name,,,scope]=DATA.library[i]
 $('scope').textContent=name+' · '+scope
 $('viewName').textContent=name
 tabs('viewTabs',shots[i].map(s=>s[1]),0,k=>{
  const [n,title,caption]=shots[i][k]
  $('viewImage').innerHTML=photo('viewer'+n+'.png',name+' · Viewer 演示 · '+title)
  $('viewText').textContent=caption
 })
})
const methods=['关键词检索','关键词 ＋ 常见问法','混合检索 ＋ Qwen 精排','上下文混合检索 ＋ 多模型精排']
let methodIndex=3
function paired(domain){
 tabs('pairTabs',['关键词','加常见问法','混合 + Qwen','多模型精排'],methodIndex,m=>{
  methodIndex=m
  const names={q:'生物医学',g:'地球科学'}
  const ids=Object.keys(DATA.paired).filter(id=>!domain||id.startsWith(domain===1?'q':'g'))
  const hits=(id,method)=>DATA.paired[id][method].replace(/0/g,'').length
  const counts=[0,1,2,3].map(n=>ids.filter(id=>hits(id,m)===n).length)
  const totals=[0,3].map(method=>ids.filter(id=>hits(id,method)===3).length)
  $('pairStats').innerHTML=`<div><strong>${counts[3]}</strong> / ${ids.length} 题</div><b>三种问法全部命中</b><p>从关键词检索到多模型精排，三种问法全命中的比例从 ${100*totals[0]/ids.length}% 升至 ${100*totals[1]/ids.length}%。每个圆点代表一道题，颜色表示命中次数。</p>`
  $('pairLegend').innerHTML=[3,2,1,0].map(n=>`<span class="hit${n}">命中 ${n} 次 · ${counts[n]} 题</span>`).join('')
  // Compare exactly the same questions and phrasings in the current domain.
  const partial=ids.filter(id=>[1,2].includes(hits(id,0)))
  const full=partial.filter(id=>hits(id,m)===3).length
  const later=ids.flatMap(id=>[...DATA.paired[id][0]].flatMap((rank,i)=>
   Number(rank)>1?[Number(DATA.paired[id][m][i])]:[]))
  const first=later.filter(r=>r===1).length
  const report=m===0?[
   ['不同问法揭示了检索的改进空间。',`${partial.length} 题能通过部分问法找到答案。补充同义表达，有机会让这些资料被更多问法命中。`],
   ['把答案排得更靠前。',`有 ${later.length} 次查询要读到第 2 至 5 条才看到直接答案。点选混合检索或多模型精排，可以对比这些答案的新位置。`]
  ]:[
   ['换个说法也能找到。',`关键词检索时，${partial.length} 题只命中一两种问法。改用${methods[m]}后，其中 ${full} 题的三种问法全部命中。同一条知识可以匹配更多表达方式。`],
   ['直接答案更靠前。',`关键词检索时有 ${later.length} 次查询的首个答案排在第 2 至 5 条。换用当前方案后，其中 ${first} 次排到首位，智能体可以更早看到关键步骤。`]
  ]
  $('retrievalNotes').innerHTML=report.map(([claim,detail])=>`<li><b>${claim}</b>${detail}</li>`).join('')

  $('grids').innerHTML=Object.entries(names).map(([key,label])=>{
   const group=ids.filter(s=>s[0]===key)
   if(!group.length)return ''
   const cells=group.map((id,j)=>`<button class="hit${hits(id,m)}" data-key="${id}" aria-label="${id}，命中 ${hits(id,m)} 次" tabindex="${j?-1:0}"></button>`).join('')
   return `<div><b>${label}</b><div class="matrix">${cells}</div></div>`
  }).join('')
  $('pairHint').textContent='选择圆点，查看三种问法各自的首次命中名次。'
  const show=b=>{
   const key=b.dataset.key
   all('.matrix .selected').forEach(v=>v.classList.remove('selected'))
   b.classList.add('selected')
   const rank=DATA.paired[key][m].split('').map(v=>v==='0'?'未命中':'第 '+v+' 条')
   $('pairHint').textContent=key+' · 三种问法依次为 '+rank.join('、')
  }
  all('.matrix button').forEach(b=>{
   b.onpointerenter=b.onfocus=b.onclick=()=>show(b)
   b.onkeydown=e=>{
    const next={ArrowLeft:-1,ArrowRight:1,ArrowUp:-10,ArrowDown:10}[e.key]
    if(!next)return
    e.preventDefault()
    const cells=Array.from(b.parentElement.children),target=cells[cells.indexOf(b)+next]
    if(target){b.tabIndex=-1;target.tabIndex=0;target.focus()}
   }
  })
 })
}

tabs('domains',['全部','生物医学','地球科学'],0,k=>{
 paired(k)
 const rows=Object.values(DATA.metrics)[k]
 const cells=['方法','Recall@5','Precision@5','NDCG@5']
 $('metrics').innerHTML=`<div class="metric cap">${cells.map(label=>'<span>'+label+'</span>').join('')}</div>`+rows.map((r,i)=>`<div class="metric"><b>${methods[i]}</b>${r.slice(0,3).map((v,m)=>`<div><span class="micro">${cells[m+1]}</span><i style="--w:${m===2?v*100:v}%"></i>${m===2?v.toFixed(4):v.toFixed(2)+'%'}</div>`).join('')}</div>`).join('')
 $('metricNote').textContent=`共 ${k?300:600} 次查询 · 多模型方案比关键词检索多命中 ${sum(rows[3][3])-sum(rows[0][3])} 次，首条直接命中从 ${rows[0][3][0]} 次增至 ${rows[3][3][0]} 次。三项指标依次衡量答案召回率、有用片段占比和排序质量。`
})
$('example').innerHTML=DATA.questions.map(([title],i)=>`<option value="${i}">${title}</option>`).join('')
$('example').onchange=()=>{
 const [,first,answer,variants]=DATA.questions[$('example').selectedIndex]
 tabs('variants',variants.map(q=>q[0]),first,i=>{
  $('ranking').innerHTML=variants[i][1].map((n,k)=>`<div><span>${methods[k]}</span><div class="ranks">${[1,2,3,4,5].map(j=>`<i class="${j===n?'hit':''}">${j}</i>`).join('')}</div><b>${n?'第 '+n+' 条':'未命中'}</b></div>`).join('')
  $('answer').textContent='参考答案 · '+answer
 })
}
$('example').onchange()
tabs('roadTabs',['执行结果','召回配图'],0,i=>{
 $('roadImg').innerHTML=i?photo('road-junction.jpg','Road Centerline · 路口四条中心线共用一个节点'):photo('road-junction.png','QGIS · 智能体完成后的道路图层')
})


// The page and CSV use the same reviewed records.
const models=['HY4','GPT-6.1-sol','GPT-6.1-terra']
const groups=['hy4','6.1-sol','6.1-terra']
const apps=['Celestia','ChimeraX','GrassGIS','KAlgebra','Lean','TeXstudio']
const tasks=['BGC 识别','分子性质预测','表位预测','基因组耐药性预测','切片表达预测','剪接影响预测','酶变异功能预测','质粒重建与定位','组合突变效应','复合物质量评估','蛋白质互作预测','单细胞多组学整合','空间细胞类型标注']
const modelsFor=i=>[DATA.science[groups[i]],DATA.science[groups[i]+'+rag']]
const delta=(n,d=2)=>(Math.abs(n)<1e-7?'0':sign(n)+n.toFixed(d))
function comparison(name,pair,detail){
 const diff=pair[1]-pair[0]
 return `<div class="model-title"><b>${name}</b><span class="${diff<0?'down':'up'}">${delta(diff)} pp</span></div>${pair.map(v=>`<div class="barrow"><i class="mini-meter" style="--w:${v}%"></i><span>${v.toFixed(2)}%</span></div>`).join('')}<small>${detail}</small>`
}
function table(headers,rows){
 return `<div class="scroll-table"><table><thead><tr>${headers.map(h=>'<th>'+h+'</th>').join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map(v=>'<td>'+v+'</td>').join('')}</tr>`).join('')}</tbody></table></div>`
}
function divergence(rows,header,precision=2){
 const max=Math.max(...rows.map(([,a,b])=>Math.abs(a-b)),.01)
 const format=x=>x.toFixed(precision)
 $('breakChart').innerHTML=`<div class="dif cap"><span>${header}</span><span>无检索</span><span>检索</span><span>变化</span></div>`+rows.map(([name,a,b])=>{
  const d=b-a,style=`--spread:${Math.abs(d)*49/max}%`
  return `<div class="dif"><span>${name}</span><span>${format(a)}</span><span>${format(b)}</span><span class="${d<0?'down':d>0?'up':''}"><i style="${style}"></i>${delta(d,precision)}</span></div>`
 }).join('')
}
let boardView=0
function board(){
 const figures=[0,1].map(j=>sum(models.map((_,i)=>sum(modelsFor(i)[j].All.passes))))
 const gain=figures[1]-figures[0]
 $('sbHeadline').textContent=`多通过 ${gain} 次，仅多用 9 回合`
 $('sbLead').textContent=`每组 1,512 次尝试。启用检索后通过次数从 ${fmt(figures[0])} 增至 ${fmt(figures[1])}，平均回合数从 10.64 变为 10.65。`
 const cards=models.map((m,i)=>{
  const values=modelsFor(i).map(r=>r.All)
  return comparison(m,values.map(v=>v.passRate),values.map(v=>sum(v.passes)+' / 504').join('  →  ')+' 次通过')
 })
 tabs('models',cards,0,i=>{
  $('breakTitle').textContent=models[i]
  const pair=modelsFor(i)
  tabs('breakTabs',['通过率','平均回合数'],boardView,k=>{
   boardView=k
   divergence(apps.map((app,j)=>[DATA.library[j][0],...pair.map(row=>k?row[app].avgSteps:row[app].passRate)]),k?'平均回合':'通过率 %')
   $('breakNote').textContent=k?'每次尝试的平均回合数，包括失败尝试。正值代表使用更多回合。':'变化按未舍入的通过率计算，单位为百分点。各软件依次有 33、28、34、31、26、16 题，各重复三轮。'
  })
 })
 const rows=models.flatMap((name,i)=>modelsFor(i).map((r,j)=>{
  const label=name+' · '+(j?'启用检索':'无检索')
  const count=sum(r.All.passes)
  return {label,r,total:[label,...r.All.passes,count,r.All.passRate.toFixed(2)+'%']}
 }))
 const [improved,flat,worse]=DATA.matched
 $('raw').innerHTML=`<p>按模型和题目归并，${improved[0]} 个组合共多通过 ${improved[1]} 次，${worse[0]} 个组合共少通过 ${-worse[1]} 次，另有 ${flat[0]} 个组合持平。</p>`+table(['模型与设置','第 1 轮','第 2 轮','第 3 轮','通过 / 504','通过率'],rows.map(r=>r.total))+
 table(['分软件通过率（%）',...DATA.library.map(d=>d[0]),'总体'],rows.map(({label,r})=>[label,...[...apps,'All'].map(a=>r[a].passRate.toFixed(2))]))
 $('turnLedgerNote').innerHTML=`操作、等待、回答和提交等非检索回合减少了 <b>15.25%</b>。未通过的轨迹少用了 ${-DATA.failureDelta} 回合，通过的轨迹多用了 ${DATA.successDelta} 回合。`
}

// Aligned bars always use a zero baseline and the same scale for both conditions.
const mean=v=>sum(v)/v.length
const change=(a,b)=>100*(b-a)/a
const changeLabel=(a,b)=>delta(change(a,b),2)+'%'
const bar=(v,max,cls='')=>`<span class="track"><i class="${cls}" style="width:${100*v/max}%"></i></span>`
function cluster(label,a,b,max,sub='',dec=2){
 return `<div class="cluster"><div class="bar-label"><b>${label}</b>${sub}</div><div class="lanes">${[a,b].map((v,i)=>`<div>${bar(v,max,i?'blue':'')}<strong>${v.toFixed(dec)}</strong></div>`).join('')}</div><strong class="diff ${b<a?'save':b>a?'spend':''}">${delta(b-a,dec)}</strong></div>`
}
function turnSet(app,selection,stable){
 return [0,1].map(i=>{
  const entries=(selection?[groups[selection-1]]:groups).map(g=>DATA.turns[g][app][stable?'stable':'all'][i])
  return entries[0].map((_,column)=>sum(entries.map(r=>r[column])))
 })
}
let selectedModel=0,stableOnly=false
function showTurns(){
 const get=app=>turnSet(app,selectedModel,stableOnly)
 const all=get('All'),n=all[0][0]
 const values=apps.map((key,j)=>{
  const [a,b]=get(key)
  return [DATA.library[j][0],a[1]/a[0],b[1]/b[0],a[0],b[2]-a[2]]
 }).sort((a,b)=>a[2]-a[1]-b[2]+b[1])
 const max=Math.ceil(Math.max(...values.flatMap(r=>r.slice(1,3)))/5)*5
 const scale=`<div class="scale"><span>应用</span><span><i>0</i><i>${max/2}</i><i>${max} 回合</i></span><span>变化</span></div>`
 $('turnBars').innerHTML=scale+values.map(([name,a,b,count,d])=>cluster(name,a,b,max,`<small>${stableOnly?count+' 次 / 组':d?'通过 '+delta(d,0)+' 次':'通过次数持平'}</small>`)).join('')
 const [a,b]=all.map(r=>r[1]/n)
 const base=get('KAlgebra'),lean=get('Lean')
 const title=`${selectedModel?models[selectedModel-1]:'三个模型合计'} · 每组 ${fmt(n)} 次 · 平均回合数 ${a.toFixed(2)} → ${b.toFixed(2)}`
 const savings=([x,y])=>x[1]-y[1]
 const drop=pair=>(100*savings(pair)/pair[0][1]).toFixed(1)+'%'
 const combined=appsToSum=>sum(appsToSum.map(app=>get(app)[1][2]-get(app)[0][2]))
 let findings
 if(stableOnly){
  findings=[
   ['同样三轮全过，数学任务需要的步骤更少。',`在入选的 ${n/3} 个组合中，Lean 和 KAlgebra 的平均回合数分别减少 ${drop(lean)} 和 ${drop(base)}。两组都完成了任务，可以直接比较解题路径的长度。`],
   ['已掌握的操作也能进一步精简。',[
    '例如删除变量，6.1-sol 与 6.1-terra 原本就能三轮全过。查到编辑窗口的入口后，两个模型每轮都只需 4 回合。',
    '以 Lean 的 C-02 为例，两组均三轮全过，HY4 的总回合数从 67 降至 13。',
    '6.1-sol 在删除变量一题中，两组均三轮全过，平均每轮从 12 回合缩短至 4 回合。',
    '6.1-terra 在删除变量一题中，两组均三轮全过，平均每轮从 21.67 回合缩短至 4 回合。'
   ][selectedModel]]
  ]
 }else if(selectedModel){
  const [focus,detail]=[
   ['用示例确定输入方式。','HY4 从球面示例中识别出 KAlgebra 支持隐式方程，直接输入斜柱面方程，省去了拆成两个函数再分别绘制的步骤。'],
   ['把自然语言映射到软件预设。','6.1-sol 从手册查到 soft 对应带阴影的环境光，可以直接应用预设，省去逐项调整光照参数的操作。ChimeraX 的 84 次尝试均通过。'],
   ['明确操作入口，缩短执行路径。',`KAlgebra 把删除按钮放在变量编辑框里。启用检索后，6.1-terra 完成删除操作的平均回合数从 21.67 降至 4。该软件的整体平均回合数减少了 ${drop(base)}。`]
  ][selectedModel-1]
  findings=[
   [focus,detail],
   ['检索还能补充专业软件的操作细节。',`在 Celestia 和 ChimeraX 上，${models[selectedModel-1]} 合计多通过 ${combined(['Celestia','ChimeraX'])} 次。天体名称的写法和光照预设的区别，都可以直接查阅软件文档。`]
  ]
 }else{
  const nonSearch=all[0][1]-all[1][1]+all[1][3]
  findings=[
   ['每千回合能完成更多任务。',`三个模型合计用 ${fmt(all[1][3])} 个回合主动查资料，其他回合减少了 ${fmt(nonSearch)} 个。每千回合的通过次数从 ${(1000*all[0][2]/all[0][1]).toFixed(1)} 增至 ${(1000*all[1][2]/all[1][1]).toFixed(1)}。`],
   ['数学任务上的路径缩短最明显。',`把主动检索也计入总回合后，三个模型在 KAlgebra 和 Lean 上的解题路径都缩短了。两款软件的平均回合数分别下降 ${drop(base)} 和 ${drop(lean)}。`]
  ]
 }

 $('turnStory').innerHTML=`<h3>${title}</h3><ul class="brief-list">${findings.map(([head,copy])=>`<li><b>${head}</b>${copy}</li>`).join('')}</ul>`

 $('sbSample').textContent=stableOnly?'按模型和题目配对，只保留两组各三轮均通过的组合。':'统计范围为全部尝试，平均回合数包含主动检索。'
}
tabs('sampleTabs',['全部尝试','两组都三轮全过'],0,i=>{stableOnly=!!i;showTurns()})
tabs('turnModelTabs',['全部模型',models[0],...groups.slice(1)],0,i=>{selectedModel=i;showTurns()})
board()
// HyBioBench uses the complete core set for every comparison and export.
function solSummary(r){
 const responses=r.responses.flat()
 return {n:responses.length,passed:sum(r.passed.flat()),turns:mean(responses)}
}
function measure(title,values,max,labels,caption,changeText){
 return `<div class="measure"><div class="subhead"><b>${title}</b><strong>${changeText}</strong></div>${values.map((v,i)=>`<div class="measureBar">${bar(v,max,i?'blue':'')}<span>${labels[i]}</span></div>`).join('')}<p>${caption}</p></div>`
}
const passRate=s=>100*s.passed/s.n
const rateShift=(a,b)=>100*(b.passed/b.n-a.passed/a.n)
const avgDelta=(a,b)=>a===b?'持平':`${a>b?'少用':'多用'} ${Math.abs(a-b).toFixed(2)} 回合`
const mainSol=DATA.bio.map(solSummary)
$('bioDelta').innerHTML=`${delta(rateShift(...mainSol))}<small> pp</small>`
function showBio(view){
 const [a,b]=mainSol
 const rates=mainSol.map(passRate),pp=rateShift(a,b)
 const summary=tasks.map((task,i)=>[task,...DATA.bio.map(r=>mean(r.responses[i])),...DATA.bio.map(r=>sum(r.passed[i]))])
 const rounds=[0,1,2].map(i=>DATA.bio.map(d=>['responses','passed'].map(key=>sum(d[key].map(v=>v[i])))))
 const gains=summary.filter(([,x,y])=>x>y).length
 const allShorter=rounds.every(([x,y])=>x[0]>y[0])
 const trend=pp===0?'持平':`${pp>0?'提高':'降低'} ${Math.abs(pp).toFixed(2)} 个百分点`
 const intro=`${tasks.length} 道核心题各跑 3 轮`
 const passText=`无检索组通过 ${a.passed}/${a.n} 次，检索组通过 ${b.passed}/${b.n} 次`
 $('solHeadline').textContent=`通过率${trend}，平均${avgDelta(a.turns,b.turns)}`
 $('solLead').textContent=`${intro}，${passText}。`+(allShorter?'三轮的平均答题回合数均下降。':`其中 ${gains} 道题的平均答题回合数下降。`)
 $('bioMetrics').innerHTML=
 measure('通过率',rates,100,rates.map(v=>v.toFixed(2)+'%'),`通过次数 ${a.passed}/${a.n} → ${b.passed}/${b.n}`,delta(pp)+' pp')+
 measure('平均答题回合数',[a.turns,b.turns],150,[a,b].map(r=>r.turns.toFixed(2)),`每次尝试平均${avgDelta(a.turns,b.turns)}`,changeLabel(a.turns,b.turns))

 const changed=summary.filter(([,x,y,p,q])=>p!==q).sort((a,b)=>(b[4]-b[3])-(a[4]-a[3]))
 $('bioChanges').innerHTML=changed.length?`<div class="outcome-title"><b>通过次数的变化</b><small>其余 ${summary.length-changed.length} 题持平</small></div>`+changed.map(([name,x,y,p,q])=>`<div class="changePair" aria-label="${name} 无检索通过 ${p} 次，检索后通过 ${q} 次"><span>${name}</span><div>${[p,q].map((v,i)=>`<div>${[0,1,2].map(j=>`<i class="${j<v?(i?'new':'old'):''}"></i>`).join('')}</div>`).join('')}<b class="${p<q?'up':'down'}">${delta(q-p,0)}</b></div></div>`).join(''):''
 $('bioChanges').hidden=!changed.length
 $('byTaskTitle').textContent=view?'逐题比较通过率与平均回合数':'逐轮比较通过率与平均回合数'
 if(view===0){
  $('bioBody').innerHTML=`<div class="columns-panel">${['通过率','平均答题回合数'].map((label,j)=>{
   const limit=j?160:100
   const pairs=rounds.map(round=>round.map(r=>j?r[0]*3/a.n:r[1]*300/a.n))
   return `<div><h4>${label}</h4><div class="columns">${pairs.map((pair,n)=>`<div>${pair.map((v,i)=>`<i class="${i?'blue':''}" style="height:${v*100/limit}%"><b>${v.toFixed(1)+(j?'':'%')}</b></i>`).join('')}<span>第 ${n+1} 轮</span></div>`).join('')}</div></div>`
  }).join('')}</div>`
 }else{
  const rows=summary.slice().sort((a,b)=>a[2]-a[1]-b[2]+b[1])
  $('bioBody').innerHTML=`<div class="scale"><span>任务</span><span><i>0</i><i>110</i><i>220 回合</i></span><span>变化</span></div>`+rows.map(([name,x,y,p,q])=>cluster(name,x,y,220,`<small>通过率 ${Math.round(p/3*100)}% → ${Math.round(q/3*100)}%</small>`)).join('')
 }
}
tabs('bioView',['按轮次','按任务'],0,showBio)
$('bioRaw').innerHTML=table(['完整核心集','轮次','通过率','平均答题回合数'],DATA.bio.flatMap((r,i)=>[0,1,2].map(n=>[i?'启用检索':'无检索',n+1,(100*mean(r.passed.map(t=>t[n]))).toFixed(2)+'%',mean(r.responses.map(t=>t[n])).toFixed(2)])))

// Each entry names the dataset, model, round and evidence for its frames.
const traces=[
 {tab:'星系导航',title:'为什么输入 M31 后还在地球？',meta:'Celestia · B-07 · GPT-6.1-sol',note:'ScienceBoard-Verified · 检索组第 1 轮',link:source('https://en.wikibooks.org/wiki/Celestia/Getting_Started#Other_Galaxies','Celestia / Other Galaxies'),verdict:'三轮通过 0/3 → 3/3',result:'第一轮从 7 步未通过，变为 4 步通过。',
 frames:[
 ['sky0','从地球出发','目标是前往仙女座星系，并把模拟时间调到正常速度的 6.25 倍。'],
 ['sky1','时间已调好，目标没有切换','模型输入 M31 后，左上角仍显示 Earth。它随后询问怎样选中并前往仙女座星系。',[5,15,23,11]],
 ['sky1','查到精确的输入格式','返回的第一条教程把 M 和 31 分开写。选中后还要按 G，才能真正前往目标。',null,['Other Galaxies','↵ M 31 ↵ g','保留 M 与 31 之间的空格']],
 ['sky3','核对星系和时间倍率','模型重新输入并执行前往。画面左上角变成 Andromeda Galaxy / M 31，右上角为 6.25×。',[5,15,65,7]]
 ]},
 {tab:'删除变量',title:'删除按钮藏在编辑窗口里',meta:'KAlgebra · B-02 · HY4',note:'ScienceBoard-Verified · 第 1 轮两组对照',link:source('https://userbase.kde.org/KAlgebra/Console_Tab?oldid=269524','KDE Console Tab')+' · '+source('https://raw.githubusercontent.com/ShiinaHiiragi/kalgebra/a7bad22db1b31121ae89b0d175f389aee04efdd0/src/varedit.cpp','varedit.cpp'),verdict:'三轮通过 0/3 → 3/3',result:'原先三轮均用满 50 步。检索后分别用 4、5、5 步完成。',
 frames:[
 ['del4','无检索 · 命令没能删除变量','右键和 Delete 都没有奏效。第 4 步输入 del euler，软件把它当作表达式，变量仍在列表中。',[18,24,36,9]],
 ['var0','检索组 · 两条证据拼出入口','KDE 手册提示双击变量的值可以编辑。模型继续查找删除入口，在编辑框源码中发现了删除按钮。',null,['KDE Console Tab  +  varedit.cpp','Remove Variable','双击右侧变量的值，进入编辑窗口']],
 ['var2','找到了 Remove Variable','智能体双击 euler 的数值，编辑窗口左下方出现删除按钮。',[40,50,12,5]],
 ['var3','检查变量列表','点击后列表中的 euler 消失，另一个常量 e 保留。',[67,21,20,18]]
 ]},
 {tab:'环境光设置',title:'环境光对应哪一个预设？',meta:'ChimeraX · A-09 · GPT-6.1-sol',note:'ScienceBoard-Verified · 第 1 轮两组对照',link:source('https://raw.githubusercontent.com/RBVI/ChimeraX/7048c533bbbb5abe674c625e5ad248a87f8d21b8/docs/user/tools/graphics.html','ChimeraX / Toolbar Graphics'),verdict:'三轮通过 0/3 → 3/3',result:'检索组三轮都选中 soft，各用 3 步完成。',
 frames:[
 ['error1','无检索 · 直接输入 ambient','模型把任务用语当成预设名称。日志以红色报错，lighting ambient 没有生效。',[39,37,43,9]],
 ['light0','检索组 · 查工具栏的命令','第一条结果把带环境阴影的光照对应到 soft。另一个预设 flat 会去掉阴影。',null,['Graphics toolbar','lighting soft','ambient lighting and ambient shadows']],
 ['light1','选择带阴影的柔光','智能体按说明输入命令，再查询当前光照参数。'],
 ['light2','用日志复查参数','日志中显示环境光强度 1.5。智能体据此核对预设是否生效。',[39,36,43,24]]
 ]},
 {tab:'三维绘图',title:'把球面的语法迁移到斜柱面',meta:'KAlgebra · C-17 · HY4',note:'ScienceBoard-Verified · 检索组第 1 轮',link:'KAlgebra 22.12.3 · 3D surfaces and dimension errors',verdict:'三轮通过 2/3 → 3/3',result:'第一轮从 15 步未通过，变为 4 步通过。',
 frames:[
 ['surface0','确认要画的曲面','模型要在三维视图绘制斜柱面，需要确认软件接受的方程形式。'],
 ['surface2','查到的是球面示例','第三次检索返回一个球面方程。示例表明，可以直接输入含三个变量的隐式等式。',null,['3D surfaces and dimension errors','x*x + y*y + z*z = 4','参考实例给出的是球面']],
 ['surface3','沿用语法，更换方程','模型用同样的等式形式写出 (x+z)^2+y^2=1，三维视图显示出黄色的倾斜柱面。',[18,73,30,5]]
 ]},
 null, // The spatial study is rendered from bioStudies.
 {tab:'分区统计',title:'从波段计算到 15 个分区的统计表',meta:'QGIS · GPT-6.1-terra',note:'OSWorld-Science 开发集 · 第 1 轮 · 查询摘录与最终界面',link:source('https://py.geocompx.org/03-spatial-operations','Geocomputation with Python')+' · '+source('https://docs.qgis.org/3.44/en/docs/user_manual/processing_algs/qgis/rasteranalysis.html','QGIS 3.44 / Zonal statistics'),verdict:'15 个分区全部通过检查',result:'所有分区的像元数均正确，植被指数的均值误差均在 0.001 以内。',
 frames:[
 ['ndvi','查公式 · 第 2 次检索','智能体查询如何从近红外和红光波段计算植被指数。第二条结果给出公式，模型据此生成了植被指数图层。',null,['Geocomputation with Python','(nir − red) / (nir + red)','近红外和红光波段的归一化差值']],
 ['ndvi','查参数 · 第 5 次检索','要同时输出像元数和均值，智能体继续查阅 QGIS 的参数表，选择了计数与均值对应的两个选项。',null,['QGIS 3.44 / Zonal statistics','[0, 2]','0 对应像元数，2 对应均值']],
 ['ndvi','核对每个分区的统计结果','智能体把结果按分区导出。图中是任务结束时的 QGIS 属性表，两列统计量都通过了检查。']
 ]}
]
let trace,step=0,timer
function stop(){
 clearInterval(timer);timer=0
 $('playBtn').innerHTML=icon('play')
 $('playBtn').setAttribute('aria-label','播放关键帧')
}
function showFrame(k){
 step=k
 const [file,caption,,rect,evidence]=trace.frames[k]
 const media=file==='study'?studyReplay(k):file==='ndvi'&&evidence?'<div class="ndvi-source"></div>':photo(file.includes('.')?file:file+'.png',trace.meta+' · '+caption)
 const focus=rect?`<i class="spot" style="left:${rect[0]}%;top:${rect[1]}%;width:${rect[2]}%;height:${rect[3]}%"></i>`:''
 const quote=evidence?`<div class="evidence"><div><span>RECALL · ${evidence[0]}</span><b>${evidence[1]}</b><p>${evidence[2]}</p></div></div>`:''
 $('frame').classList.toggle('zone-result',file==='ndvi'&&!evidence)
 $('frame').innerHTML=media+focus+quote
 $('position').textContent=`${k+1} / ${trace.frames.length}`
 all('#steps button').forEach((b,i)=>b.setAttribute('aria-pressed',i===k))
 all('#scrub button').forEach((b,i)=>b.classList.toggle('filled',i<=k))
 $('frameNote').textContent=trace.note+(evidence?' · 检索记录摘编':rect?' · 蓝框为重点标注':'')
}
function play(){
 if(timer){stop();return}
 if(step===trace.frames.length-1)showFrame(0)
 $('playBtn').innerHTML=icon('pause')
 $('playBtn').setAttribute('aria-label','暂停')
 timer=setInterval(()=>{
  showFrame(step+1)
  if(step===trace.frames.length-1)stop()
 },4200)
}
$('playBtn').onclick=play

// Contrast independent first runs and report all three repetitions alongside them.
const pairs=[
 {id:'B-07',title:'看到了星系，还要飞到它附近',key:'↵ M 31 ↵ G',learn:'手册里的空格是名称的一部分，G 则是前往目标的快捷键。',
  images:['far6','sky3'], area:[null,[5,15,66,8]],
  steps:[['输入 M31 后改用对话框','改搜 Andromeda Galaxy，画面出现星系。第 7 回合结束，距离检查仍未通过。'],['按手册保留空格，再按 G','模型在第 2 回合追问导航方法，第 3 回合输入 M 31 并执行前往。最后核对时间倍率。']],
  takeaway:'两张终态截图都能看到星系。任务还要求观察者到达指定距离，只有检索组通过。'},
 {id:'B-02',title:'删除变量的按钮，藏在数值编辑窗口里',key:'Remove Variable',learn:'KDE 手册指出双击变量值可以编辑。继续查阅编辑器源码，才看到删除按钮位于这个窗口里。',
  images:['del4','var2'],area:[[18,24,33,9],[40,50.5,11.7,4.6]],
  steps:[['右键、Delete、输入删除命令','第 4 回合，软件把 del euler 当作表达式，右侧仍有 euler。模型继续试菜单和快捷键，直到超时。'],['双击变量值，点击删除按钮','第 1 回合追问删除入口。第 2 回合双击数值，打开图中窗口。第 3 回合点击删除，第 4 回合确认完成。']],
  takeaway:'同一条线索对应两种收益。HY4 从三轮超时变为三轮全过。6.1-sol 和 6.1-terra 原本都能做对，检索后三轮都只需 4 回合。'},
 {id:'A-09',title:'用户说的 ambient，对应的是 soft 预设',key:'lighting soft',learn:'工具栏说明将「环境光和环境阴影」对应到 soft。另一个只用环境光的预设 flat 会关闭阴影。',
  images:['error1','light2'],area:[[39,37,43,9],[39,36,43,23]],
  steps:[['把任务用语直接当作命令','lighting ambient 报错。模型翻找菜单，再尝试逐项配置光照参数，仍未通过。'],['查证预设名，一条命令完成设置','先查工具栏说明，执行 lighting soft，再查询参数。日志显示环境光强度为 1.5。']],
  takeaway:'检索补上了用户描述和软件命令之间的对应关系。三轮中，模型都选择了 soft 预设。'},
 {id:'C-17',title:'给的是球面示例，画出的是斜柱面',key:'x*x + y*y + z*z = 4',learn:'检索返回的例子只画了一个球面。关键线索是 KAlgebra 支持含 x、y、z 的隐式方程。',
  images:['half14','surface3'],area:[null,[18,73,29,5]],
  steps:[['把方程拆成两个显式函数','模型尝试分别输入根式的正负两支。第一轮结束时有图形显示，但未通过检查。'],['保留等式，直接画出曲面','模型查了两次语法，然后把球面的写法迁移到 (x+z)^2+y^2=1。第 4 回合结束。']],
  takeaway:'这次复用的是表达形式。无检索组三轮分别用了 15、3、25 回合。检索组三次都在 5 回合内完成。'},
]
function series(title,values){
 const totals=values.map(x=>sum(x.map(t=>t[0])))
 const max=models.includes(title)?50:Math.max(...values.flat().map(r=>r[1]))
 return `<div class="trials"><div><b>${title}</b><span>通过 ${totals[0]}/3 → ${totals[1]}/3</span></div>${[0,1,2].map(j=>`<div><small>第 ${j+1} 轮</small><div>${values.map((row,i)=>`<div>${bar(row[j][1],max,i?'blue':'')}<b>${row[j][1]}</b></div>`).join('')}</div></div>`).join('')}</div>`
}
// Render the two arms from the same task and numbered repetition.
const arms=['无检索','启用检索']
const scoreText=v=>v.toFixed(4)
function studyScore(slug,round,arm){
 const {groups,cutoffs}=DATA.caseScores[slug]
 const values=groups[arm][round-1]
 if(!cutoffs){
  return `<div class="study-score"><span>联合宏 F1 <strong>${scoreText(values[0])}</strong></span>
   <span>脑区 F1 <strong>${scoreText(values[2])}</strong></span></div>`
 }
 const n=cutoffs.filter((v,i)=>values[i+1]>=v).length
 const metric=1,low=.74,high=.84
 const pct=v=>100*(v-low)/(high-low)
 return `<div class="study-score main-score"><span>${bioScoreLabels[slug][metric]} <strong>${scoreText(values[metric+1])}</strong></span><b>${n} / 5 项达标</b>
 <div class="threshold" style="--mark:${pct(cutoffs[metric])}%;--val:${pct(values[metric+1])}%">
 <i></i><span>${low}</span><span>门槛 ${scoreText(cutoffs[metric])}</span><span>${high}</span></div></div>`
}
function studyBreakdown(slug,round,check){
 const {groups,cutoffs}=DATA.caseScores[slug]
 const rows=bioScoreLabels[slug].map((title,n)=>{
  const values=groups.map(g=>g[round-1][n+1])
  return [title,...(cutoffs?[scoreText(cutoffs[n])]:[]),...values.map(v=>cutoffs&&v<cutoffs[n]?`<span class="below">${scoreText(v)}<small>未达标</small></span>`:scoreText(v))]
 })
 return `<details class="study-detail"><summary>第 ${round} 轮 · 查看${cutoffs?'五项得分与校正效果':'分项得分'}</summary>${table(['评测指标',...(cutoffs?['门槛']:[]),...arms],rows)}${check?.round===round?batchValidation(check):""}</details>`
}
function batchValidation({mse}){
 const averages=[0,1].map(i=>mean(mse.map(row=>row[i])))
 const drop=100*(1-averages[1]/averages[0])
 const chart=mse.map(([before,after],i)=>`<div class="check-row"><b>划分 ${i+1}</b>
  ${[before,after].map(v=>`<span><i style="--size:${v/.007*100}%"></i>${v.toFixed(6)}</span>`).join('')}
  <strong>↓ ${(100*(1-after/before)).toFixed(1)}%</strong></div>`).join('')
 return `<div class="batch-validation"><div><b>检索组内部验证</b><p>两次划分的平均均方误差降低 <strong>${drop.toFixed(1)}%</strong></p></div>
  <div class="check-plot"><div class="check-row"><span>均方误差</span><span>校正前</span><span>批次校正后</span><span>降幅</span></div>${chart}</div></div>`
}
function studyReplay(k){
 const [label,term,explain]=trace.evidence[k]
 if(trace.study==='spatial'&&k===trace.frames.length-1){
  const rows=['细胞身份','脑区','细分脑区'].map((name,n)=>
   `<div class="replay-f1"><b>${name}</b><div>${DATA.spatial.map((values,i)=>`<div>${bar(values[n],1,i?'blue':'')}${scoreText(values[n])}</div>`).join('')}</div></div>`
  ).join('')
  return `<div class="bioframe"><div class="eyetag">${label}</div>${rows}<div class="legend compare"><span>无检索</span><span>启用检索</span></div></div>`
 }
 return `<div class="bioframe"><div class="eyetag">${label}</div><strong>${term}</strong><p>${explain}</p></div>`
}
function studyStep(study,isLookup,[turn,action]){
 const time=`<small>第 ${turn} 回合</small>`
 if(!isLookup)return `<li>${time}<p>${action}</p></li>`
 const [label,url]=study.ref
 return `<li class="lookup">${time}<details><summary>${action} <span>检索原文</span></summary>
  <div><b>6.1-sol 的问题</b><p>${study.query}</p><q lang="en">${study.passage}</q>${source(url,label)}</div></details></li>`
}
function showStudy(slug){
 const study=bioStudies[slug],{task,batchCheck}=DATA.caseScores[slug]
 const {round,ref:[label,url]}=study
 const runs=DATA.bio.map(g=>g.responses[task].map((v,k)=>[g.passed[task][k],v]))
 const paths=[study.base,study.rag].map((route,i)=>{
  const [ok,turns]=runs[i][round-1]
  return `<article class="path ${i?'withRag':''}"><div class="pathTop"><b>${arms[i]}</b><span>${turns} 回合 · ${ok?'通过':'未通过'}</span></div>
   ${studyScore(slug,round,i)}
   <ol class="timeline">${route.map((row,k)=>studyStep(study,i===1&&k===0,row)).join('')}</ol></article>`
 }).join('')
 $('contrast').hidden=false
 $('contrast').innerHTML=`<div class="study-head"><span>HyBioBench · GPT-6.1-sol max<i> · </i><b>${tasks[task]}</b></span><b>第 ${round} 轮</b></div>
  <div id="studyContent">
   <div class="study-intro"><h3>${study.title}</h3></div>
   <div class="knowledge-flow">
    <div><span>${icon('book')}检索依据 · ${source(url,label)}</span><p>${study.knowledge}</p></div>
    <svg class="flow-arrow" viewBox="0 0 40 28" aria-hidden="true"><path d="M2 14h35m-10-10 10 10-10 10"/></svg>
    <div><span>${icon('chart')}6.1-sol 如何应用</span><p>${study.action}</p></div>
   </div>
   <div class="paths">${paths}</div>
   ${studyBreakdown(slug,round,batchCheck)}
   <div class="caseCharts"><div class="caseMeaning"><b>三轮对照</b><p>${study.takeaway}</p><div class="legend compare"><span>无检索</span><span>启用检索</span></div></div>${series('答题回合数',runs)}</div>
  </div>`
 $('replayDetails').open=false
 showPlayer({
  tab:study.tab+' · 第 '+round+' 轮',meta:'HyBioBench · GPT-6.1-sol max · 启用检索',link:source(url,label),
  study:slug,title:study.title,verdict:`第 ${round} 轮 · ${runs.map((r,i)=>arms[i]+(r[round-1][0]?'通过':'未通过')).join(' → ')}`,
  result:study.finding,note:'按有效回复与检索日志重绘 · 第 '+round+' 轮',evidence:study.frames,
  frames:study.frames.map(([name,,,desc])=>['study',name,desc])
 })
}
function showContrast(i){
 const c=pairs[i]
 $('replayDetails').open=!c
 $('contrast').hidden=!c
 if(!c)return
 const runs=DATA.cases[c.id]
 const stage=c.steps.map(([heading,text],j)=>{
  const [ok,n]=runs[j][0],rect=c.area?.[j]
  const focus=rect?`<i class="spot" style="left:${rect[0]}%;top:${rect[1]}%;width:${rect[2]}%;height:${rect[3]}%"></i>`:''
  const img=`<div class="case-photo">${photo(c.images[j]+'.png',trace.meta+' · '+heading)}${focus}</div>`
  return `<article class="path ${j?'withRag':''}"><div class="pathTop"><b>${j?'启用检索':'无检索'}</b><span>${n} 回合 · ${ok?'通过':'未通过'}</span></div>${img}<h4>${heading}</h4><p>${text}</p></article>`
 }).join('')
 const multi=i===1
 const charts=multi?series(models[0],runs)+series(models[1],DATA.cases['6.1-sol-B02'])+series(models[2],DATA.cases['6.1-terra-B02']):series('三轮回合数',runs)
 $('contrast').innerHTML=`<div class="subhead caseIntro"><h3>${c.title}</h3><span class="caption">${trace.meta} · 第 1 轮</span></div><div class="paths">${stage}</div>
 <div class="evidenceLine"><div><small>RECALL · 关键证据</small><code>${c.key}</code></div><div><p>${c.learn}</p>${trace.link}</div></div>
 <div class="caseCharts ${multi?'multi':''}"><div class="caseMeaning"><b>三轮对照 · 回合数</b><p>${c.takeaway}</p><div class="legend compare"><span>无检索</span><span>启用检索</span></div></div>${charts}</div>`
}
function showPlayer(entry){
 stop()
 trace=entry
 $('playCase').textContent=' · '+trace.tab
 $('traceMeta').textContent=trace.meta
 $('traceTitle').textContent=trace.title
 $('traceSrc').innerHTML=trace.link
 $('verdict').innerHTML=`<b>${trace.verdict}</b><p>${trace.result}</p>`
 $('steps').innerHTML=trace.frames.map(([,name,desc])=>`<button><b>${name}</b><span>${desc}</span></button>`).join('')
 $('scrub').innerHTML=trace.frames.map(([,title])=>`<button aria-label="${title}"></button>`).join('')
 for(const id of ['steps','scrub'])Array.from($(id).children).forEach((b,n)=>b.onclick=()=>{stop();showFrame(n)})
 showFrame(0)
}
const order=[1,2,0,3,5,...Object.keys(bioStudies)]
const routes=new Map(Object.entries(bioStudies).map(([key,c])=>['#'+c.hash,key]))
routes.set('#celestia',0)
const switchStory=id=>$('traceTabs').children[order.indexOf(id)].click()
const openStudy=()=>{
 const id=routes.get(location.hash)
 if(id!==undefined&&$('traceTabs').children[order.indexOf(id)].getAttribute('aria-pressed')!=='true')switchStory(id)
}
tabs('traceTabs',order.map(id=>(bioStudies[id]||traces[id]).tab),0,key=>{
 const id=order[key]
 if(bioStudies[id])showStudy(id)
 else{
  showPlayer(traces[id])
  showContrast(id)
 }
})
for(const [hash,id] of routes)all('a[href="'+hash+'"]').forEach(a=>a.onclick=()=>switchStory(id))
$('traceTabs').addEventListener('click',event=>{
 if(!event.isTrusted||!event.target.closest('button'))return
 const id=order[Array.from($('traceTabs').children).indexOf(event.target.closest('button'))]
 const hash=Array.from(routes).find(([,target])=>target===id)?.[0]||'#traces'
 if(hash!==location.hash)history.replaceState(null,'',hash)
})
addEventListener('hashchange',openStudy)
openStudy()
$('replayDetails').ontoggle=()=>{if(!$('replayDetails').open)stop()}
document.querySelector('a[href="#traces"].primary').onclick=()=>switchStory(1)
document.querySelector('[data-bench="bio"]').onclick=()=>$('bioView').firstElementChild.click()
document.querySelector('[data-bench="sb"]').onclick=()=>{boardView=0;$('models').firstElementChild.click()}
all('[data-story]').forEach(a=>a.onclick=()=>switchStory(Number(a.dataset.story)))


document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
document.addEventListener('click',e=>{if(e.target.closest('button.photo, .note-open'))stop()})
// Export one tidy aggregate file without server paths or raw prompts.
$('export').onclick=()=>{
 const rows=[['dataset','configuration','group','metric','value','unit']]
 DATA.library.forEach(([name,n,c])=>rows.push(['Demo Library','2026-12-10',name,'documents',n,'count'],['Demo Library','2026-12-10',name,'cards',c,'count']))
 Object.entries(DATA.coverage).forEach(([group,rr])=>rr.forEach(([n,c],i)=>rows.push(['OSWorld-Science','round '+i,group,'documents',n,'count'],['OSWorld-Science','round '+i,group,'coverage',c,'%'])))
 Object.entries(DATA.metrics).forEach(([group,rr])=>rr.forEach(([r,p,n,ranks],i)=>[r,p,n,ranks[0],sum(ranks)].forEach((v,j)=>rows.push(['OSWorld-Science',methods[i],group,['Recall@5','Precision@5','NDCG@5','first direct','hits'][j],v,['%','%','score','count','count'][j]]))))

 for(const [group,appsData] of Object.entries(DATA.science)){
  const appGroup=group.replace('+rag',''),i=groups.indexOf(appGroup)
  const config=models[i]+(group.endsWith('+rag')?' + RAG':'')
  for(const [app,r] of Object.entries(appsData)){
   const n=sum(r.passes)
   const metrics=[['pass_rate',r.passRate.toFixed(4),'%'],['attempts',r.tasks*3,'count'],['passed',n,'count'],['mean steps',r.avgSteps.toFixed(4),'steps']]
   r.passes.forEach((v,k)=>metrics.push(['passed r'+(k+1),v,'count']))
   for(const [key,val,unit] of metrics)rows.push(['ScienceBoard-Verified',config,app,key,val,unit])
  }
 }
 groups.forEach((model,i)=>Object.entries(DATA.turns[model]).forEach(([app,v])=>Object.entries(v).forEach(([name,arms])=>arms.forEach((values,j)=>{
  values.forEach((n,k)=>rows.push(['ScienceBoard-Verified',models[i]+(j?' + RAG':''),app,name+' '+['attempts','turns','passes','RECALL turns'][k],n,'count']))
 }))))
 DATA.matched.forEach((v,i)=>v.forEach((n,j)=>rows.push(['ScienceBoard-Verified','matched',['improved','unchanged','regressed'][i],['task-model pairs','delta passes','base turns','RAG turns'][j],n,'count'])))
 DATA.bio.forEach((r,i)=>{
  const sol=i?'GPT-6.1-sol max + Bio-RAG Light':'GPT-6.1-sol max'
  tasks.forEach((name,j)=>{
   for(const key of Object.keys(r)){
    const unit=key==='passed'?'pass 0/1':'turns'
    r[key][j].forEach((n,k)=>rows.push(['HyBioBench',sol,name,key+' r'+(k+1),n,unit]))
   }
  })
  const stats=mainSol[i]
  for(const [key,val,unit] of [['passed',stats.passed,'out of '+stats.n],['turns_mean',stats.turns.toFixed(4),'turns'],['pass_rate',passRate(stats).toFixed(4),'%']]){
   rows.push(['HyBioBench',sol,'Core '+tasks.length,key,val,unit])
  }
  for(const [slug,{task,groups,cutoffs,batchCheck}] of Object.entries(DATA.caseScores)){
   const metrics=['总分',...bioScoreLabels[slug]]
   groups[i].forEach((trial,k)=>trial.forEach((v,j)=>rows.push(['HyBioBench',sol,tasks[task],metrics[j]+' r'+(k+1),v,'score'])))
   if(!i&&cutoffs)cutoffs.forEach((v,j)=>rows.push(['HyBioBench','threshold',tasks[task],metrics[j+1],v,'lower bound']))
   if(i&&batchCheck)batchCheck.mse.forEach((pair,k)=>pair.forEach((v,j)=>{
    rows.push(['HyBioBench',sol,tasks[task],'internal r'+batchCheck.round+' split '+(k+1)+(j?' logit_gc':' uncorrected'),v,'MSE'])
   }))
  }
  DATA.spatial[i].forEach((v,j)=>rows.push(['HyBioBench',sol,'空间细胞类型标注',['supertype','structure','substructure','joint'][j],v,'F1 mean']))
 })
 const href=URL.createObjectURL(new Blob(['\ufeff'+rows.map(r=>r.join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}))
 const a=document.createElement('a');a.href=href;a.download='DemoCUA-2026-12.csv';a.click();setTimeout(()=>URL.revokeObjectURL(href),1500)
}

