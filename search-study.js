// ScienceBoard-Verified, 6.1-terra. Each row covers the same 168 tasks per run.
// Entries are [passes after format review, total turns, retrieval turns].
// Only the reviewed aggregates belong in the public site.
;(() => {
  const root = document.getElementById('search-vs-recall')
  if (!root) return
  const en = document.documentElement.lang === 'en'
  const names = en ? ['No retrieval', 'Live search', 'Offline retrieval'] : ['无检索', '在线搜索', '离线检索']
  // Both historical arms use the reviewed main-table runs. Each offline attempt
  // includes one automatic lookup that does not consume an agent turn.
  const baseline = DATA.science['6.1-terra'].All
  const offline = DATA.science['6.1-terra+rag'].All
  const taskCount = baseline.tasks
  function mainRuns(group, automaticPerAttempt) {
    return group.passes.map((passed, i) => [
      passed, group.steps[i], group.searches[i] - automaticPerAttempt * group.tasks
    ])
  }
  const liveSearch = [[143,1921,450], [142,1917,431], [142,1945,444]]
  const trials = [mainRuns(baseline, 0), liveSearch, mainRuns(offline, 1)]
  const runs = trials[0].length
  const fmt = x => x.toFixed(2)
  const signed = x => (x > 0 ? '+' : x < 0 ? '−' : '') + fmt(Math.abs(x))
  const get = id => document.getElementById(id)
  const buttons = Array.from(root.querySelectorAll('#sourceRuns button'))
  const sumRuns = values => values.reduce((a,b) => a.map((x,i) => x + b[i]))
  const runLabel = i => en ? 'Run ' + i : '第 ' + i + ' 轮'
  // Keep both axes fixed when switching runs. Pass rates are plotted as
  // percentage-point differences versus the baseline in the selected run.
  const width = x => 'width:' + x.toFixed(5) + '%'
  function draw(run) {
    const n = taskCount * (run ? 1 : runs)
    const rows = trials.map(values => run ? values[run-1] : sumRuns(values))
    const labels = [en ? 'All runs' : '三轮合计', ...trials[0].map((_,i) => runLabel(i+1))]
    buttons.forEach((b,i) => b.setAttribute('aria-pressed', String(run === i)))
    get('sourceN').textContent = labels[run] + ' · ' + (en ? n+' attempts per condition' : '每组 '+n+' 次尝试')
    get('sourceRates').innerHTML = rows.map(([passes],i) => {
      const pp = 100 * (passes-rows[0][0]) / n
      const delta = i ? signed(pp)+' pp' : (en ? 'Baseline' : '基线')
      const start = 40 + Math.min(0,pp) * 20
      return '<div class="study-row arm-'+i+'"><div class="study-key">'+names[i]+'<small>'+passes+' / '+n+'</small></div>'+
        '<strong>'+fmt(100*passes/n)+'%</strong><div class="study-scale" aria-hidden="true"><i style="left:'+start+'%;'+width(Math.abs(pp)*20)+'"></i></div>'+
        '<span class="study-change">'+delta+'</span></div>'
    }).join('')
    get('sourceTurns').innerHTML = rows.map(([,total,lookups],i) => {
      const other = total - lookups
      const label = (en ? 'Other turns ' : '操作与作答 ') + fmt(other/n) + (en ? ', agent-initiated lookups ' : '，主动检索 ') + fmt(lookups/n)
      const execution = '<span style="'+width(100*other/n/12)+'">'+fmt(other/n)+'</span>'
      const search = lookups ? '<span>'+fmt(lookups/n)+'</span>' : ''
      const searchWidth = (100*lookups/n/12).toFixed(5)+'%'
      return '<div class="study-row arm-'+i+'"><span class="study-key">'+names[i]+'</span><div class="study-stack" style="--lookup-width:'+searchWidth+'" role="img" aria-label="'+label+'">'+execution+search+'</div><strong>'+fmt(total/n)+'</strong></div>'
    }).join('')
    const count = rows[2][0] - rows[1][0]
    const rate = signed(count*100/n)
    const diff = fmt((rows[1][1]-rows[2][1])/n)
    get('sourceContrast').innerHTML = en
      ? 'With offline retrieval, the agent <b>passed '+count+' more times</b> <span>('+rate+' pp)</span> than with live search and averaged <b>'+diff+' fewer turns per attempt</b>.'
      : '与在线搜索相比，离线检索组<b>多通过 '+count+' 次</b>（通过率 <span>'+rate+' pp</span>），每次尝试平均<b>少用 '+diff+' 回合</b>。'
  }
  buttons.forEach((b,i) => b.addEventListener('click', () => draw(i)))
  draw(0)

  const summary = get('sourceMiniPlot')
  const runRows = trials[0].map(([base],i) => {
    const web = trials[1][i][0] - base
    const gain = trials[2][i][0] - base
    return '<div class="study-mini-row"><span>'+runLabel(i+1)+'</span><div class="study-mini-left"><b>−'+Math.abs(web)+'</b>'+
      '<i style="'+width(-web*18)+'"></i></div><div class="study-mini-right"><i style="'+width(gain*18)+'"></i><b>+'+gain+'</b></div></div>'
  })
  summary.innerHTML = runRows.join('')

  // Round 2, observations before actions 5 and 16. The offline run ended at 5.
  const frames = [
    ['sphere-web-05.png', en ? 'Turn 5 · KAlgebra rejected the formula' : '第 5 回合 · 软件报错，没能画出球面'],
    ['sphere-web-16.png', en ? 'Turn 16 · The sphere appeared but the equation failed the check' : '第 16 回合 · 画出了球面，但方程未通过检查'],
    ['sphere-library-05.png', en ? 'Turn 5 · The sphere appeared and the equation passed the check' : '第 5 回合 · 画出完整球面，方程通过检查']
  ]
  function setFrame(id, index) {
    const target = get(id)
    const [file,caption] = frames[index]
    target.querySelector('div').innerHTML = photo(file, names[index===2 ? 2 : 1] + ' · ' + runLabel(2) + ' · ' + caption)
    target.querySelector('figcaption').textContent = caption
  }
  const timeButtons = Array.from(get('sphereFrames').querySelectorAll('button'))
  timeButtons.forEach((b,i) => b.addEventListener('click', () => {
    timeButtons.forEach((el,j) => el.setAttribute('aria-pressed', String(i===j)))
    setFrame('sphereWeb', i)
  }))
  setFrame('sphereWeb', 0)
  setFrame('sphereLocal', 2)
})()
