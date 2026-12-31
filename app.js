'use strict'
const mediaRoot=new URL('media/',document.currentScript.src)
const $=id=>document.getElementById(id)
const all=s=>[...document.querySelectorAll(s)]
const fmt=n=>n.toLocaleString('en-US')
const sum=a=>a.reduce((x,y)=>x+y,0)
const sign=n=>n>0?'+':''
const icon=k=>`<svg aria-hidden="true"><use href="#${k}"/></svg>`
const escapeText=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const siteImage=(file,alt)=>`<img src="${new URL(file,mediaRoot).href}" alt="${escapeText(alt)}">`
const photo=(file,alt)=>`<button class="photo" aria-label="放大查看，${escapeText(alt)}">${siteImage(file,alt)}<span>${icon('expand')}</span></button>`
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
const zoomArea=$('zoomArea'),zoomPhoto=zoomArea.querySelector('img'),zoomToggle=$('zoomToggle')
function resizePhoto(full,x=.5,y=.5){
 zoomArea.classList.toggle('full-size',full)
 zoomToggle.textContent=full?'适应屏幕':'原始尺寸'
 zoomToggle.setAttribute('aria-pressed',String(full))
 if(full){
  zoomArea.scrollLeft=x*zoomPhoto.clientWidth-zoomArea.clientWidth/2
  zoomArea.scrollTop=y*zoomPhoto.clientHeight-zoomArea.clientHeight/2
 }
}
zoomToggle.onclick=()=>resizePhoto(!zoomArea.classList.contains('full-size'))
zoomPhoto.onclick=e=>{
 const rect=zoomPhoto.getBoundingClientRect()
 resizePhoto(!zoomArea.classList.contains('full-size'),(e.clientX-rect.left)/rect.width,(e.clientY-rect.top)/rect.height)
}
function toggle(v){nav.classList.toggle('open',v);menu.setAttribute('aria-expanded',v);menu.innerHTML=icon(v?'close':'menu')}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
document.addEventListener('click',e=>{
 if(!e.composedPath().includes(menu)&&nav.classList.contains('open'))toggle(false)
 const img=e.target.closest('.photo')?.querySelector('img')
 if(img){
  const box=$('lightbox'),target=box.querySelector('img')
  target.src=img.src;target.alt=img.alt;box.querySelector('p').textContent=img.alt
  resizePhoto(false)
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
all('.note-open').forEach(b=>b.onclick=()=>{
 const notes=$('notes'), panel=$(b.dataset.note || 'notesMain')
 for(const item of notes.querySelectorAll(':scope > section')) item.hidden=item!==panel
 notes.setAttribute('aria-labelledby',panel.querySelector('h2').id)
 notes.showModal()
 notes.scrollTop=0
})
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
 const edge=benchBar.getBoundingClientRect().bottom+3
 const currentBench=benchLinks.filter(a=>$(a.hash.slice(1)).getBoundingClientRect().top<=edge).at(-1)?.hash||'#scienceboard'
 for(const a of benchLinks){
  if(a.hash===currentBench)a.setAttribute('aria-current','location')
  else a.removeAttribute('aria-current')
 }
 scrollbar.style.width=100*scrollY/(document.documentElement.scrollHeight-innerHeight)+'%'
}
addEventListener('scroll',locationUpdate,{passive:true})
addEventListener('load',locationUpdate)
addEventListener('resize',locationUpdate)

// Each step lights up the request, the response or the action it describes.
const architectureSteps=[
 {label:'建库',nodes:['forge','library'],edges:['publish'],
  detail:'Demo Forge 将 <strong>KAlgebra 手册与源码</strong>整理成知识卡片，存入 Demo Library。每张卡片都能追溯到对应的手册章节或源文件。'},
 {label:'提问',nodes:['harness','agent','viewer','library'],edges:['query','search'],
  detail:'手册说明了如何<strong>双击变量值进入编辑窗口</strong>，却没提到删除按钮。HY4 继续向 Demo Viewer 查询如何删除变量。'},
 {label:'查阅',nodes:['library','viewer','harness','agent'],edges:['matches','evidence'],
  detail:'Demo Viewer 返回的第 2 条结果指向 <strong>varedit.cpp</strong>。源码显示，<strong>Remove Variable</strong> 按钮就在手册提到的编辑窗口里。'},
 {label:'操作',nodes:['harness','agent','desktop'],edges:['act'],
  detail:'HY4 先在变量列表中<strong>双击 euler 的数值</strong>，再点击编辑窗口左下角的 <strong>Remove Variable</strong> 按钮。'},
 {label:'验证',nodes:['harness','desktop','agent'],edges:['feedback'],
  detail:'HY4 重新查看变量列表，确认目标变量 <strong>euler</strong> 已删除。首轮运行中，HY4 用 4 个回合完成了任务。'}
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
 all('#systemMap [data-edge]').forEach(wire=>wire.classList.toggle('is-lit',step.edges.includes(wire.dataset.edge)))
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
 $('coverageHeading').textContent=k?'累计收录资料数':'核心资料覆盖率'
 const multiple=rows=>(rows.at(-1)[0]/rows[0][0]).toFixed(1)
 $('coverageNote').textContent=k
  ?`三轮扩充后，生物医学和地球科学的资料量分别达到首轮的 ${multiple(DATA.coverage.biomed)} 倍和 ${multiple(DATA.coverage.geoscience)} 倍。`
  :'对每套核心资料，先计算已收录章节的比例，再对所有资料取平均。'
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
// Both libraries share the same reader. Each library keeps its own selection.
const {counts:catalogTotals,collections,cases:libraryCases,labels:stageLabels}=DATA.catalog
const [softwareLibrary,biomedLibrary]=collections
const libraryDate=c=>c.release
// Card topics and the original example questions serve different purposes.
const cardTitles={
 "celestia": "星系定位与导航快捷键",
 "chimerax": "环境光预设与阴影效果",
 "grass-gis": "矢量图层属性表的文本字段",
 "kalgebra": "二阶矩阵的行列式计算",
 "lean": "连续映射下的连通性",
 "texstudio": "跨列表头的居中排版",
 "clinical-medical-genetics": "肿瘤检测与遗传风险检测的区别",
 "drug-discovery-admet": "半衰期与药物剩余量",
 "microbiology-amr": "抗微生物药物耐药性的定义",
 "protein-structure-interactions": "PDBx/mmCIF 中的原子坐标字段",
 "single-cell-spatial-omics": "组织切片上的条形码坐标",
 "variant-interpretation-genetics": "结构变异的分类"
}
const libraryStates=[{current:'celestia',stage:0},{current:'single-cell-spatial-omics',stage:0}]
const maxCards=Math.max(...libraryCases.map(c=>c.searchable_cards))
const uniqueCount=fmt(catalogTotals.distinct_card_ids)
$('uniqueCards').textContent=$('libraryUnique').textContent=uniqueCount
$('uniqueCards').parentElement.title=`ScienceBoard 有 ${fmt(softwareLibrary.distinct_card_ids)} 张，HyBioBench 有 ${fmt(biomedLibrary.distinct_card_ids)} 张。相同编号只计一次。`
$('libraryNote').textContent=`ScienceBoard 资料库（${libraryDate(softwareLibrary)}）收录 ${fmt(softwareLibrary.distinct_card_ids)} 张知识卡片，HyBioBench 资料库（${libraryDate(biomedLibrary)}）收录 ${fmt(biomedLibrary.distinct_card_ids)} 张。资料数按子库累计，卡片按编号去重后共 ${uniqueCount} 张，不含开发集。`

// Keep excerpts literal. Visual highlighting never changes the copied text.
const inlineTerms=s=>escapeText(s).replace(/\x60([^\x60]+)\x60/g,'<code>$1</code>')
function annotated(text,mark){
 const at=mark?text.indexOf(mark):-1
 if(at<0)return escapeText(text)
 return escapeText(text.slice(0,at))+'<mark>'+escapeText(mark)+'</mark>'+escapeText(text.slice(at+mark.length))
}
function readingBlock(block,figures=[]){
 const {type,rows,mark}=block
 switch(type){
  case 'code':
   return `<div class="reading-code"><div><strong>${escapeText(block.label)}</strong>
    <button type="button" data-copy aria-label="复制${escapeText(block.label)}">${icon('copy')}<span aria-live="polite">复制</span></button></div>
    <pre><code>${annotated(block.text,mark)}</code></pre></div>`
  case 'source_fields':
  case 'fields':{
   const style=type==='source_fields'?'original':block.style
   const fields=rows.map(([label,value],i)=>{
    const key=style==='keys'?`<kbd>${escapeText(label)}</kbd>`:escapeText(label)
    const img=figures[i]
    return `<div><dt>${img?siteImage(img.file,img.alt_zh):''}${key}</dt><dd>${annotated(value,mark)}</dd></div>`
   })
   return `<dl class="reading-fields fields-${style}${figures.length?' with-symbols':''}">${fields.join('')}</dl>`
  }
  case 'matrix':
   return `<div class="reading-equation" aria-label="二阶行列式"><span class="reading-matrix">${rows.flat().map(n=>`<span>${escapeText(n)}</span>`).join('')}</span><span>= ${escapeText(block.expression)}</span></div>`
  case 'tabular':
   return `<div class="reading-sample"><table lang="en" aria-label="Name 跨列居中的排版效果"><thead><tr>${block.headers.map((v,i)=>`<th${i===1?' colspan="2"':''}>${escapeText(v)}</th>`).join('')}</tr></thead><tbody><tr>${block.values.map(v=>`<td>${escapeText(v)}</td>`).join('')}</tr></tbody></table></div>`
  case 'amounts':
   return `<div class="reading-amounts">${rows.map(([when,amount])=>`<div><span>${escapeText(when)}</span><i aria-hidden="true"><i style="width:${100*amount/rows[0][1]}%"></i></i><b>${amount} mg</b></div>`).join('')}</div>`
  case 'quote':
   return `<blockquote lang="en">${annotated(block.text,mark)}</blockquote>`
  default: throw new Error('Unsupported card block '+type)
 }
}
function knowledgeCard({card,source:ref}){
 const blocks=card.blocks.map(b=>readingBlock(b,b.type==='fields'?ref.figures:undefined))
 return `<p class="reading-lead">${inlineTerms(card.lead_zh)}</p><div class="reading-stack">${blocks.join('')}</div>`
}
function originalSource(ref){
 const blocks=ref.blocks.map((block,i)=>{
  const fig=ref.figures?.[i],body=readingBlock(block)
  return fig?`<div class="illustrated-source">${siteImage(fig.file,fig.alt_zh)}${body}</div>`:body
 })
 const url=ref.display_url||ref.related_code_url
 const label=ref.kind==='runtime_example'?'相关源码':ref.kind==='source_code'?'查看源码':'查看原文'
 const position=ref.section+(ref.section.includes(ref.location_zh)?'':' · '+ref.location_zh)
 const link=url?.startsWith('https://')?source(escapeText(url),label+' ↗'):''
 return `<div class="reading-stack" lang="en">${blocks.join('')}</div>
  <p class="interpretation"><b>解读</b>${escapeText(ref.interpretation_zh)}</p>
  <div id="viewSource">${icon('document')}<div><strong>${escapeText(ref.work)}</strong><span>${escapeText(position)}</span></div>${link}</div>`
}
const copyTimers=new WeakMap()
$('reading').addEventListener('click',async e=>{
 const btn=e.target.closest('[data-copy]')
 if(!btn)return
 const code=btn.closest('.reading-code').querySelector('code')
 let ok=false
 try{
  await navigator.clipboard.writeText(code.textContent)
  ok=true
 }catch{
  if(!code.isConnected)return
  const selection=window.getSelection(),range=document.createRange()
  range.selectNodeContents(code)
  selection.removeAllRanges()
  selection.addRange(range)
  try{ok=document.execCommand('copy')}catch{}
  if(ok)selection.removeAllRanges()
 }
 if(!btn.isConnected)return
 const status=btn.querySelector('span')
 clearTimeout(copyTimers.get(btn))
 btn.querySelector('use').setAttribute('href',ok?'#done':'#copy')
 status.textContent=ok?'已复制':'已选中，请复制'
 copyTimers.set(btn,setTimeout(()=>{
  status.textContent='复制'
  btn.querySelector('use').setAttribute('href','#copy')
 },2000))
})

// Each set of three Demo Viewer screenshots records one example search.
const viewerDetails=$('viewerDetails')
let viewerEntry
$('cardCitation').onclick=()=>{
 const tab=$('viewTabs').children[1]
 tab.click()
 tab.focus({preventScroll:true})
 const reader=$('caseReader')
 if(reader.getBoundingClientRect().top<parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header')))
  reader.scrollIntoView({block:'start',behavior:'instant'})
}
function resetViewer(entry){
 viewerEntry=entry
 viewerDetails.open=false
 $('viewImage').replaceChildren()
 $('viewerTabs').replaceChildren()
 $('viewerCaption').textContent=''
 $('viewerNote').textContent=''
}
viewerDetails.addEventListener('toggle',()=>{
 if(!viewerDetails.open||!viewerEntry||$('viewImage').firstChild)return
 const {viewer,label_zh,question_zh}=viewerEntry
 const {steps,search,sameCard}=viewer
 const note=$('viewerNote')
 note.classList.toggle('other-excerpt',!sameCard)
 note.textContent=(sameCard?'':'截图展示了同一文档的另一张卡片。本例的引文见「原文与出处」。')+
  (question_zh===viewer.question_zh?'':'截图中的提问为「'+viewer.question_zh+'」')
 note.hidden=!note.textContent
 tabs('viewerTabs',steps.map(item=>escapeText(item.label_zh)),0,k=>{
  const step=steps[k]
  $('viewerCaption').textContent=step.caption_zh
  $('viewImage').innerHTML=photo(step.file,`Demo Viewer · ${label_zh} · ${step.label_zh} · ${search.query}`)
 })
})
function renderLibrary(group){
 const lib=collections[group],state=libraryStates[group]
 const rows=libraryCases.filter(c=>c.collection===lib.name)
 const countBlock=(n,label)=>`<span><strong>${fmt(n)}</strong>${label}</span>`
 $('libraryKind').textContent=group?'研究方向':'软件'
 $('collectionStats').innerHTML=countBlock(rows.length,group?'个生物医学方向':'款科学软件')+
  countBlock(lib.documents,'份资料')+countBlock(lib.distinct_card_ids,'张可检索卡片')
 $('scope').textContent=group?'各方向可以共享同一张卡片。表中按方向统计，合计时相同编号只计一次。':'每款软件独立建库，保留对应版本的操作说明、参数定义和原文出处。'
 const labels=rows.map(c=>`<span>${escapeText(c.label_zh)}</span><span>${fmt(c.documents)}</span><span><i aria-hidden="true" style="--w:${100*c.searchable_cards/maxCards}%"></i>${fmt(c.searchable_cards)}</span>`)
 tabs('libraries',labels,rows.findIndex(r=>r.id===state.current),i=>{
  const entry=rows[i]
  if(state.current!==entry.id)state.stage=0
  state.current=entry.id
  $('viewName').innerHTML=icon('book')+escapeText(entry.label_zh)
  $('cardTitle').textContent=cardTitles[entry.id] || entry.label_zh
  $('viewQuestion').textContent=entry.question_zh
  $('relatedTrace').hidden=entry.id!=='celestia'
  $('cardCitation').querySelector('span').textContent=entry.source.label_zh
  $('cardCitation').querySelector('b').textContent=entry.source.kind==='runtime_example'?'查看实测 →':'核对原文 →'
  resetViewer(entry)
  tabs('viewTabs',stageLabels,state.stage,k=>{
   state.stage=k
   $('cardCitation').hidden=k!==0
   $('reading').setAttribute('aria-label',entry.label_zh+' · '+stageLabels[k])
   $('reading').innerHTML=k===0?knowledgeCard(entry):originalSource(entry.source)
  })
 })
}
tabs('libraryTabs',collections.map(lib=>`<b>${escapeText(lib.name)}</b>`),0,renderLibrary)
$('libraries').addEventListener('click',event=>{
 if(!event.target.closest('button')||!matchMedia('(max-width:960px)').matches)return
 const reader=$('caseReader'),rect=reader.getBoundingClientRect()
 if(rect.bottom>innerHeight||rect.top<0)reader.scrollIntoView({block:'nearest',behavior:'instant'})
})


const methods=['关键词检索','关键词 ＋ 常见问法','混合检索 ＋ Qwen 精排','上下文混合检索 ＋ 多模型精排']
const methodLabels=['关键词检索','扩展问法','Qwen 精排','多模型精排']
const domainLabels=['全部','生物医学','地球科学']
const domainNames=['两个领域','生物医学','地球科学']
const domainKeys=['ALL','biomed','geoscience']
const hasDomain=(id,domain)=>!domain||id.startsWith(domain===1?'q':'g')
let methodIndex=3
function comparisonChart(title,base,selected,total,method,unit){
 const percent=n=>Number((100*n/total).toFixed(1))+'%'
 const line=(n,i)=>`<div class="comparison-row"><span>${methodLabels[i]}</span><i><i style="--size:${n*100/total}%"></i></i><b>${percent(n)}</b></div>`
 const change=Number((100*(selected-base)/total).toFixed(1))
 const caption=method?`${base} / ${total} → ${selected} / ${total} ${unit}`:`${base} / ${total} ${unit}`
 return `<div class="retrieval-plot"><div class="subhead"><h3>${title}</h3><strong>${method?sign(change)+change+' pp':'基准'}</strong></div>${line(base,0)}${method?line(selected,method):''}<p>${caption}</p></div>`
}
function updateMetricTable(domain,m){
 const rows=DATA.metrics[domainKeys[domain]],total=domain?300:600
 const cells=['方法','Recall@5','Precision@5','NDCG@5']
 $('metrics').innerHTML=`<div class="metric cap">${cells.map(label=>'<span>'+label+'</span>').join('')}</div>`+rows.map((r,i)=>`<div class="metric${m===i?' current':''}"><b>${methods[i]}</b>${r.slice(0,3).map((v,j)=>`<div><span class="micro">${cells[j+1]}</span><i style="--w:${j===2?v*100:v}%"></i>${j===2?v.toFixed(4):v.toFixed(2)+'%'}</div>`).join('')}</div>`).join('')
 const gain=sum(rows[m][3])-sum(rows[0][3])
 const note=m?`${methods[m]}比关键词检索净增 ${gain} 次命中`:`关键词检索共命中 ${sum(rows[0][3])} 次`
 $('metricNote').textContent=`${domainNames[domain]}共 ${total} 次查询，${note}。三项指标依次衡量答案召回率、有用片段占比和排序质量。`
}
function paired(domain){
 tabs('pairTabs',methodLabels,methodIndex,m=>{
  methodIndex=m
  updateMetricTable(domain,m)
  const names={q:'生物医学',g:'地球科学'}
  const ids=Object.keys(DATA.paired).filter(id=>hasDomain(id,domain))
  const hits=(id,method)=>DATA.paired[id][method].replace(/0/g,'').length
  const counts=[0,1,2,3].map(n=>ids.filter(id=>hits(id,m)===n).length)
  const baseline=ids.filter(id=>hits(id,0)===3).length
  const ratio=n=>Number((n*100/ids.length).toFixed(1))+'%'
  const ranks=DATA.metrics[domainKeys[domain]]
  $('retrievalSummary').innerHTML=comparisonChart('首条结果即可作答',ranks[0][3][0],ranks[m][3][0],ids.length*3,m,'次')+
    comparisonChart('三种问法均命中',baseline,counts[3],ids.length,m,'题')
  const strategy=m===2?'混合检索与 Qwen 精排':methodLabels[m]
  const comparison=m?`，${methodLabels[m]}有 ${counts[3]} 道（${ratio(counts[3])}）`:''
  const summary=`${domainNames[domain]}共 ${ids.length} 道题。三种问法都能找到答案的题目，关键词检索有 ${baseline} 道（${ratio(baseline)}）${comparison}。`
  $('pairStats').innerHTML=`<div><strong>${counts[3]}</strong> / ${ids.length} 题</div><b>${methodLabels[m]} · 三种问法均命中</b><p>${summary}</p>`

  $('pairLegend').innerHTML=[3,2,1,0].map(n=>`<span class="hit${n}">命中 ${n} 次 · ${counts[n]} 题</span>`).join('')
  // Compare exactly the same questions and phrasings in the current domain.
  const partial=ids.filter(id=>[1,2].includes(hits(id,0)))
  const full=partial.filter(id=>hits(id,m)===3).length
  const queryRanks=ids.flatMap(id=>[...DATA.paired[id][0]].map((rank,i)=>
   [Number(rank),Number(DATA.paired[id][m][i])]))
  const missed=queryRanks.filter(([rank])=>!rank)
  const recovered=missed.filter(([,rank])=>rank>0)
  const later=queryRanks.filter(([rank])=>rank>1)
  const first=rows=>rows.filter(([,rank])=>rank===1).length
  $('retrieval-analysis').textContent=["关键词检索的命中率与排名", "扩展问法的检索增益", "混合检索与 Qwen 精排的检索增益", "多模型精排的检索增益"][m]
  const report=m===0?[
   ['直接定位原文。',`在 ${queryRanks.length} 次查询中，关键词检索有 ${queryRanks.length-missed.length} 次在前五条找到直接答案，其中 ${first(queryRanks)} 次排在首位。`],
   ['补充常见问法能扩大覆盖。',`在卡片中加入常见问法后，相同的 ${queryRanks.length} 次查询净增 ${sum(ranks[1][3])-sum(ranks[0][3])} 次命中。`]
  ]:[
   ['找到关键词遗漏的答案。',`在关键词检索未命中的 ${missed.length} 次查询中，采用${strategy}后，有 ${recovered.length} 次在前 5 条结果中找到了直接答案，其中 ${first(recovered)} 次的直接答案排在第 1 位。`],
   ['不同问法下的检索更稳定。',`关键词检索有 ${partial.length} 道题仅命中一到两种问法。采用该方法后，其中 ${full} 道题的三种问法均命中。`],
   ['关键原文排得更靠前。',`在关键词检索首次命中排在第 2 至 5 位的 ${later.length} 次查询中，有 ${first(later)} 次的直接答案升至首位。`]
  ]
  $('retrievalNotes').innerHTML=report.map(([claim,detail])=>`<li><b>${claim}</b>${detail}</li>`).join('')

  $('grids').innerHTML=Object.entries(names).map(([key,label])=>{
   const group=ids.filter(s=>s[0]===key)
   if(!group.length)return ''
   const cells=group.map((id,j)=>`<button class="hit${hits(id,m)}" data-key="${id}" data-question="${label} · 第 ${j+1} 题" aria-label="${label}第 ${j+1} 题，命中 ${hits(id,m)} 次" tabindex="${j?-1:0}"></button>`).join('')
   return `<div><b>${label}</b><div class="matrix">${cells}</div></div>`
  }).join('')
  $('pairHint').textContent='选择圆点，查看每种问法下首条直接答案的位置。'
  const show=b=>{
   const key=b.dataset.key
   all('.matrix .selected').forEach(v=>v.classList.remove('selected'))
   b.classList.add('selected')
   const rank=DATA.paired[key][m].split('').map(v=>v==='0'?'未命中':'第 '+v+' 条')
   $('pairHint').textContent=b.dataset.question+' · 三种问法的首条命中位置依次为 '+rank.join('、')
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

// Keep original question IDs and rankings when the visible list changes.
$('example').onchange=()=>{
 const [,first,answer,variants]=DATA.questions[Number($('example').value)]
 tabs('variants',variants.map(q=>q[0]),first,i=>{
  $('ranking').innerHTML=variants[i][1].map((n,k)=>`<div><span>${methods[k]}</span><div class="ranks">${[1,2,3,4,5].map(j=>`<i class="${j===n?'hit':''}">${j}</i>`).join('')}</div><b>${n?'第 '+n+' 条':'未命中'}</b></div>`).join('')
  $('answer').textContent='参考答案 · '+answer
 })
}
function showExamples(domain){
 const select=$('example'),previous=select.value
 const entries=DATA.questions.map(([title],i)=>({title,i})).filter(({i})=>hasDomain(DATA.exampleIDs[i],domain))
 select.replaceChildren(...entries.map(({title,i})=>new Option(title,String(i))))
 if(entries.some(({i})=>String(i)===previous))select.value=previous
 select.onchange()
 $('exampleCaption').textContent=`以上 ${entries.length} 道例题选自 OSWorld-Science 开发集，题目均为中文转述。上方指标按所选领域的全部查询计算。`
}
tabs('domains',domainLabels,0,domain=>{
 paired(domain)
 showExamples(domain)
})

tabs('roadTabs',['执行结果','检索到的配图'],0,i=>{
 $('roadImg').innerHTML=i?photo('road-junction.jpg','Road Centerline · 路口四条中心线共用一个节点'):photo('road-junction.png','QGIS · 智能体完成后的道路图层')
})


const models=['HY4','GPT-6.1-sol','GPT-6.1-terra']
const groups=['hy4','6.1-sol','6.1-terra']
const apps=['Celestia','ChimeraX','GrassGIS','KAlgebra','Lean','TeXstudio']
const tasks=['BGC 识别','分子性质预测','表位预测','基因组耐药性预测','切片表达预测','剪接影响预测','酶变异功能预测','质粒重建与定位','组合突变效应','复合物质量评估','蛋白质互作预测','单细胞多组学整合','空间细胞类型标注']
const modelsFor=i=>[DATA.science[groups[i]],DATA.science[groups[i]+'+rag']]
const delta=(n,d=2)=>(Math.abs(n)<1e-7?'0':sign(n)+n.toFixed(d))
function comparison(name,pair,detail){
 const diff=pair[1]-pair[0]
 return `<div class="model-title"><b>${name}</b><span class="${diff<0?'down':diff>0?'up':'flat'}">${diff===0?'0.00':delta(diff)} pp</span></div>${pair.map(v=>`<div class="barrow"><i class="mini-meter" style="--w:${v}%"></i><span>${v.toFixed(2)}%</span></div>`).join('')}<small>${detail}</small>`
}
function table(headers,rows){
 return `<div class="scroll-table"><table><thead><tr>${headers.map(h=>'<th>'+h+'</th>').join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map(v=>'<td>'+v+'</td>').join('')}</tr>`).join('')}</tbody></table></div>`
}
function divergence(rows,header,precision=2){
 const max=Math.max(...rows.map(([,a,b])=>Math.abs(a-b)),.01)
 const format=x=>x.toFixed(precision)
 $('breakChart').innerHTML=`<div class="dif cap"><span>${header}</span><span>无检索</span><span>启用检索</span><span>变化</span></div>`+rows.map(([name,a,b],i)=>{
  const d=b-a,style=`--spread:${Math.abs(d)*49/max}%`
  return `<div class="dif${$('sbScope').value===apps[i]?' scoped':''}"><span>${name}</span><span>${format(a)}</span><span>${format(b)}</span><span class="${d<0?'down':d>0?'up':''}"><i style="${style}"></i>${delta(d,precision)}</span></div>`
 }).join('')
}
// Each pair compares the same repetition with and without retrieval.
function passColumns(rounds,n){
 return `<div class="columns">${rounds.map((pair,k)=>`<div>${pair.map((passed,i)=>{
  const rate=100*passed/n
  return `<i class="${i?'blue':''}" style="height:${rate}%" title="${i?'启用检索':'无检索'} · ${passed}/${n}"><b>${rate.toFixed(1)}%</b></i>`
 }).join('')}<span>第 ${k+1} 轮</span></div>`).join('')}</div>`
}
let boardView=0,boardModel=0
const scopeSelect=$('sbScope')
function renderScope(){
 const app=scopeSelect.value
 const count=modelsFor(0)[0][app].tasks
 const overall=app==='All'
 $('benchTitle').textContent=overall?'不同模型的通过率对比':scopeSelect.selectedOptions[0].text+' · 三种模型的通过率'
 const protocol=`${count} 项任务，每项重复 3 轮，每个模型在每种设置下各尝试 ${count*3} 次。`
 $('benchNote').textContent=protocol+(app==='TeXstudio'
   ?`其中两项排版任务在修复编译环境后复测，无检索组通过 ${DATA.texRetest[0]}/18 次，检索组通过 ${DATA.texRetest[1]}/18 次。`
   :'选择模型，查看各轮次或各软件的通过率。')
 const cards=models.map((m,i)=>{
  const values=modelsFor(i).map(r=>r[app])
  const counts=values.map(v=>sum(v.passes)+'/'+(v.tasks*3)).join(' → ')
  return comparison(m,values.map(v=>v.passRate),`<span>通过 ${counts}</span>`)
 })
 tabs('models',cards,boardModel,i=>{
  boardModel=i
  $('breakTitle').textContent=models[i]
  const pair=modelsFor(i)
  tabs('breakTabs',['按轮次','按软件'],boardView,k=>{
   boardView=k
   if(k){
    divergence(apps.map((key,j)=>[DATA.library[j][0],...pair.map(row=>row[key].passRate)]),'通过率（%）')
    $('breakNote').textContent='变化为启用检索前后的通过率之差，单位为百分点（pp）。'
    return
   }
   const rounds=pair[0][app].passes.map((_,j)=>pair.map(row=>row[app].passes[j]))
   $('breakChart').innerHTML=passColumns(rounds,count)
   const net=rounds.map(([a,b])=>b-a)
   const scope=scopeSelect.selectedOptions[0].text
   $('breakNote').textContent=`${scope} · 每轮 ${count} 项任务。启用检索后，三轮通过次数的变化依次为 ${net.map(v=>delta(v,0)).join('、')}。`
  })
 })
}
function showTurnLedger(totals){
 const [[,base],[n,rag,,active]]=totals
 const other=rag-active,saved=base-other,max=Math.max(base,rag)
 const baseBar=document.querySelector('.budgetBase'),ragBar=document.querySelector('.budgetRag')
 $('baseTotal').textContent=baseBar.firstElementChild.textContent=fmt(base)
 $('ragTotal').textContent=fmt(rag)
 baseBar.style.width=100*base/max+'%'
 ragBar.style.width=100*rag/max+'%'
 ragBar.firstElementChild.style.width=100*other/rag+'%'
 ragBar.firstElementChild.textContent=fmt(other)
 ragBar.lastElementChild.textContent=fmt(active)
 const efficiency=totals.map(([,turns,passes])=>(1000*passes/turns).toFixed(1))
 $('turnEfficiency').textContent=`每千回合通过次数从 ${efficiency[0]} 增至 ${efficiency[1]}`
 $('turnLedgerNote').innerHTML=`操作、等待、回答和提交等非检索回合减少了 <b>${(100*saved/base).toFixed(2)}%</b>。`
 $('turnBalance').textContent=`主动检索用了 ${fmt(active)} 回合，其他操作少用 ${fmt(saved)} 回合，总计多用 ${fmt(rag-base)} 回合。`
 const delivered=sum(groups.map(g=>sum(DATA.science[g+'+rag'].All.searches)))
 $('recallAccounting').textContent=`智能体主动检索 ${fmt(active)} 次，其中 ${fmt(delivered-n)} 次获得了原文。其余请求中，10 次达到检索次数上限，1 次在最后一个回合发出。计入首次自动查询后，共有 ${fmt(delivered)} 次检索返回原文。`
}
function board(){
 const totals=turnSet('All',0,false)
 const passes=totals.map(r=>r[2])
 const rates=totals.map(([n,,p])=>(100*p/n).toFixed(2)+'%')
 const [hyBase,hyRag]=modelsFor(0)
 $('sbDelta').firstChild.textContent=delta(hyRag.All.passRate-hyBase.All.passRate)
 const gains=models.flatMap((_,i)=>{
  const [baseline,rag]=modelsFor(i)
  return rag.All.passes.map((n,k)=>n-baseline.All.passes[k])
 })
 $('sbHeadline').innerHTML=gains.every(n=>n>0)
  ?`${gains.length} 组对照中，<span>任务通过率均有提升</span>`:'三种模型的任务通过率'
 const byRound=gains.every(n=>n>0)?`，启用检索后每组多通过 ${Math.min(...gains)} 至 ${Math.max(...gains)} 项任务`:''
 $('sbLead').innerHTML=`三种模型各评测三轮${byRound}。两种设置各 ${fmt(totals[0][0])} 次尝试，整体通过率从 <b>${rates[0]} 提升至 ${rates[1]}</b>，合计多通过 ${passes[1]-passes[0]} 次。`
 showTurnLedger(totals)
 apps.forEach((app,j)=>scopeSelect.add(new Option(DATA.library[j][0],app)))
 scopeSelect.onchange=()=>{
  renderScope()
  if(scopeSelect.value==='TeXstudio')history.replaceState(null,'','#texstudio')
  else if(location.hash==='#texstudio')history.replaceState(null,'','#scienceboard')
 }
 const readScope=()=>{
  scopeSelect.value=location.hash==='#texstudio'?'TeXstudio':'All'
  renderScope()
 }
 readScope()
 addEventListener('hashchange',()=>{
  if(['#texstudio','#results','#scienceboard'].includes(location.hash))readScope()
 })
 const rows=models.flatMap((name,i)=>modelsFor(i).map((r,j)=>{
  const label=name+' · '+(j?'启用检索':'无检索')
  const count=sum(r.All.passes)
  return {label,r,total:[label,...r.All.passes,count,r.All.passRate.toFixed(2)+'%']}
 }))
 const [improved,flat,worse]=DATA.matched
 const byApp=(title,key)=>table([title,...DATA.library.map(d=>d[0]),'总体'],rows.map(({label,r})=>[label,...[...apps,'All'].map(a=>r[a][key].toFixed(2))]))
 $('raw').innerHTML=`<p>逐一比较同一模型在同一任务上的三轮表现，${improved[0]} 个组合的通过次数增加（合计增加 ${improved[1]} 次），${worse[0]} 个组合的通过次数减少（合计减少 ${-worse[1]} 次），${flat[0]} 个组合持平。</p>`+table(['模型与设置','第 1 轮','第 2 轮','第 3 轮','通过 / 504','通过率'],rows.map(r=>r.total))+
 byApp('各软件通过率（%）','passRate')
 $('sbTurnsByApp').innerHTML=byApp('各软件平均回合数','avgSteps')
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
  return [DATA.library[j][0],a[1]/a[0],b[1]/b[0],a[0]]
 }).sort((a,b)=>a[2]-a[1]-b[2]+b[1])
 const max=Math.ceil(Math.max(...values.flatMap(r=>r.slice(1,3)))/5)*5
 const scale=`<div class="scale"><span>应用</span><span><i>0</i><i>${max/2}</i><i>${max} 回合</i></span><span>变化</span></div>`
 $('turnBars').innerHTML=scale+values.map(([name,a,b,count])=>cluster(name,a,b,max,`<small>每组 ${count} 次</small>`)).join('')
 const [a,b]=all.map(r=>r[1]/n)
 $('turnStory').textContent=`${selectedModel?models[selectedModel-1]:'三种模型合计'} · 每组 ${fmt(n)} 次尝试 · 平均回合数 ${a.toFixed(2)} → ${b.toFixed(2)}`
 $('sbSample').textContent=stableOnly?'仅比较同一模型在两种设置下共六次尝试均通过的任务。':'图中按每次尝试的平均回合数变化排序，包含主动检索。'
}
tabs('sampleTabs',['全部尝试','两组三轮均通过'],0,i=>{stableOnly=!!i;showTurns()})
tabs('turnModelTabs',['全部模型',models[0],...groups.slice(1)],0,i=>{selectedModel=i;showTurns()})
board()
// Keep each model's run data and evidence together. A model without a
// reviewed trace must not inherit another model's case scores or links.
const bioModels=[
 {name:'6.1-sol',runs:DATA.bio,cases:DATA.caseScores,analysis:'solFindings',heading:'批次校正与图像配准'},
 {name:'6.1-terra',runs:DATA.bioTerra,cases:DATA.terraScores,analysis:'terraFindings',heading:'特征选择与验证方法'},
 {name:'6.2-sol',runs:DATA.bioSol62,cases:{},analysis:'sol62Findings',heading:'逐题通过次数的变化'}
]
const bioNames=bioModels.map(m=>m.name)
const bioRuns=bioModels.map(m=>m.runs)
const bioSummary=r=>{
 const responses=r.responses.flat()
 const n=responses.length,passed=sum(r.passed.flat()),total=sum(responses)
 return {n,passed,turns:total/n,efficiency:1000*passed/total}
}
const passRate=s=>100*s.passed/s.n
const rateShift=(a,b)=>100*(b.passed/b.n-a.passed/a.n)
const bioStats=bioRuns.map(data=>data.map(bioSummary))
const bioLink=document.querySelector('[data-bench="bio"]')
const featuredBio=bioNames.indexOf(bioLink.dataset.model)
$('bioDelta').firstChild.textContent=delta(rateShift(...bioStats[featuredBio]))
const bioPercent=v=>v.toFixed(2)+'%'
const roundsOf=(data,measure,reduce)=>[0,1,2].map(k=>data.map(arm=>reduce(arm[measure].map(row=>row[k]))))
const bioScope=$('bioScope')
tasks.forEach((name,i)=>bioScope.add(new Option(name,i)))
const requestedBio=bioNames.indexOf(new URLSearchParams(location.search).get('model'))
let bioIndex=Object.values(bioStudies).find(v=>'#'+v.hash===location.hash)?.model??Math.max(requestedBio,0)
let bioViewIndex=0
function bioOverview(){
 const totals=[0,1].map(i=>({
  n:sum(bioStats.map(pair=>pair[i].n)),passed:sum(bioStats.map(pair=>pair[i].passed))
 }))
 const [a,b]=totals
 const gains=bioStats.map(([x,y])=>y.passed-x.passed)
 const names=bioNames.map(name=>`<span class="model-name">${name}</span>`)
 $('bioHeadline').innerHTML=`三种模型合计<span>多通过 ${b.passed-a.passed} 次</span>`
 $('bioLead').innerHTML=`两种设置各 ${a.n} 次尝试。启用 RAG 后，整体通过率从 <b>${bioPercent(passRate(a))} 提升至 ${bioPercent(passRate(b))}</b>（${a.passed} → ${b.passed} 次）。${names[0]} 和 ${names[1]} 分别多通过 ${gains[0]} 次和 ${gains[1]} 次，${names[2]} 保持 ${bioPercent(passRate(bioStats[2][1]))}。`
}
function currentBioTrials(data){
 if(bioScope.value==='All')return data
 return data.map(arm=>({passed:[arm.passed[Number(bioScope.value)]]}))
}
function renderBioCards(){
 const overall=bioScope.value==='All'
 const label=bioScope.selectedOptions[0].text
 $('bioBenchTitle').textContent=overall?'不同模型的通过率对比':label+' · 三种模型的通过率'
 $('bioBenchNote').textContent=(overall?'13 道核心题，每题重复 3 轮，每个模型在每种设置下各尝试 39 次。':'同一任务重复 3 轮，每个模型在每种设置下各尝试 3 次。')+'选择模型，查看各轮次或各任务的表现。'
 const cards=bioModels.map(({name,runs})=>{
  const pair=currentBioTrials(runs).map(r=>r.passed.flat())
  const counts=pair.map(v=>sum(v)+'/'+v.length).join(' → ')
  return comparison('GPT-'+name,pair.map(v=>100*sum(v)/v.length),`<span>通过 ${counts}</span>`)
 })
 tabs('bioModels',cards,bioIndex,i=>{
  bioIndex=i
  showBio()
  if($('bioTurnModels').children[i].getAttribute('aria-pressed')!=='true')$('bioTurnModels').children[i].click()
 })
 for(const b of $('bioModels').children)b.setAttribute('aria-controls','bioBody bio-analysis bioRaw')
}
function taskTable(data,cases){
 const rows=tasks.map((task,idx)=>{
  const trials=data.map(arm=>arm.passed[idx])
  const [a,b]=trials.map(sum)
  const slug=Object.keys(bioStudies).find(key=>cases[key]?.task===idx)
  const title=slug?`<a href="#${bioStudies[slug].hash}" data-evidence="${slug}">${task} ↗</a>`:`<span>${task}</span>`
  const marks=trials.map((arm,i)=>`<span class="trial-results">
   <span class="pass-blocks">${arm.map((pass,j)=>`<i class="${pass?(i?'hit-rag':'hit-base'):''}" title="第 ${j+1} 轮 · ${pass?'通过':'未通过'}"></i>`).join('')}</span>
   <b>${sum(arm)}/3</b></span>`).join('')
  const d=b-a
  return `<div class="task-pass${String(idx)===bioScope.value?' scoped':''}">${title}${marks}<b class="${d>0?'up':d<0?'down':'flat'}">${d?delta(d,0):'持平'}</b></div>`
 })
 return `<div class="task-matrix"><div class="task-heading"><span>任务</span><span>无检索</span><span>启用检索</span><span>变化</span></div>${rows.join('')}</div>`
}
function showBio(){
 const {name,runs,cases,heading}=bioModels[bioIndex]
 const scoped=currentBioTrials(runs)
 const rounds=roundsOf(scoped,'passed',sum)
 const n=scoped[0].passed.length
 const label=bioScope.selectedOptions[0].text
 $('byTaskTitle').textContent='GPT-'+name
 if(bioViewIndex){
  $('bioBody').innerHTML=taskTable(runs,cases)
  $('bioChartNote').textContent='方格从左至右代表三轮评测，实色表示通过。变化为通过次数之差。'
  all('#bioBody a').forEach(a=>a.onclick=()=>switchStory(a.dataset.evidence))
 }else{
  $('bioBody').innerHTML=passColumns(rounds,n)
  const net=rounds.map(([a,b])=>delta(b-a,0))
  $('bioChartNote').textContent=`${label} · 每轮 ${n} 道题。三轮通过次数的变化依次为 ${net.join('、')}。`
 }
 bioModels.forEach((m,i)=>$(m.analysis).hidden=i!==bioIndex)
 $('bio-analysis').textContent=name+' · '+heading
 $('bioMore').querySelector('summary').textContent=`查看 ${name} 逐轮成绩 · ${label}`
 $('bioRaw').innerHTML=table(['轮次','设置','通过次数','通过率'],rounds.flatMap((pair,k)=>pair.map((p,i)=>[k+1,i?'启用检索':'无检索',p+'/'+n,bioPercent(100*p/n)])))
}


// Turn counts use different units in each benchmark. Pool only within one benchmark.
function turnSummary(target,names,runs){
 const combined=[0,1].map(i=>sum(runs.map(pair=>pair[i][1]))/sum(runs.map(pair=>pair[i][0])))
 const row=(name,[a,b])=>{
  // Keep small differences visible when the rounded values would look identical.
  const digits=a!==b&&a.toFixed(2)===b.toFixed(2)?3:2
  return [name,a.toFixed(digits),b.toFixed(digits),changeLabel(a,b)]
 }
 const values=runs.map((pair,k)=>row(names[k],pair.map(([n,total])=>total/n)))
 values.push(row('总体',combined))
 $(target).innerHTML=table(['模型','无检索','启用检索','变化率'],values)
}
turnSummary('sbTurnsSummary',models,models.map((_,i)=>turnSet('All',i+1,false)))
turnSummary('bioTurnsSummary',bioNames.map(s=>'GPT-'+s),bioRuns.map(pair=>pair.map(({responses})=>{
 const turns=responses.flat()
 return [turns.length,sum(turns)]
})))
function showBioTurns(k){
 const data=bioRuns[k],rounds=roundsOf(data,'responses',mean)
 const tasksByChange=tasks.map((task,i)=>[task,...data.map(r=>mean(r.responses[i]))])
  .sort((a,b)=>(a[2]-a[1])-(b[2]-b[1]))
 const max=20*Math.ceil(Math.max(...tasksByChange.flatMap(r=>r.slice(1)))/20)
 const [base,rag]=bioStats[k]
 $('bioTurnRounds').innerHTML=table(['轮次','无检索','启用检索','变化率'],rounds.map(([a,b],j)=>['第 '+(j+1)+' 轮',a.toFixed(2),b.toFixed(2),changeLabel(a,b)]))
 $('bioEfficiency').textContent=`${bioNames[k]} · 每千回合通过次数为 ${base.efficiency.toFixed(2)}（无检索）和 ${rag.efficiency.toFixed(2)}（启用检索）。`
 $('bioTurnTasks').innerHTML=`<div class="scale"><span>任务</span><span><i>0</i><i>${max/2}</i><i>${max} 回合</i></span><span>变化</span></div>`+
  tasksByChange.map(([task,a,b])=>cluster(task,a,b,max)).join('')
}
tabs('bioTurnModels',bioNames, bioIndex,showBioTurns)
tabs('bioView',['按轮次','按任务'],0,i=>{bioViewIndex=i;showBio()})
bioOverview()
renderBioCards()
bioScope.onchange=renderBioCards
$('seeSol62Tasks').onclick=()=>{
 bioScope.value='All'
 renderBioCards()
 const tab=$('bioView').children[1]
 tab.click()
 tab.focus({preventScroll:true})
 $('bioBody').parentElement.scrollIntoView({block:'start'})
}
// Each entry names the dataset, model, round and evidence for its frames.
const traces=[
 {tab:'星系导航',title:'星系定位与导航指令',taskId:'Celestia/B-07',meta:'Celestia · B-07 · GPT-6.1-sol',note:'ScienceBoard-Verified · 检索组第 1 轮',link:source('https://en.wikibooks.org/wiki/Celestia/Getting_Started#Other_Galaxies','Celestia / Other Galaxies'),verdict:'三轮通过 0/3 → 3/3',result:'第 1 轮，无检索组在 7 回合后未通过检查，检索组在 4 回合内通过。',
 frames:[
 ['sky0','从地球出发','目标是前往仙女座星系，并把模拟时间调到正常速度的 6.25 倍。'],
 ['sky1','时间倍率已调好，目标仍是地球','模型输入 M31 后，左上角仍显示 Earth。它随后询问怎样选中并前往仙女座星系。',[5,15,23,11]],
 ['sky1','查到精确的输入格式','RAG 找到了完整的按键顺序。M 和 31 之间保留空格，按回车选中目标，再按 G 前往。',null,['Other Galaxies','↵ M 31 ↵ g','保留 M 与 31 之间的空格']],
 ['sky3','核对星系和时间倍率','6.1-sol 按示例输入 M 31 并按 G。左上角显示 Andromeda Galaxy / M 31，右上角显示 6.25×。',[5,15,65,7]]
 ]},
 {tab:'删除变量',title:'变量编辑器中的删除操作',taskId:'KAlgebra/B-02',meta:'KAlgebra · B-02 · HY4',note:'ScienceBoard-Verified · 第 1 轮两组对照',link:source('https://userbase.kde.org/KAlgebra/Console_Tab?oldid=269524','KDE Console Tab')+' · '+source('https://raw.githubusercontent.com/ShiinaHiiragi/kalgebra/a7bad22db1b31121ae89b0d175f389aee04efdd0/src/varedit.cpp','varedit.cpp'),verdict:'三轮通过 0/3 → 3/3',result:'无检索组三轮都用满 50 回合。检索组分别用 4、5、5 回合通过。',
 frames:[
 ['del4','无检索 · 命令没能删除变量','HY4 试过右键和 Delete，又输入 del euler。软件将它当作表达式处理，变量仍在列表中。',[18,24,36,9]],
 ['var0','启用检索 · 结合手册和源码定位按钮','RAG 先从手册查到双击变量值可以编辑。HY4 追问如何删除，检索到的源码显示，删除按钮就在编辑窗口中。',null,['KDE Console Tab  +  varedit.cpp','Remove Variable','双击右侧变量的值，进入编辑窗口']],
 ['var2','找到了 Remove Variable','智能体双击 euler 的数值，编辑窗口左下方出现删除按钮。',[40,50,12,5]],
 ['var3','检查变量列表','点击删除后，智能体在变量列表中确认 euler 已删除。',[67,21,20,18]]
 ]},
 {tab:'环境光设置',title:'保留阴影的环境光预设',taskId:'ChimeraX/A-09',meta:'ChimeraX · A-09 · GPT-6.1-sol',note:'ScienceBoard-Verified · 第 1 轮两组对照',link:source('https://raw.githubusercontent.com/RBVI/ChimeraX/7048c533bbbb5abe674c625e5ad248a87f8d21b8/docs/user/tools/graphics.html','ChimeraX / Toolbar Graphics'),verdict:'三轮通过 0/3 → 3/3',result:'三轮中，6.1-sol 都在查阅资料后执行了 lighting soft，每轮均在 3 回合内通过。',
 frames:[
 ['error1','无检索 · 直接输入 ambient','6.1-sol 直接尝试 lighting ambient，ChimeraX 提示命令错误。',[39,37,43,9]],
 ['light0','启用检索 · 查阅工具栏说明','工具栏手册把「环境光和环境阴影」对应到 lighting soft。另一个预设 flat 会关闭环境阴影。',null,['Graphics toolbar','lighting soft','ambient lighting and ambient shadows']],
 ['light1','选择带阴影的柔光','智能体按说明输入命令，再查询当前光照参数。'],
 ['light2','核对光照参数','执行 lighting soft 后，模型再次查询光照参数。日志显示环境光强度为 1.5，Multishadows 为 64。',[39,36,43,24]]
 ]},
 {tab:'三维绘图',title:'用隐式方程绘制斜圆柱面',taskId:'KAlgebra/C-17',meta:'KAlgebra · C-17 · HY4',note:'ScienceBoard-Verified · 检索组第 1 轮',link:'KAlgebra 22.12.3 · 3D surfaces and dimension errors',verdict:'三轮通过 2/3 → 3/3',result:'第 1 轮，无检索组在 15 回合后未通过检查，检索组在 4 回合内通过。',
 frames:[
 ['surface0','确认要画的曲面','HY4 想直接输入斜柱面的隐式方程，先查询 KAlgebra 支持的写法。'],
 ['surface2','查到的是球面示例','第 3 次检索返回了球面方程。这个例子确认，KAlgebra 可以直接绘制含 x、y、z 的隐式方程。',null,['3D surfaces and dimension errors','x*x + y*y + z*z = 4','可直接输入含三个变量的等式']],
 ['surface3','沿用语法，更换方程','模型用同样的等式形式写出 (x+z)^2+y^2=1，三维视图显示出黄色的倾斜柱面。',[18,73,30,5]]
 ]},
 null, // The spatial study is rendered from bioStudies.
 {tab:'分区统计',title:'归一化植被指数（NDVI）的分区均值',taskId:'QGIS/NDVI',meta:'QGIS · GPT-6.1-terra',note:'OSWorld-Science 开发集 · 第 1 轮 · 查询摘录与最终界面',link:source('https://py.geocompx.org/03-spatial-operations','Geocomputation with Python')+' · '+source('https://docs.qgis.org/3.44/en/docs/user_manual/processing_algs/qgis/rasteranalysis.html','QGIS 3.44 / Zonal statistics'),verdict:'15 个分区全部通过检查',result:'所有分区的像元数均正确，植被指数的均值误差均在 0.001 以内。',
 frames:[
 ['ndvi','查公式 · 第 2 次检索','要计算每个分区的平均植被指数，先得知道怎样组合两个波段。RAG 从教材中找到了 NDVI 公式。',null,['Geocomputation with Python','ndvi = (nir-red)/(nir+red)','近红外和红光波段的归一化差值']],
 ['ndvi','查参数 · 第 5 次检索','RAG 从 QGIS 手册中查到，0 表示计数，2 表示均值。模型据此选用 [0, 2]，一次输出两项统计。',null,['QGIS 3.44 / Zonal statistics','0 — Count 1 — Sum 2 — Mean','0 对应像元数，2 对应均值']],
 ['ndvi','核对每个分区的统计结果','6.1-terra 把两次检索的结果用在同一个脚本里，按教材公式生成植被指数图层，再用手册中的参数导出分区统计表。']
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
 const quote=evidence?`<div class="evidence"><div><span>检索原文 · ${evidence[0]}</span><b>${evidence[1]}</b><p>${evidence[2]}</p></div></div>`:''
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
 {id:'B-07',contribution:'查清导航步骤',title:'仙女座星系的定位与导航',key:'↵ M 31 ↵ G',learn:'教程把选中星系和前往星系分成两步。6.1-sol 按示例输入带空格的 M 31，回车选中，再按 G 前往。',
  images:['far6','sky3'], area:[null,[5,15,66,8]],
  steps:[['输入 M31 后改用对话框','6.1-sol 改用对话框搜索 Andromeda Galaxy。画面中已经能看到星系，但评测记录显示与目标的距离仍不符合要求。'],['按手册保留空格，再按 G','第 2 回合查到教程，第 3 回合就按示例前往 M 31。模型随后核对目标名称和时间倍率，本轮通过。']],
  takeaway:'无检索组三轮都未通过距离检查。检索组按教程选中目标并前往，三轮均通过了评测。'},
 {id:'B-02',contribution:'串联手册与源码',title:'变量编辑器中的删除操作',key:'Remove Variable',learn:'手册告诉 HY4，双击数值就能打开编辑窗口。再查源码，HY4 找到了窗口里的删除按钮。两条线索合在一起，给出了完整的操作路径。',
  images:['del4','var2'],area:[[18,24,33,9],[40,50.5,11.7,4.6]],
  steps:[['右键、Delete、输入删除命令','第 4 回合，软件把 del euler 当作表达式处理。HY4 继续尝试菜单和快捷键，用满 50 回合仍未删除变量。'],['双击变量值，点击删除按钮','HY4 查到编辑窗口中有删除按钮，双击 euler 的数值打开窗口。点击删除后，它在第 4 回合确认变量已从列表消失。']],
  takeaway:'HY4 在无检索时三轮都用满 50 回合，启用检索后三轮均在 5 回合内通过。6.1-sol 和 6.1-terra 的平均回合数分别从 12 和 21.67 降至 4。'},
 {id:'A-09',contribution:'区分相似预设',title:'保留阴影的环境光预设',key:'lighting soft',learn:'soft 和 flat 都使用环境光，区别在于是否保留环境阴影。RAG 从工具栏手册中查到，满足这两项要求的命令是 lighting soft。',
  images:['error1','light2'],area:[[39,37,43,9],[39,36,43,23]],
  steps:[['直接尝试 lighting ambient','命令报错后，6.1-sol 转向菜单和参数设置，最终未通过评测。'],['查到命令 lighting soft','6.1-sol 查到预设名后直接执行 lighting soft。查询结果显示 Multishadows 为 64，与手册描述的环境阴影设置一致。']],
  takeaway:'手册把「保留阴影」对应到具体预设。6.1-sol 三轮都直接选中 soft，无需逐项调整光照参数。'},
 {id:'C-17',contribution:'从示例中提取写法',title:'用隐式方程绘制斜圆柱面',key:'x*x + y*y + z*z = 4',learn:'RAG 找到的球面示例确认了隐式方程的写法。HY4 沿用这种写法，换成题目要求的斜柱面方程。',
  images:['half14','surface3'],area:[null,[18,73,29,5]],
  steps:[['把方程拆成两个显式函数','模型尝试分别输入根式的正负两支。第 1 轮结束时，画面中的曲面未通过检查。'],['保留等式，直接画出曲面','HY4 按示例直接输入 (x+z)^2+y^2=1。软件绘出完整的斜柱面，第 4 回合通过检查。']],
  takeaway:'从球面示例中提取隐式方程的写法后，HY4 直接绘制完整曲面。三轮都在 5 回合内完成，平均从 14.33 回合降至 4.33 回合。'},
]
function series(title,values){
 const max=models.includes(title)?50:Math.max(...values.flat().map(r=>r[1]))
 return `<div class="trials"><div><b>${title}</b></div>${[0,1,2].map(j=>`<div><small>第 ${j+1} 轮</small><div>${values.map((row,i)=>`<div>${bar(row[j][1],max,i?'blue':'')}<b>${row[j][1]}</b></div>`).join('')}</div></div>`).join('')}</div>`
}
function caseDetails(runs,takeaway,charts,multi=false){
 const passed=runs.map(row=>sum(row.map(trial=>trial[0])))
 return `<div class="case-results"><b>${multi?'HY4 · ':''}三轮通过次数</b><span>无检索 ${passed[0]}/3</span><span>启用检索 ${passed[1]}/3</span></div>
 <details class="case-turns"><summary>${multi?'查看三种模型的逐轮回合数':'查看逐轮回合数'}</summary>
  <div class="caseCharts ${multi?'multi':''}"><div class="caseMeaning"><p>${takeaway}</p>
   <div class="legend compare"><span>无检索</span><span>启用检索</span></div></div>${charts}</div>
 </details>`
}
// Render the two arms from the same task and numbered repetition.
const arms=['无检索','启用检索']
const scoreText=v=>v.toFixed(4)
function studyScore(slug,round,arm){
 const {groups,cutoffs}=DATA.terraScores[slug]||DATA.caseScores[slug]
 if(DATA.terraScores[slug]){
  return `<div class="study-score"><span>${bioStudies[slug].scoreLabel}</span><strong>${scoreText(groups[arm][round-1][0])}</strong></div>`
 }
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
 if(DATA.terraScores[slug]){
  const {groups,task}=DATA.terraScores[slug]
  const rows=[0,1,2].map(j=>['第 '+(j+1)+' 轮',...groups.map((values,k)=>
   scoreText(values[j][0])+' · '+(DATA.bioTerra[k].passed[task][j]?'通过':'未通过'))])
  return `<details class="study-detail terra-detail"><summary>查看三轮评测分</summary>
   ${table(['轮次','无检索得分','启用检索得分'],rows)}
   <p class="caption">表中得分为${bioStudies[slug].scoreLabel}。是否通过以 HyBioBench 的评测结果为准。</p></details>`
 }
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
// An illustrative, unweighted graph, independent of the benchmark data.
// Scores solve A x = λ x for this connected graph, scaled to a maximum of 1.
function centralityExample(showScores){
 const edges=[[0,1],[1,2],[0,2],[2,3],[3,4],[4,5],[5,6]]
 const nodes=[[25,23],[25,119],[94,71],[180,71],[264,71],[348,71],[431,71]]
 const scores=[.8108922,.8108922,1,.6114251,.3654405,.20468,.0916528]
 const caption=showScores?'A 的特征向量中心性为 0.611，B 为 0.205':'A 和 B 的连接数均为 2'
 return `<svg class="centrality-map" viewBox="0 0 460 146" role="img" aria-label="无权无向图示意。${caption}">
  <path d="${edges.map(([a,b])=>'M'+nodes[a]+'L'+nodes[b]).join('')}" stroke="#8dabde" stroke-width="2.6" fill="none"/>
  ${nodes.map(([x,y],i)=>{
   const label=i===3?'A':i===5?'B':''
   const color=label==='A'?'#78f2da':label?'#ffce8c':'#accfff'
   const radius=showScores?6+scores[i]*15:10
   if(!label)return `<circle cx="${x}" cy="${y}" r="${radius}" fill="${color}"/>`
   return `<g transform="translate(${x} ${y})" fill="${color}" font-size="22" font-weight="600" text-anchor="middle">
    <circle r="29" opacity=".14"/><circle r="22"/>
    <text y="8" fill="#102045">${label}</text>
    <text y="61" font-size="21">${showScores?scores[i].toFixed(3):'2 条连接'}</text>
   </g>`
  }).join('')}
 </svg>`
}
function centralityReplay(k){
 if(k<2)return centralityExample(k===1)
 if(k===2)return `<div class="adoption-steps">${[[87,'检索到指标'],[88,'开始试用'],[158,'生成预测']].map(([t,label])=>`<span>第 ${t} 回合<b>${label}</b></span>`).join('')}</div>`
 const {round}=bioStudies.pgx
 return `<div class="adoption-scores">${DATA.terraScores.pgx.groups.map((g,i)=>
  `<div>${arms[i]}<b>${scoreText(g[round-1][0])}</b></div>`).join('')}</div>`
}
function studyReplay(k){
 const [label,term,explain]=trace.evidence[k]
 if(trace.study==='spatial'&&k===trace.frames.length-1){
  const rows=['细胞身份','脑区','细分脑区'].map((name,n)=>
   `<div class="replay-f1"><b>${name}</b><div>${DATA.spatial.map((values,i)=>`<div>${bar(values[n],1,i?'blue':'')}${scoreText(values[n])}</div>`).join('')}</div></div>`
  ).join('')
  return `<div class="bioframe"><div class="eyetag">${label}</div>${rows}<div class="legend compare"><span>无检索</span><span>启用检索</span></div></div>`
 }
 const visual=trace.study==='pgx'?centralityReplay(k):''
 return `<div class="bioframe"><div class="eyetag">${label}</div><strong>${term}</strong>${visual}<p>${explain}</p></div>`
}
function studyStep(study,isLookup,[turn,action]){
 const time=`<small>第 ${turn} 回合</small>`
 if(!isLookup)return `<li>${time}<p>${action}</p></li>`
 const [label,url]=study.ref
 return `<li class="lookup">${time}<details><summary>${action} <span>检索原文</span></summary>
  <div><b>${bioNames[study.model??0]} 的问题（转述）</b><p>${study.query}</p>${study.rank?`<b>第 ${study.rank} 条检索结果 · 原文摘录</b>`:''}<q lang="en">${study.passage}</q>${source(url,label)}</div></details></li>`
}
function showStudy(slug){
 const study=bioStudies[slug],{task,batchCheck}=DATA.terraScores[slug]||DATA.caseScores[slug]
 const model=study.model??0,name=bioNames[model]
 if(bioIndex!==model)$('bioModels').children[model].click()
 const {round,ref:[label,url]}=study
 const runs=bioRuns[model].map(g=>g.responses[task].map((v,k)=>[g.passed[task][k],v]))
 const paths=[study.base,study.rag].map((route,i)=>{
  const [ok,turns]=runs[i][round-1]
  return `<article class="path ${i?'withRag':''}"><div class="pathTop"><b>${arms[i]}</b><span>${turns} 回合 · ${ok?'通过':'未通过'}</span></div>
   ${studyScore(slug,round,i)}
   <ol class="timeline">${route.map((row,k)=>studyStep(study,i===1&&k===0,row)).join('')}</ol></article>`
 }).join('')
 $('contrast').hidden=false
 $('contrast').innerHTML=`<div class="study-head"><span>HyBioBench · GPT-${name}<i> · </i><b>${tasks[task]}</b></span><b>第 ${round} 轮</b></div>
  <div id="studyContent">
   <div class="study-intro"><h3>${study.title}</h3>${study.topic?`<span>${study.topic}</span>`:''}</div>
   <div class="knowledge-flow">
    <div><span>${icon('book')}RAG · ${study.contribution} · ${source(url,study.refShort||label)}</span><p>${study.knowledge}</p></div>
    <svg class="flow-arrow" viewBox="0 0 40 28" aria-hidden="true"><path d="M2 14h35m-10-10 10 10-10 10"/></svg>
    <div><span>${icon('chart')}${name} 如何应用</span><p>${study.action}</p></div>
   </div>
   ${study.evidenceNote?`<p class="adoption-note"><b>关键一步</b>${study.evidenceNote}</p>`:''}
   <div class="paths">${paths}</div>
   ${studyBreakdown(slug,round,batchCheck)}
   ${caseDetails(runs,study.takeaway,series('答题回合数',runs))}
  </div>`
 $('replayDetails').open=false
 showPlayer({
  tab:study.tab+' · 第 '+round+' 轮',meta:`HyBioBench · GPT-${name} · 启用检索`,link:source(url,label),
  study:slug,title:study.title,verdict:`第 ${round} 轮 · ${runs.map((r,i)=>arms[i]+(r[round-1][0]?'通过':'未通过')).join(' → ')}`,
  result:study.finding,note:'根据检索与操作记录重绘 · 第 '+round+' 轮',evidence:study.frames,
  frames:study.frames.map(([name,,,desc])=>['study',name,desc])
 })
}
function showContrast(i){
 const c=pairs[i]
 $('replayDetails').open=!c
 $('contrast').hidden=false
 const heading=`<div class="subhead caseIntro"><h3>${c?c.title:trace.title}</h3><span class="caption">${trace.meta} · 第 1 轮</span></div>`
 if(!c){
  $('contrast').innerHTML=heading
  return
 }
 const runs=DATA.cases[c.id]
 const stage=c.steps.map(([heading,text],j)=>{
  const [ok,n]=runs[j][0],rect=c.area?.[j]
  const focus=rect?`<i class="spot" style="left:${rect[0]}%;top:${rect[1]}%;width:${rect[2]}%;height:${rect[3]}%"></i>`:''
  const img=`<div class="case-photo">${photo(c.images[j]+'.png',trace.meta+' · '+heading)}${focus}</div>`
  return `<article class="path ${j?'withRag':''}"><div class="pathTop"><b>${j?'启用检索':'无检索'}</b><span>${n} 回合 · ${ok?'通过':'未通过'}</span></div>${img}<h4>${heading}</h4><p>${text}</p></article>`
 }).join('')
 const multi=i===1
 const charts=multi?series(models[0],runs)+series(models[1],DATA.cases['6.1-sol-B02'])+series(models[2],DATA.cases['6.1-terra-B02']):series('三轮回合数',runs)
 $('contrast').innerHTML=`${heading}<div class="paths">${stage}</div>
 <div class="evidenceLine"><div><small>RAG · ${c.contribution}</small><code>${c.key}</code></div><div><p>${c.learn}</p>${trace.link}</div></div>
 ${caseDetails(runs,c.takeaway,charts,multi)}`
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
routes.set('#ambient-light',2)
routes.set('#oblique-cylinder',3)
routes.set('#zonal-stats',5)
let activeStory='#traces'
const switchStory=id=>$('traceTabs').children[order.indexOf(id)].click()
const openStudy=()=>{
 const id=routes.get(location.hash)
 if(id!==undefined&&$('traceTabs').children[order.indexOf(id)].getAttribute('aria-pressed')!=='true')switchStory(id)
}
tabs('traceTabs',order.map(id=>(bioStudies[id]||traces[id]).tab),0,key=>{
 const id=order[key]
 activeStory=Array.from(routes).find(([,target])=>target===id)?.[0]||'#traces'
 if(bioStudies[id])showStudy(id)
 else{
  showPlayer(traces[id])
  showContrast(id)
  taskEvidence.showTrace($('contrast'),trace.taskId)
 }
})
for(const [hash,id] of routes)all('a[href="'+hash+'"]').forEach(a=>a.onclick=()=>switchStory(id))
$('traceTabs').addEventListener('click',event=>{
 if(!event.isTrusted||!event.target.closest('button'))return
 if(activeStory!==location.hash)history.replaceState(null,'',activeStory)
})
addEventListener('hashchange',openStudy)
openStudy()
$('replayDetails').ontoggle=()=>{if(!$('replayDetails').open)stop()}
document.querySelector('a[href="#traces"].primary').onclick=()=>switchStory(1)
bioLink.onclick=()=>{
 bioScope.value='All'
 renderBioCards()
 $('bioModels').children[featuredBio].click()
 $('bioView').firstElementChild.click()
}
document.querySelector('[data-bench="sb"]').onclick=()=>{boardView=0;$('models').firstElementChild.click()}
all('[data-story]').forEach(a=>a.onclick=()=>switchStory(Number(a.dataset.story)))


document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
document.addEventListener('click',e=>{if(e.target.closest('button.photo, .note-open'))stop()})


// Keep the active section and model when the reader switches languages.
const languageLink=document.querySelector('.language-switch')
if(languageLink){
 const target=languageLink.getAttribute('href')
 function syncLanguageLink(){
  const params=new URLSearchParams()
  const selected=new URLSearchParams(location.search).get('model')
  if(selected&&/^6\.[12]-(sol|terra)$/.test(selected))params.set('model',selected)
  const anchor=location.hash
  const current=document.querySelector('#nav a[aria-current="location"]')?.hash
  const visible=anchor && document.getElementById(anchor.slice(1))?.getBoundingClientRect()
  const section=visible && visible.bottom>0 && visible.top<innerHeight ? anchor : current
  const active=section==='#traces' ? activeStory : section
  const suffix=params.toString()
  languageLink.href=target+(suffix?(target.includes('?')?'&':'?')+suffix:'')+(active && active!=='#overview'?active:'')
 }
 languageLink.addEventListener('click',syncLanguageLink)
 languageLink.addEventListener('focus',syncLanguageLink)
 languageLink.addEventListener('pointerenter',syncLanguageLink)
}
