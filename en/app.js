'use strict'
const mediaRoot=new URL('../media/',document.currentScript.src)
const $=id=>document.getElementById(id)
const all=s=>[...document.querySelectorAll(s)]
const fmt=n=>n.toLocaleString('en-US')
const sum=a=>a.reduce((x,y)=>x+y,0)
const sign=n=>n>0?'+':''
const icon=k=>`<svg aria-hidden="true"><use href="#${k}"/></svg>`
const escapeText=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const siteImage=(file,alt)=>`<img src="${new URL(file,mediaRoot).href}" alt="${escapeText(alt)}">`
const photo=(file,alt)=>`<button class="photo" aria-label="Enlarge image of ${escapeText(alt)}">${siteImage(file,alt)}<span>${icon('expand')}</span></button>`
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
 zoomToggle.textContent=full?'Fit to screen':'Actual size'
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
 {label:'Index',nodes:['forge','library'],edges:['publish'],
  detail:'Demo Forge adds cards from the <strong>KAlgebra handbook and source code</strong> to the Demo Library. Each card links back to the relevant section or source file.'},
 {label:'Ask',nodes:['harness','agent','viewer','library'],edges:['query','search'],
  detail:'The handbook explains how to edit a value with a double-click. HY4 searches Demo Viewer for <strong>“KAlgebra remove a variable from variables list right click delete”</strong>.'},
 {label:'Read',nodes:['library','viewer','harness','agent'],edges:['matches','evidence'],
  detail:'The second result from Demo Viewer points to <strong>varedit.cpp</strong>. The source code places the <strong>Remove Variable</strong> button in the editor described in the handbook.'},
 {label:'Act',nodes:['harness','agent','desktop'],edges:['act'],
  detail:'HY4 <strong>double-clicks the value of euler</strong> in the variable list, then selects <strong>Remove Variable</strong> in the lower left of the dialog.'},
 {label:'Check',nodes:['harness','desktop','agent'],edges:['feedback'],
  detail:'The updated list still contains <strong>e</strong>, but <strong>euler</strong> is gone. HY4 completes the task in four turns on its first run.'}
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
 const label=running?'Pause':sysIndex===architectureSteps.length-1?'Replay':'Play example'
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


tabs('covTabs',['Coverage','Documents'],0,k=>{
 $('coverageHeading').textContent=k?'Documents collected':'Chapter coverage'
 const multiple=rows=>(rows.at(-1)[0]/rows[0][0]).toFixed(1)
 $('coverageNote').textContent=k
  ?`After three more rounds of collection, the biomedical library grew to ${multiple(DATA.coverage.biomed)}× its initial size and the geoscience library to ${multiple(DATA.coverage.geoscience)}×.`
  :'We average the percentage of chapters collected across the core texts in each domain.'
 const hi=k?8000:100
 const value=n=>k?fmt(n):n.toFixed(2)+'%'
 const pt=(n,i)=>[58+i*143,225-n/hi*196]
 let svg=`<svg viewBox="0 0 538 266" role="img" aria-label="Coverage and documents over four rounds">`
 for(let i=0;i<5;i++){
  const y=225-i*49
  svg+=`<path d="M55 ${y}H491" stroke="#e3e8f3" stroke-dasharray="4 4"/><text text-anchor="end" x="44" y="${y+5}">${hi*i/4}${k?'':'%'}</text>`
 }
 ;['Initial','Pass 1','Pass 2','Pass 3'].forEach((s,i)=>svg+=`<text x="${58+143*i}" y="255">${s}</text>`)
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
 "celestia": "Navigation shortcuts for a selected galaxy",
 "chimerax": "Ambient lighting and shadows",
 "grass-gis": "Text fields in vector attribute tables",
 "kalgebra": "Computing a 2 × 2 determinant",
 "lean": "Connectedness under continuous maps",
 "texstudio": "Centering a heading across columns",
 "clinical-medical-genetics": "Tumor testing and inherited risk",
 "drug-discovery-admet": "Half-life and the remaining drug amount",
 "microbiology-amr": "The definition of antimicrobial resistance",
 "protein-structure-interactions": "Atomic coordinate fields in PDBx/mmCIF",
 "single-cell-spatial-omics": "Barcode coordinates on a tissue section",
 "variant-interpretation-genetics": "Types of structural variation"
}
const libraryStates=[{current:'celestia',stage:0},{current:'single-cell-spatial-omics',stage:0}]
const maxCards=Math.max(...libraryCases.map(c=>c.searchable_cards))
const uniqueCount=fmt(catalogTotals.distinct_card_ids)
$('uniqueCards').textContent=$('libraryUnique').textContent=uniqueCount
$('uniqueCards').parentElement.title=`ScienceBoard has ${fmt(softwareLibrary.distinct_card_ids)} distinct cards and HyBioBench has ${fmt(biomedLibrary.distinct_card_ids)}.`
$('libraryNote').textContent=`The ScienceBoard library (${libraryDate(softwareLibrary)}) contains ${fmt(softwareLibrary.distinct_card_ids)} distinct cards. The HyBioBench library (${libraryDate(biomedLibrary)}) contains ${fmt(biomedLibrary.distinct_card_ids)}. We add up document counts across collections but count each card ID only once. The total of ${uniqueCount} excludes the development set.`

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
    <button type="button" data-copy aria-label="Copy ${escapeText(block.label)}">${icon('copy')}<span aria-live="polite">Copy</span></button></div>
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
   return `<div class="reading-equation" aria-label="Determinant of a 2 × 2 matrix"><span class="reading-matrix">${rows.flat().map(n=>`<span>${escapeText(n)}</span>`).join('')}</span><span>= ${escapeText(block.expression)}</span></div>`
  case 'tabular':
   return `<div class="reading-sample"><table lang="en" aria-label="Name centered over two columns"><thead><tr>${block.headers.map((v,i)=>`<th${i===1?' colspan="2"':''}>${escapeText(v)}</th>`).join('')}</tr></thead><tbody><tr>${block.values.map(v=>`<td>${escapeText(v)}</td>`).join('')}</tr></tbody></table></div>`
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
 const label=ref.kind==='runtime_example'?'Related code':ref.kind==='source_code'?'View code':'View source'
 const position=ref.section+(ref.section.includes(ref.location_zh)?'':' · '+ref.location_zh)
 const link=url?.startsWith('https://')?source(escapeText(url),label+' ↗'):''
 return `<div class="reading-stack" lang="en">${blocks.join('')}</div>
  <p class="interpretation"><b>Interpretation</b> ${escapeText(ref.interpretation_zh)}</p>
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
 status.textContent=ok?'Copied':'Copy selection'
 copyTimers.set(btn,setTimeout(()=>{
  status.textContent='Copy'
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
 const {viewer,label_zh}=viewerEntry
 const {steps,search,sameCard}=viewer
 const note=$('viewerNote')
 note.classList.toggle('other-excerpt',!sameCard)
 note.textContent='These screenshots preserve the original Chinese interface.'+
  (sameCard?'':' The search returned a different card from the same document. Open the Source tab above to see the passage behind the featured card.')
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
 $('libraryKind').textContent=group?'Field':'Software'
 $('collectionStats').innerHTML=countBlock(rows.length,group?'fields':'applications')+
  countBlock(lib.documents,'documents')+countBlock(lib.distinct_card_ids,'distinct cards')
 $('scope').textContent=group?'A card can appear in several fields. We count it once in the total.':'Select an application to see a sample card and the documentation it draws on.'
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
  $('cardCitation').querySelector('b').textContent=entry.source.kind==='runtime_example'?'View output →':'View source →'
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


const methods=['Keyword search','Keyword search + query expansion','Hybrid search + Qwen reranking','Context-aware hybrid search + ensemble reranking']
const methodLabels=['Keyword search','Query expansion','Qwen reranking','Ensemble reranking']
const domainLabels=['All','Biomedicine','Geoscience']
const domainNames=['Both fields','Biomedicine','Geoscience']
const domainKeys=['ALL','biomed','geoscience']
const hasDomain=(id,domain)=>!domain||id.startsWith(domain===1?'q':'g')
let methodIndex=3
function comparisonChart(title,base,selected,total,method,unit){
 const percent=n=>Number((100*n/total).toFixed(1))+'%'
 const line=(n,i)=>`<div class="comparison-row"><span>${methodLabels[i]}</span><i><i style="--size:${n*100/total}%"></i></i><b>${percent(n)}</b></div>`
 const change=Number((100*(selected-base)/total).toFixed(1))
 const caption=method?`${base} / ${total} → ${selected} / ${total} ${unit}`:`${base} / ${total} ${unit}`
 return `<div class="retrieval-plot"><div class="subhead"><h3>${title}</h3><strong>${method?sign(change)+change+' pp':'Baseline'}</strong></div>${line(base,0)}${method?line(selected,method):''}<p>${caption}</p></div>`
}
function updateMetricTable(domain,m){
 const rows=DATA.metrics[domainKeys[domain]],total=domain?300:600
 const cells=['Method','Recall@5','Precision@5','NDCG@5']
 $('metrics').innerHTML=`<div class="metric cap">${cells.map(label=>'<span>'+label+'</span>').join('')}</div>`+rows.map((r,i)=>`<div class="metric${m===i?' current':''}"><b>${methods[i]}</b>${r.slice(0,3).map((v,j)=>`<div><span class="micro">${cells[j+1]}</span><i style="--w:${j===2?v*100:v}%"></i>${j===2?v.toFixed(4):v.toFixed(2)+'%'}</div>`).join('')}</div>`).join('')
 const gain=sum(rows[m][3])-sum(rows[0][3])
 const note=m?`${methodLabels[m]} found a direct answer in the top five for ${gain} more queries than keyword search did.`:`Keyword search found a direct answer in the top five for ${sum(rows[0][3])} queries.`
 $('metricNote').textContent=`${domainNames[domain]} · ${total} queries. ${note} Recall@5 measures how often the results contain an answer. Precision@5 measures the share of useful results. NDCG@5 rewards ranking the most relevant passages first.`
}
function paired(domain){
 tabs('pairTabs',methodLabels,methodIndex,m=>{
  methodIndex=m
  updateMetricTable(domain,m)
  const names={q:'Biomedicine',g:'Geoscience'}
  const ids=Object.keys(DATA.paired).filter(id=>hasDomain(id,domain))
  const hits=(id,method)=>DATA.paired[id][method].replace(/0/g,'').length
  const counts=[0,1,2,3].map(n=>ids.filter(id=>hits(id,m)===n).length)
  const baseline=ids.filter(id=>hits(id,0)===3).length
  const ratio=n=>Number((n*100/ids.length).toFixed(1))+'%'
  const ranks=DATA.metrics[domainKeys[domain]]
  $('retrievalSummary').innerHTML=comparisonChart('Direct answer at rank 1',ranks[0][3][0],ranks[m][3][0],ids.length*3,m,'queries')+
    comparisonChart('Success across all three phrasings',baseline,counts[3],ids.length,m,'questions')
  const comparison=m?`That’s ${counts[3]-baseline} more questions than with keyword search. `:''
  $('pairStats').innerHTML=`<div><strong>${counts[3]}</strong> / ${ids.length} questions</div><b>For ${ratio(counts[3])} of questions, all three phrasings worked.</b><p>${comparison}Each dot represents one question. Its color shows how many of the three phrasings yielded a direct answer in the top five.</p>`

  $('pairLegend').innerHTML=[3,2,1,0].map(n=>`<span class="hit${n}">${n} of 3 · ${counts[n]} questions</span>`).join('')
  // Compare exactly the same questions and phrasings in the current domain.
  const partial=ids.filter(id=>[1,2].includes(hits(id,0)))
  const full=partial.filter(id=>hits(id,m)===3).length
  const queryRanks=ids.flatMap(id=>[...DATA.paired[id][0]].map((rank,i)=>
   [Number(rank),Number(DATA.paired[id][m][i])]))
  const missed=queryRanks.filter(([rank])=>!rank)
  const recovered=missed.filter(([,rank])=>rank>0)
  const later=queryRanks.filter(([rank])=>rank>1)
  const first=rows=>rows.filter(([,rank])=>rank===1).length
  const strategy=['keyword search','query expansion','Qwen reranking','ensemble reranking'][m]
  $('retrieval-analysis').textContent=["Keyword search coverage and ranking", "Gains from query expansion", "Gains from hybrid search and Qwen reranking", "Gains from ensemble reranking"][m]
  const report=m===0?[
   ['Rank matters.',`The first result directly answered ${first(queryRanks)} of ${queryRanks.length} queries. Looking through the top five brought that count to ${queryRanks.length-missed.length}.`],
   ['Indexing common questions helps.',`When we indexed common ways to ask each question alongside the source text, keyword search found answers to ${sum(ranks[1][3])-sum(ranks[0][3])} more queries.`]
  ]:[
   ['More queries return a direct answer.',`Of the ${missed.length} queries that keyword search missed, ${recovered.length} returned an answer in the top five with ${strategy}. For ${first(recovered)} of them, the first result answered the question.`],
   ['Wording matters less.',`For ${partial.length} questions, keyword search worked for only one or two of the three phrasings. With ${strategy}, all three worked for ${full} of those questions.`],
   ['Less to read.',`Keyword search ranked the first direct answer between second and fifth for ${later.length} queries. With ${strategy}, the top result answered ${first(later)} of those queries.`]
  ]
  $('retrievalNotes').innerHTML=report.map(([claim,detail])=>`<li><b>${claim}</b> ${detail}</li>`).join('')

  $('grids').innerHTML=Object.entries(names).map(([key,label])=>{
   const group=ids.filter(s=>s[0]===key)
   if(!group.length)return ''
   const cells=group.map((id,j)=>`<button class="hit${hits(id,m)}" data-key="${id}" data-question="${label} · Question ${j+1}" aria-label="${label}, question ${j+1}, ${hits(id,m)} of 3 phrasings found a direct answer" tabindex="${j?-1:0}"></button>`).join('')
   return `<div><b>${label}</b><div class="matrix">${cells}</div></div>`
  }).join('')
  $('pairHint').textContent='Select a dot to see where the first direct answer ranked for each phrasing.'
  const show=b=>{
   const key=b.dataset.key
   all('.matrix .selected').forEach(v=>v.classList.remove('selected'))
   b.classList.add('selected')
   const rank=DATA.paired[key][m].split('').map(v=>v==='0'?'miss':'#'+v)
   $('pairHint').textContent=b.dataset.question+' · First direct answer by phrasing · '+rank.join(' / ')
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
 const [,first,answer,variants,url]=DATA.questions[Number($('example').value)]
 tabs('variants',variants.map(q=>escapeText(q[0])),first,i=>{
  $('ranking').innerHTML=variants[i][1].map((n,k)=>`<div><span>${methodLabels[k]}</span><div class="ranks">${[1,2,3,4,5].map(j=>`<i class="${j===n?'hit':''}">${j}</i>`).join('')}</div><b>${n?'#'+n:'Miss'}</b></div>`).join('')
  $('answer').innerHTML=`<b>Reference answer</b> ${escapeText(answer)} ${source(escapeText(url),'Source ↗')}`
 })
}
function showExamples(domain){
 const select=$('example'),previous=select.value
 const entries=DATA.questions.map(([title],i)=>({title,i})).filter(({i})=>hasDomain(DATA.exampleIDs[i],domain))
 select.replaceChildren(...entries.map(({title,i})=>new Option(title,String(i))))
 if(entries.some(({i})=>String(i)===previous))select.value=previous
 select.onchange()
 $('exampleCaption').textContent=`These ${entries.length} examples use the original queries from the OSWorld-Science development set. The charts include every query in ${domain?"the selected field":"both fields"}.`
}
tabs('domains',domainLabels,0,domain=>{
 paired(domain)
 showExamples(domain)
})

tabs('roadTabs',['Agent output','Retrieved figure'],0,i=>{
 $('roadImg').innerHTML=i?photo('road-junction.jpg','Road Centerline · Four road segments share a node at the intersection'):photo('road-junction.png','QGIS · The completed road layer over the satellite image')
})

const models=['HY4','GPT-6.1-sol','GPT-6.1-terra']
const groups=['hy4','6.1-sol','6.1-terra']
const apps=['Celestia','ChimeraX','GrassGIS','KAlgebra','Lean','TeXstudio']
// Short labels follow the original HyBioBench task IDs. The task selector shows the original English headings.
const tasks=["BGC identification", "ADMET modeling", "Antibody epitopes", "MIC prediction", "Spatial gene expression", "Splice disruption", "Enzyme variant effects", "Plasmid reconstruction", "Double-mutant epistasis", "Complex quality", "Protein interactions", "Single-cell multiome", "Spatial annotation"]
const bioTaskTitles=[
 "Coupled BGC locus inference from protein sequences",
 "ADMET molecular modeling across five endpoints",
 "Antibody-specific epitope prediction from separate antibody and antigen structures",
 "Predict quantitative interval-censored MIC distributions",
 "Whole-slide H&E morphology to spatial gene expression across unseen organs",
 "MFASS splice-disruption prediction",
 "Cross-pharmacogene missense VUS activity and abundance prediction",
 "Plasmidome reconstruction and AMR mobility localization from short-read assembly graphs",
 "Combinatorial double-mutant epistasis and 3D biophysical coupling prediction",
 "Protein-complex structure quality estimation (cofold-QA)",
 "Cross-homology and cross-species protein-protein interaction prediction",
 "Inferring stimulation-induced chromatin accessibility changes and their regulators across donors from single-cell multiome data",
 "Joint cell-identity and cortical-anatomy annotation in spatial transcriptomics"
]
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
 $('breakChart').innerHTML=`<div class="dif cap"><span>${header}</span><span>Without RAG</span><span>With RAG</span><span>Δ</span></div>`+rows.map(([name,a,b],i)=>{
  const d=b-a,style=`--spread:${Math.abs(d)*49/max}%`
  return `<div class="dif${$('sbScope').value===apps[i]?' scoped':''}"><span>${name}</span><span>${format(a)}</span><span>${format(b)}</span><span class="${d<0?'down':d>0?'up':''}"><i style="${style}"></i>${delta(d,precision)}</span></div>`
 }).join('')
}
// Each pair compares the same repetition with and without retrieval.
function passColumns(rounds,n){
 return `<div class="columns">${rounds.map((pair,k)=>`<div>${pair.map((passed,i)=>{
  const rate=100*passed/n
  return `<i class="${i?'blue':''}" style="height:${rate}%" title="${i?'With RAG':'Without RAG'} · ${passed}/${n}"><b>${rate.toFixed(1)}%</b></i>`
 }).join('')}<span>Run ${k+1}</span></div>`).join('')}</div>`
}
let boardView=0,boardModel=0
const scopeSelect=$('sbScope')
function renderScope(){
 const app=scopeSelect.value
 const count=modelsFor(0)[0][app].tasks
 const overall=app==='All'
 $('benchTitle').textContent=overall?'Pass rate by model':scopeSelect.selectedOptions[0].text+' · Pass rate by model'
 const protocol=`We ran each of the ${count} tasks three times per model, with and without RAG. `
 $('benchNote').textContent=protocol+(app==='TeXstudio'
   ?`After fixing the MiKTeX environment, we reran two tasks. Across all three models, ${DATA.texRetest[0]} of 18 attempts succeeded without RAG and ${DATA.texRetest[1]} with RAG.`
   :'Select a model to compare runs or applications.')
 const cards=models.map((m,i)=>{
  const values=modelsFor(i).map(r=>r[app])
  const counts=values.map(v=>sum(v.passes)+'/'+(v.tasks*3)).join(' → ')
  return comparison(m,values.map(v=>v.passRate),`<span>Passed ${counts}</span>`)
 })
 tabs('models',cards,boardModel,i=>{
  boardModel=i
  $('breakTitle').textContent=models[i]
  const pair=modelsFor(i)
  tabs('breakTabs',['By run','By app'],boardView,k=>{
   boardView=k
   if(k){
    divergence(apps.map((key,j)=>[DATA.library[j][0],...pair.map(row=>row[key].passRate)]),'Pass rate (%)')
    $('breakNote').textContent='Δ shows the change in pass rate in percentage points (pp).'
    return
   }
   const rounds=pair[0][app].passes.map((_,j)=>pair.map(row=>row[app].passes[j]))
   $('breakChart').innerHTML=passColumns(rounds,count)
   const net=rounds.map(([a,b])=>b-a)
   const scope=scopeSelect.selectedOptions[0].text
   $('breakNote').textContent=`${scope} · ${count} tasks per run. Change in passes by run · ${net.map(v=>delta(v,0)).join(' · ')}`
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
 $('turnEfficiency').textContent=`Passes per 1,000 turns rose from ${efficiency[0]} to ${efficiency[1]}`
 $('turnLedgerNote').innerHTML=`With RAG, the models used <b>${(100*saved/base).toFixed(2)}% fewer turns</b> for other actions, including waits and submissions.`
 $('turnBalance').textContent=`The agents used ${fmt(active)} turns to search and saved ${fmt(saved)} turns elsewhere. In total, they used ${fmt(rag-base)} more turns with RAG.`
 const delivered=sum(groups.map(g=>sum(DATA.science[g+'+rag'].All.searches)))
 $('recallAccounting').textContent=`Of the ${fmt(active)} searches the agents requested, ${fmt(delivered-n)} returned a passage. Ten requests exceeded the search budget and one arrived on the final turn. Including the automatic opening queries, ${fmt(delivered)} searches returned source text.`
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
  ?'All three models improved with RAG <span>in every run</span>':'Pass rate by model'
 const byRound=gains.every(n=>n>0)?`The gain ranged from ${Math.min(...gains)} to ${Math.max(...gains)} tasks per model per run. `:''
 $('sbLead').innerHTML=`${byRound}With ${fmt(totals[0][0])} attempts in each condition, the pass rate rose from <b>${rates[0]} to ${rates[1]}</b>. That works out to ${passes[1]-passes[0]} additional passes.`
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
  const label=name+' · '+(j?'With RAG':'Without RAG')
  const count=sum(r.All.passes)
  return {label,r,total:[label,...r.All.passes,count,r.All.passRate.toFixed(2)+'%']}
 }))
 const [improved,flat,worse]=DATA.matched
 const byApp=(title,key)=>table([title,...DATA.library.map(d=>d[0]),'Overall'],rows.map(({label,r})=>[label,...[...apps,'All'].map(a=>r[a][key].toFixed(2))]))
 $('raw').innerHTML=`<p>The models succeeded more often with RAG on ${improved[0]} model–task pairs (${improved[1]} extra passes) and less often on ${worse[0]} pairs (${-worse[1]} fewer passes). The other ${flat[0]} pairs had the same number of passes in both conditions.</p>`+table(['Model and condition','Run 1','Run 2','Run 3','Passed / 504','Pass rate'],rows.map(r=>r.total))+
 byApp('Pass rate (%)','passRate')
 $('sbTurnsByApp').innerHTML=byApp('Mean turns','avgSteps')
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
 const scale=`<div class="scale"><span>App</span><span><i>0</i><i>${max/2}</i><i>${max} turns</i></span><span>Δ</span></div>`
 $('turnBars').innerHTML=scale+values.map(([name,a,b,count])=>cluster(name,a,b,max,`<small>n = ${count} each</small>`)).join('')
 const [a,b]=all.map(r=>r[1]/n)
 $('turnStory').textContent=`${selectedModel?models[selectedModel-1]:'All models'} · ${fmt(n)} attempts per condition · Mean turns per attempt ${a.toFixed(2)} → ${b.toFixed(2)}`
 $('sbSample').textContent=stableOnly?'This view includes only tasks the model passed in all three runs both with and without RAG.':'Applications are sorted by the change in mean turns per attempt. Counts include agent-initiated searches.'
}
tabs('sampleTabs',['All attempts','All six runs passed'],0,i=>{stableOnly=!!i;showTurns()})
tabs('turnModelTabs',['All models',models[0],...groups.slice(1)],0,i=>{selectedModel=i;showTurns()})
board()
// Keep each model's run data and evidence together. A model without a
// reviewed trace must not inherit another model's case scores or links.
const bioModels=[
 {name:'6.1-sol',runs:DATA.bio,cases:DATA.caseScores,analysis:'solFindings',heading:'Batch correction and image registration'},
 {name:'6.1-terra',runs:DATA.bioTerra,cases:DATA.terraScores,analysis:'terraFindings',heading:'Feature selection and validation'},
 {name:'6.2-sol',runs:DATA.bioSol62,cases:{},analysis:'sol62Findings',heading:'Task-level gains and losses'}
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
tasks.forEach((name,i)=>{const item=new Option(name,i);item.title=bioTaskTitles[i];bioScope.add(item)})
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
 $('bioHeadline').innerHTML=`<span>${b.passed-a.passed} more passes</span> across three models`
 $('bioLead').innerHTML=`Of ${a.n} attempts in each condition, ${a.passed} succeeded without RAG and ${b.passed} with it. The pass rate rose from <b>${bioPercent(passRate(a))} to ${bioPercent(passRate(b))}</b>. ${names[0]} gained ${gains[0]} passes and ${names[1]} gained ${gains[1]}. For ${names[2]}, the pass rate held steady at ${bioPercent(passRate(bioStats[2][1]))}.`
}
function currentBioTrials(data){
 if(bioScope.value==='All')return data
 return data.map(arm=>({passed:[arm.passed[Number(bioScope.value)]]}))
}
function renderBioCards(){
 const overall=bioScope.value==='All'
 const label=bioScope.selectedOptions[0].text
 $('bioBenchTitle').textContent=overall?'Pass rate by model':label+' · Pass rate by model'
 $('bioBenchNote').textContent=overall?'We ran each of the 13 tasks three times per model, with and without RAG. Select a model to compare runs or tasks.':`“${bioTaskTitles[Number(bioScope.value)]}” · Three runs per model and condition.`
 const cards=bioModels.map(({name,runs})=>{
  const pair=currentBioTrials(runs).map(r=>r.passed.flat())
  const counts=pair.map(v=>sum(v)+'/'+v.length).join(' → ')
  return comparison('GPT-'+name,pair.map(v=>100*sum(v)/v.length),`<span>Passed ${counts}</span>`)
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
  const full=escapeText(bioTaskTitles[idx])
  const title=slug?`<a href="#${bioStudies[slug].hash}" data-evidence="${slug}" title="${full}">${task} ↗</a>`:`<span title="${full}">${task}</span>`
  const marks=trials.map((arm,i)=>`<span class="trial-results">
   <span class="pass-blocks">${arm.map((pass,j)=>`<i class="${pass?(i?'hit-rag':'hit-base'):''}" title="Run ${j+1} · ${pass?'Passed':'Failed'}"></i>`).join('')}</span>
   <b>${sum(arm)}/3</b></span>`).join('')
  const d=b-a
  return `<div class="task-pass${String(idx)===bioScope.value?' scoped':''}">${title}${marks}<b class="${d>0?'up':d<0?'down':'flat'}">${d?delta(d,0):'0'}</b></div>`
 })
 return `<div class="task-matrix"><div class="task-heading"><span>Task</span><span>Without RAG</span><span>With RAG</span><span>Δ</span></div>${rows.join('')}</div>`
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
  $('bioChartNote').textContent='Each square represents a run, ordered from left to right. Filled squares indicate passes. Δ shows the change in the number of passes with RAG.'
  all('#bioBody a').forEach(a=>a.onclick=()=>switchStory(a.dataset.evidence))
 }else{
  $('bioBody').innerHTML=passColumns(rounds,n)
  const net=rounds.map(([a,b])=>delta(b-a,0))
  $('bioChartNote').textContent=`${label} · ${n} ${n===1?'task':'tasks'} per run. Change in passes by run · ${net.join(' · ')}`
 }
 bioModels.forEach((m,i)=>$(m.analysis).hidden=i!==bioIndex)
 $('bio-analysis').textContent=name+' · '+heading
 $('bioMore').querySelector('summary').textContent=`${name} · ${label} · Results by run`
 $('bioRaw').innerHTML=table(['Run','Condition','Passes','Pass rate'],rounds.flatMap((pair,k)=>pair.map((p,i)=>[k+1,i?'With RAG':'Without RAG',p+'/'+n,bioPercent(100*p/n)])))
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
 values.push(row('Overall',combined))
 $(target).innerHTML=table(['Model','Without RAG','With RAG','Change'],values)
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
 $('bioTurnRounds').innerHTML=table(['Run','Without RAG','With RAG','Change'],rounds.map(([a,b],j)=>['Run '+(j+1),a.toFixed(2),b.toFixed(2),changeLabel(a,b)]))
 $('bioEfficiency').textContent=`${bioNames[k]} averaged ${base.efficiency.toFixed(2)} passes per 1,000 turns without RAG and ${rag.efficiency.toFixed(2)} with RAG.`
 $('bioTurnTasks').innerHTML=`<div class="scale"><span>Task</span><span><i>0</i><i>${max/2}</i><i>${max} turns</i></span><span>Δ</span></div>`+
  tasksByChange.map(([task,a,b])=>cluster(task,a,b,max)).join('')
}
tabs('bioTurnModels',bioNames, bioIndex,showBioTurns)
tabs('bioView',['By run','By task'],0,i=>{bioViewIndex=i;showBio()})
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

// ScienceBoard-Verified instructions are copied from tasks/VM, including spelling.
// Calls and passages come from the retrieved text in each run, independent of the paired baseline.
const traces=[
 {tab:'Andromeda',title:'Target selection and navigation in Celestia',meta:'Celestia · B-07 · GPT-6.1-sol',note:'ScienceBoard-Verified · With RAG · Run 1',link:source('https://en.wikibooks.org/wiki/Celestia/Getting_Started#Other_Galaxies','Celestia · Other Galaxies'),verdict:'Passes · 0/3 → 3/3',result:'In run 1, 6.1-sol reached Andromeda in 4 turns with RAG. Without RAG, it stopped after 7 turns and failed the distance check.',
  prompt:'Go to the Andromeda Galaxy with time scale set to 6.25x faster in Celestia.',
  records:[['Query 2 · Result 1','how to select M31 Andromeda galaxy and go to object in Celestia Qt','For example, pressing ↵M 31↵g takes you to the Andromeda Galaxy (aka M 31), the closest spiral galaxy to the Milky Way.']],
 frames:[
 ['sky0','Start from Earth','The agent needs to reach Andromeda with the simulation running at 6.25× normal speed.'],
 ['sky1','Right speed, wrong target','After typing M31, 6.1-sol sees the right time scale, but Earth is still selected. It searches for the steps to select Andromeda and fly there.',[5,15,23,11]],
 ['sky1','Check the exact keystrokes','The guide shows both steps in one example. Enter selects the object, and G takes the observer there.',null,['Other Galaxies','↵M 31↵g','Keep the space between M and 31.']],
 ['sky3','Check both conditions','The agent enters M 31 and presses G. Celestia shows “Andromeda Galaxy / M 31” and a time scale of 6.25×.',[5,15,65,7]]
 ]},
 {tab:'Remove a variable',title:'Removing a variable in KAlgebra',meta:'KAlgebra · B-02 · HY4',note:'ScienceBoard-Verified · Run 1 · Both conditions',link:source('https://userbase.kde.org/KAlgebra/Console_Tab?oldid=269524','KDE · Console Tab')+' · '+source('https://raw.githubusercontent.com/ShiinaHiiragi/kalgebra/a7bad22db1b31121ae89b0d175f389aee04efdd0/src/varedit.cpp','varedit.cpp'),verdict:'Passes · 0/3 → 3/3',result:'Without RAG, HY4 hit the 50-turn limit every time. With RAG, it passed in 4, 5 and 5 turns.',
  prompt:"Remove Euler's constant from variables list in KAlgebra.",
  records:[['Opening query · Result 1',"Remove Euler's constant from variables list in KAlgebra.",'If you want to edit the value of a variable, you can double click on the current value in the variables list and enter anything you want.'],['Query 2 · Result 2','KAlgebra remove a variable from variables list right click delete','m_removeBtn = m_buttonBox->addButton(i18n("Remove Variable"), QDialogButtonBox::DestructiveRole);']],
 frames:[
 ['del4','Without RAG · Try a delete command','After trying the context menu and the Delete key, HY4 types “del euler”. KAlgebra reads it as an expression. The variable stays put.',[18,24,36,9]],
 ['var0','With RAG · Check the manual and code','The manual explains how to edit a variable. A follow-up search finds the line of code that adds the Remove Variable button.',null,['KDE Console Tab + varedit.cpp','Remove Variable','Double-click the value to open the editor.']],
 ['var2','Find the button','HY4 double-clicks the value next to euler. The editor opens with a Remove Variable button at the bottom left.',[40,50,12,5]],
 ['var3','Check the variable list','After clicking Remove Variable, HY4 checks that euler is gone and e is still there.',[67,21,20,18]]
 ]},
 {tab:'Ambient light',title:'The soft lighting preset in ChimeraX',meta:'ChimeraX · A-09 · GPT-6.1-sol',note:'ScienceBoard-Verified · Run 1 · Both conditions',link:source('https://raw.githubusercontent.com/RBVI/ChimeraX/7048c533bbbb5abe674c625e5ad248a87f8d21b8/docs/user/tools/graphics.html','ChimeraX · Graphics toolbar'),verdict:'Passes · 0/3 → 3/3',result:'With RAG, 6.1-sol looked up the preset and ran “lighting soft”. It passed in 3 turns every time.',
  prompt:'Let current lighting to be ambient in ChimeraX.',
  records:[['Query 2 · Result 1','Graphics toolbar ambient lighting button command','ambient lighting and ambient shadows | lighting soft']],
 frames:[
 ['error1','Without RAG · Try “ambient”','ChimeraX rejects the command “lighting ambient”.',[39,37,43,9]],
 ['light0','With RAG · Read the preset table','The toolbar guide associates “lighting soft” with ambient light and ambient shadows. The flat preset turns those shadows off.',null,['Graphics toolbar','lighting soft','ambient lighting and ambient shadows']],
 ['light1','Apply the preset','6.1-sol runs “lighting soft”, then enters “lighting” to inspect the active settings.'],
 ['light2','Inspect the log','The log shows that ambient intensity is 1.5 and Multishadows is set to 64.',[39,36,43,24]]
 ]},
 {tab:'3D plotting',title:'Reusing the syntax of a sphere equation',meta:'KAlgebra · C-17 · HY4',note:'ScienceBoard-Verified · With RAG · Run 1',link:'KAlgebra 22.12.3 · 3D surfaces and dimension errors',verdict:'Passes · 2/3 → 3/3',result:'In the first run, HY4 passed in 4 turns with RAG. Without RAG, it failed after 15 turns.',
  prompt:'If the equation of a cylinder directrix is { x^2 + y^2 + z^2 = 1, 2x^2 + 2y^2 + z^2 = 2 } and the direction numbers of its busbar are -1, 0, 1, please plot this cylinder in KAlgebra.',
  records:[['Query 3 · Result 3','KAlgebra 3D implicit equation syntax xyz arrow equation parametric surface vector u v accepted examples','The implicit sphere x*x+y*y+z*z=4 produced 2,142 mesh vertices.']],
 frames:[
 ['surface0','Check the plotter’s syntax','HY4 searches for examples of implicit equations that work in KAlgebra’s 3D plotter.'],
 ['surface2','Find a working example','The third search finds a sphere that KAlgebra plotted from a single equation in x, y and z.',null,['3D surfaces and dimension errors','x*x+y*y+z*z=4','A single equation can describe the whole surface.']],
 ['surface3','Apply the same syntax','HY4 enters (x+z)^2+y^2=1. The 3D view shows a yellow cylinder tilted in the requested direction.',[18,73,30,5]]
 ]},
 null,
 {tab:'Zonal stats',title:'Mean NDVI by zone',meta:'QGIS · GPT-6.1-terra',note:'OSWorld-Science dev set · Run 1 · Search excerpts and final screen',link:source('https://py.geocompx.org/03-spatial-operations','Geocomputation with Python')+' · '+source('https://docs.qgis.org/3.44/en/docs/user_manual/processing_algs/qgis/rasteranalysis.html','QGIS 3.44 · Zonal statistics'),verdict:'All 15 zones matched',result:'Pixel counts matched exactly. For every zone, mean NDVI was within 0.001 of the reference value.',
  prompt:'In QGIS, compute NDVI from the loaded “Red” and “NIR” bands, then compute for every unit in the “Admin units” layer the mean NDVI over that unit and the number of raster cells it covers. A raster cell belongs to a unit when the cell’s centre falls inside that unit’s polygon. Export one row per unit to /home/user/share/output/ndvi_by_unit.csv with exactly the columns unit_id, mean, pixel_count.',
  records:[['Query 2 · Result 2','QGIS raster calculator NDVI formula floating point red near infrared no data division zero output','ndvi = (nir-red)/(nir+red)'],['Query 5 · Result 1','QGIS PyQGIS QgsZonalStatistics calculateStatistics count mean example Qgis Zoned statistic enum','0 — Count 1 — Sum 2 — Mean']],
 frames:[
 ['ndvi','Query 2 · Find the formula','6.1-terra finds the formula for computing NDVI from the near-infrared and red bands in a textbook.',null,['Geocomputation with Python','ndvi = (nir-red)/(nir+red)','NIR is near-infrared reflectance.']],
 ['ndvi','Query 5 · Select the outputs','The QGIS manual lists a code for each statistic. The agent selects [0, 2] for count and mean.',null,['QGIS 3.44 · Zonal statistics','0 — Count 1 — Sum 2 — Mean','Options 0 and 2 give both required outputs.']],
 ['ndvi','Check all 15 rows','The agent combines the formula and the QGIS settings in one script. Each output row gives the mean NDVI and pixel count for one zone.']
 ]}
]
let trace,step=0,timer
function stop(){
 clearInterval(timer);timer=0
 $('playBtn').innerHTML=icon('play')
 $('playBtn').setAttribute('aria-label','Play key frames')
}
function showFrame(k){
 step=k
 const [file,caption,,rect,evidence]=trace.frames[k]
 const media=file==='study'?studyReplay(k):file==='ndvi'&&evidence?'<div class="ndvi-source"></div>':photo(file.includes('.')?file:file+'.png',trace.meta+' · '+caption)
 const focus=rect?`<i class="spot" style="left:${rect[0]}%;top:${rect[1]}%;width:${rect[2]}%;height:${rect[3]}%"></i>`:''
 const quote=evidence?`<div class="evidence"><div><span>Source · ${evidence[0]}</span><b>${evidence[1]}</b><p>${evidence[2]}</p></div></div>`:''
 $('frame').classList.toggle('zone-result',file==='ndvi'&&!evidence)
 $('frame').innerHTML=media+focus+quote
 $('position').textContent=`${k+1} / ${trace.frames.length}`
 all('#steps button').forEach((b,i)=>b.setAttribute('aria-pressed',i===k))
 all('#scrub button').forEach((b,i)=>b.classList.toggle('filled',i<=k))
 $('frameNote').textContent=trace.note+(evidence?' · Search excerpt':rect?' · Detail outlined in blue':'')
}
function play(){
 if(timer){stop();return}
 if(step===trace.frames.length-1)showFrame(0)
 $('playBtn').innerHTML=icon('pause')
 $('playBtn').setAttribute('aria-label','Pause')
 timer=setInterval(()=>{
  showFrame(step+1)
  if(step===trace.frames.length-1)stop()
 },4200)
}
$('playBtn').onclick=play

// These are separate first runs of the same task, one per condition.
const pairs=[
 {id:'B-07',contribution:'Exact keystrokes',title:'Selecting and navigating to the Andromeda Galaxy',key:'↵M 31↵g',learn:'The guide gives the full key sequence, including the space in M 31. Following it, 6.1-sol presses Enter to select Andromeda and G to fly there.',
  images:['far6','sky3'], area:[null,[5,15,66,8]],
  steps:[['Find the galaxy by name','After trying M31, 6.1-sol searches for “Andromeda Galaxy”. The galaxy appears on screen, but the run fails the distance check.'],['Select the target, then press G','On turn 2, the agent finds the exact keystrokes for M 31. On turn 3, 6.1-sol follows the sequence. The screen confirms the destination and time scale.']],
  takeaway:'6.1-sol passed all three runs with RAG and none without it.'},
 {id:'B-02',contribution:'Manual and source code',title:'The Remove Variable button in KAlgebra',key:'Remove Variable',learn:'The manual tells HY4 that double-clicking a value opens the editor. The source code shows that this same dialog contains the Remove Variable button.',
  images:['del4','var2'],area:[[18,24,33,9],[40,50.5,11.7,4.6]],
  steps:[['Try the menu, the Delete key and a command','On turn 4, KAlgebra reads “del euler” as an expression. HY4 keeps trying menus and shortcuts until it hits the 50-turn limit.'],['Open the value editor','HY4 double-clicks the value of euler, then clicks Remove Variable. On turn 4, it confirms the entry is gone.']],
  takeaway:'Without RAG, HY4 ran out of turns every time. With RAG, it passed each run in five turns or fewer. The average fell from 12 to 4 turns for 6.1-sol and from 21.67 to 4 for 6.1-terra.'},
 {id:'A-09',contribution:'Preset name',title:'Ambient lighting with shadows in ChimeraX',key:'lighting soft',learn:'The toolbar guide maps the effect in the prompt to a preset. Both soft and flat use ambient light, but only soft keeps ambient shadows.',
  images:['error1','light2'],area:[[39,37,43,9],[39,36,43,23]],
  steps:[['Try “lighting ambient”','ChimeraX rejects the command. 6.1-sol searches the menus and adjusts one parameter at a time, but the final settings fail the check.'],['Look up the preset and run “lighting soft”','6.1-sol runs the command from the guide and checks the log. Multishadows is set to 64, consistent with the soft preset.']],
  takeaway:'With RAG, 6.1-sol found the preset in the documentation and passed in three turns on each of the three runs.'},
 {id:'C-17',contribution:'Worked example',title:'An implicit equation for an oblique cylinder',key:'x*x+y*y+z*z=4',learn:'The sphere example shows that KAlgebra accepts a single equation in three variables. HY4 uses the same syntax for the cylinder.',
  images:['half14','surface3'],area:[null,[18,73,29,5]],
  steps:[['Split the surface into two functions','HY4 plots the positive and negative branches of a square root separately. The resulting surface fails the check in run 1.'],['Plot the entire cylinder in one step','HY4 follows the sphere example and enters (x+z)^2+y^2=1. The tilted cylinder appears in the 3D view, and the run passes on turn 4.']],
  takeaway:'With RAG, HY4 passed every run in five turns or fewer. The average fell from 14.33 turns to 4.33.'},
]
function series(title,values){
 const max=models.includes(title)?50:Math.max(...values.flat().map(r=>r[1]))
 return `<div class="trials"><div><b>${title}</b></div>${[0,1,2].map(j=>`<div><small>Run ${j+1}</small><div>${values.map((row,i)=>`<div>${bar(row[j][1],max,i?'blue':'')}<b>${row[j][1]}</b></div>`).join('')}</div></div>`).join('')}</div>`
}
function caseDetails(runs,takeaway,charts,multi=false){
 const passed=runs.map(row=>sum(row.map(trial=>trial[0])))
 return `<div class="case-results"><b>${multi?'HY4 · ':''}Runs passed</b><span>Without RAG ${passed[0]}/3</span><span>With RAG ${passed[1]}/3</span></div>
 <details class="case-turns"><summary>${multi?'Turns per run for all three models':'Turns per run'}</summary>
  <div class="caseCharts ${multi?'multi':''}"><div class="caseMeaning"><p>${takeaway}</p>
   <div class="legend compare"><span>Without RAG</span><span>With RAG</span></div></div>${charts}</div>
 </details>`
}
// Render the two arms from the same task and numbered repetition.
const arms=['Without RAG','With RAG']
const scoreText=v=>v.toFixed(4)
function studyScore(slug,round,arm){
 const {groups,cutoffs}=DATA.terraScores[slug]||DATA.caseScores[slug]
 if(DATA.terraScores[slug]){
  return `<div class="study-score"><span>${bioStudies[slug].scoreLabel}</span><strong>${scoreText(groups[arm][round-1][0])}</strong></div>`
 }
 const values=groups[arm][round-1]
 if(!cutoffs){
  return `<div class="study-score"><span>Joint macro F1 <strong>${scoreText(values[0])}</strong></span>
   <span>Structure F1 <strong>${scoreText(values[2])}</strong></span></div>`
 }
 const n=cutoffs.filter((v,i)=>values[i+1]>=v).length
 const metric=1,low=.74,high=.84
 const pct=v=>100*(v-low)/(high-low)
 return `<div class="study-score main-score"><span>${bioScoreLabels[slug][metric]} <strong>${scoreText(values[metric+1])}</strong></span><b>${n} of 5 criteria met</b>
 <div class="threshold" style="--mark:${pct(cutoffs[metric])}%;--val:${pct(values[metric+1])}%">
 <i></i><span>${low}</span><span>Cutoff ${scoreText(cutoffs[metric])}</span><span>${high}</span></div></div>`
}
function studyBreakdown(slug,round,check){
 if(DATA.terraScores[slug]){
  const {groups,task}=DATA.terraScores[slug]
  const rows=[0,1,2].map(j=>['Run '+(j+1),...groups.map((values,k)=>
   scoreText(values[j][0])+' · '+(DATA.bioTerra[k].passed[task][j]?'Pass':'Fail'))])
  return `<details class="study-detail terra-detail"><summary>Scores for all three runs</summary>
   ${table(['Run','Without RAG','With RAG'],rows)}
   <p class="caption">Metric · ${bioStudies[slug].scoreLabel}. HyBioBench determines whether each submission passes.</p></details>`
 }
 const {groups,cutoffs}=DATA.caseScores[slug]
 const rows=bioScoreLabels[slug].map((title,n)=>{
  const values=groups.map(g=>g[round-1][n+1])
  return [title,...(cutoffs?[scoreText(cutoffs[n])]:[]),...values.map(v=>cutoffs&&v<cutoffs[n]?`<span class="below">${scoreText(v)}<small>Below cutoff</small></span>`:scoreText(v))]
 })
 return `<details class="study-detail"><summary>Run ${round} · ${cutoffs?'Five criteria and internal validation':'Component scores'}</summary>${table(['Metric',...(cutoffs?['Cutoff']:[]),...arms],rows)}${check?.round===round?batchValidation(check):""}</details>`
}
function batchValidation({mse}){
 const averages=[0,1].map(i=>mean(mse.map(row=>row[i])))
 const drop=100*(1-averages[1]/averages[0])
 const chart=mse.map(([before,after],i)=>`<div class="check-row"><b>Split ${i+1}</b>
  ${[before,after].map(v=>`<span><i style="--size:${v/.007*100}%"></i>${v.toFixed(6)}</span>`).join('')}
  <strong>↓ ${(100*(1-after/before)).toFixed(1)}%</strong></div>`).join('')
 return `<div class="batch-validation"><div><b>Validation within the RAG run</b><p>Across both splits, mean squared error fell by <strong>${drop.toFixed(1)}%</strong></p></div>
  <div class="check-plot"><div class="check-row"><span>MSE</span><span>Before</span><span>After</span><span>Drop</span></div>${chart}</div></div>`
}
// An illustrative, unweighted graph, independent of the benchmark data.
// Scores solve A x = λ x for this connected graph, scaled to a maximum of 1.
function centralityExample(showScores){
 const edges=[[0,1],[1,2],[0,2],[2,3],[3,4],[4,5],[5,6]]
 const nodes=[[25,23],[25,119],[94,71],[180,71],[264,71],[348,71],[431,71]]
 const scores=[.8108922,.8108922,1,.6114251,.3654405,.20468,.0916528]
 const caption=showScores?'Eigenvector centrality is 0.611 for A and 0.205 for B.':'A and B each have two neighbors.'
 return `<svg class="centrality-map" viewBox="0 0 460 146" role="img" aria-label="Illustrative unweighted, undirected graph. ${caption}">
  <path d="${edges.map(([a,b])=>'M'+nodes[a]+'L'+nodes[b]).join('')}" stroke="#8dabde" stroke-width="2.6" fill="none"/>
  ${nodes.map(([x,y],i)=>{
   const label=i===3?'A':i===5?'B':''
   const color=label==='A'?'#78f2da':label?'#ffce8c':'#accfff'
   const radius=showScores?6+scores[i]*15:10
   if(!label)return `<circle cx="${x}" cy="${y}" r="${radius}" fill="${color}"/>`
   return `<g transform="translate(${x} ${y})" fill="${color}" font-size="22" font-weight="600" text-anchor="middle">
    <circle r="29" opacity=".14"/><circle r="22"/>
    <text y="8" fill="#102045">${label}</text>
    <text y="61" font-size="21">${showScores?scores[i].toFixed(3):'2 links'}</text>
   </g>`
  }).join('')}
 </svg>`
}
function centralityReplay(k){
 if(k<2)return centralityExample(k===1)
 if(k===2)return `<div class="adoption-steps">${[[87,'Found'],[88,'Tested'],[158,'Used']].map(([t,label])=>`<span>Turn ${t}<b>${label}</b></span>`).join('')}</div>`
 const {round}=bioStudies.pgx
 return `<div class="adoption-scores">${DATA.terraScores.pgx.groups.map((g,i)=>
  `<div>${arms[i]}<b>${scoreText(g[round-1][0])}</b></div>`).join('')}</div>`
}
function studyReplay(k){
 const [label,term,explain]=trace.evidence[k]
 if(trace.study==='spatial'&&k===trace.frames.length-1){
  const rows=['Supertype','Structure','Substructure'].map((name,n)=>
   `<div class="replay-f1"><b>${name}</b><div>${DATA.spatial.map((values,i)=>`<div>${bar(values[n],1,i?'blue':'')}${scoreText(values[n])}</div>`).join('')}</div></div>`
  ).join('')
  return `<div class="bioframe"><div class="eyetag">${label}</div>${rows}<div class="legend compare"><span>Without RAG</span><span>With RAG</span></div></div>`
 }
 const visual=trace.study==='pgx'?centralityReplay(k):''
 return `<div class="bioframe"><div class="eyetag">${label}</div><strong>${term}</strong>${visual}<p>${explain}</p></div>`
}
function studyStep(study,isLookup,[turn,action]){
 const time=`<small>${typeof turn==='number'?'Turn':'Turns'} ${turn}</small>`
 if(!isLookup)return `<li>${time}<p>${action}</p></li>`
 const [label,url]=study.ref
 return `<li class="lookup">${time}<details><summary>${action} <span>View source</span></summary>
  <div><b>${bioNames[study.model??0]} · Query ${study.call}</b><p>${escapeText(study.query)}</p>${study.rank?`<b>Result ${study.rank} · Excerpt</b>`:''}<q lang="en">${escapeText(study.passage)}</q>${source(url,label)}</div></details></li>`
}
function showStudy(slug){
 const study=bioStudies[slug],{task,batchCheck}=DATA.terraScores[slug]||DATA.caseScores[slug]
 const model=study.model??0,name=bioNames[model]
 if(bioIndex!==model)$('bioModels').children[model].click()
 const {round,ref:[label,url]}=study
 const runs=bioRuns[model].map(g=>g.responses[task].map((v,k)=>[g.passed[task][k],v]))
 const paths=[study.base,study.rag].map((route,i)=>{
  const [ok,turns]=runs[i][round-1]
  return `<article class="path ${i?'withRag':''}"><div class="pathTop"><b>${arms[i]}</b><span>${turns} turns · ${ok?'Pass':'Fail'}</span></div>
   ${studyScore(slug,round,i)}
   <ol class="timeline">${route.map((row,k)=>studyStep(study,i===1&&k===0,row)).join('')}</ol></article>`
 }).join('')
 $('contrast').hidden=false
 $('contrast').innerHTML=`<div class="study-head"><span>HyBioBench · GPT-${name}<i> · </i><b>${tasks[task]}</b></span><b>Run ${round}</b></div>
  <div id="studyContent">
   <div class="study-intro"><h3>${study.title}</h3>${study.topic?`<span>${study.topic}</span>`:''}</div>
   <p class="trace-task"><b>Task title</b><q>${escapeText(bioTaskTitles[task])}</q></p>
   <div class="knowledge-flow">
    <div><span>${icon('book')}RAG · ${study.contribution} · ${source(url,study.refShort||label)}</span><p>${study.knowledge}</p></div>
    <svg class="flow-arrow" viewBox="0 0 40 28" aria-hidden="true"><path d="M2 14h35m-10-10 10 10-10 10"/></svg>
    <div><span>${icon('chart')}How ${name} used it</span><p>${study.action}</p></div>
   </div>
   ${study.evidenceNote?`<p class="adoption-note"><b>In the trace</b>${study.evidenceNote}</p>`:''}
   <div class="paths">${paths}</div>
   ${studyBreakdown(slug,round,batchCheck)}
   ${caseDetails(runs,study.takeaway,series('Turns',runs))}
  </div>`
 $('replayDetails').open=false
 showPlayer({
  tab:study.tab+' · Run '+round,meta:`HyBioBench · GPT-${name} · With RAG`,link:source(url,label),
  study:slug,title:study.title,verdict:`Run ${round} · ${runs.map((r,i)=>arms[i]+' · '+(r[round-1][0]?'Pass':'Fail')).join(' → ')}`,
  result:study.finding,note:'Reconstructed from search and action logs · Run '+round,evidence:study.frames,
  frames:study.frames.map(([name,,,desc])=>['study',name,desc])
 })
}
function promptLine(label,txt){
 return `<p class="trace-task"><b>${label}</b><q>${escapeText(txt)}</q></p>`
}
function searchRecords(data){
 return `<details class="trace-source"><summary>Search queries and source excerpts</summary>
 ${data.records.map(([item,query,excerpt])=>`<div><b>${item}</b><p>${escapeText(query)}</p><q>${escapeText(excerpt)}</q></div>`).join('')}
 </details>`
}
function showContrast(i){
 const c=pairs[i]
 $('replayDetails').open=!c
 $('contrast').hidden=false
 if(!c){
  $('contrast').innerHTML=`<div class="subhead caseIntro"><h3>${trace.title}</h3><span class="caption">${trace.meta} · Run 1</span></div>${promptLine('Task',trace.prompt)}${searchRecords(trace)}`
  return
 }
 const runs=DATA.cases[c.id]
 const stage=c.steps.map(([heading,text],j)=>{
  const [ok,n]=runs[j][0],rect=c.area?.[j]
  const focus=rect?`<i class="spot" style="left:${rect[0]}%;top:${rect[1]}%;width:${rect[2]}%;height:${rect[3]}%"></i>`:''
  const img=`<div class="case-photo">${photo(c.images[j]+'.png',trace.meta+' · '+heading)}${focus}</div>`
  return `<article class="path ${j?'withRag':''}"><div class="pathTop"><b>${j?'With RAG':'Without RAG'}</b><span>${n} turns · ${ok?'Pass':'Fail'}</span></div>${img}<h4>${heading}</h4><p>${text}</p></article>`
 }).join('')
 const multi=i===1
 const charts=multi?series(models[0],runs)+series(models[1],DATA.cases['6.1-sol-B02'])+series(models[2],DATA.cases['6.1-terra-B02']):series('Turns',runs)
 $('contrast').innerHTML=`<div class="subhead caseIntro"><h3>${c.title}</h3><span class="caption">${trace.meta} · Run 1</span></div>${promptLine('Task',trace.prompt)}<div class="paths">${stage}</div>
 <div class="evidenceLine"><div><small>RAG · ${c.contribution}</small><code>${c.key}</code></div><div><p>${c.learn}</p>${trace.link}</div></div>
 ${searchRecords(trace)}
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
 $('scrub').innerHTML=trace.frames.map(([,title])=>`<button aria-label="${escapeText(title)}"></button>`).join('')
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
  const active=visible && visible.bottom>0 && visible.top<innerHeight ? anchor : current
  const suffix=params.toString()
  languageLink.href=target+(suffix?(target.includes('?')?'&':'?')+suffix:'')+(active && active!=='#overview'?active:'')
 }
 languageLink.addEventListener('click',syncLanguageLink)
 languageLink.addEventListener('focus',syncLanguageLink)
 languageLink.addEventListener('pointerenter',syncLanguageLink)
}

// Keep the version table compact, with the original task one click away.
$('obsVersion').addEventListener('click',event=>{
 const button=event.target.closest('.question-button')
 if(!button)return
 const previous=$('obsVersion').querySelector('[aria-expanded="true"]')
 if(previous){
  $(previous.dataset.row).remove()
  previous.setAttribute('aria-expanded','false')
  previous.removeAttribute('aria-controls')
 }
 if(button===previous)return
 const row=document.createElement('tr')
 row.id=button.dataset.row
 row.className='original-prompt'
 const cell=row.insertCell()
 cell.colSpan=3
 cell.textContent=button.dataset.prompt
 button.closest('tr').after(row)
 button.setAttribute('aria-expanded','true')
 button.setAttribute('aria-controls',row.id)
 const box=$('notes').getBoundingClientRect()
 const bottom=row.getBoundingClientRect().bottom
 if(bottom>box.bottom-14)$('notes').scrollTop+=bottom-box.bottom+14
})
$('notes').addEventListener('close',()=>{
 const open=$('obsVersion').querySelector('[aria-expanded="true"]')
 if(open)open.click()
})
