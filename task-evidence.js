'use strict'
// Original benchmark instructions and retrieved passages. Both editions quote the same records.
const taskEvidence = (() => {
  const prompts = {
    "Celestia/A-06": "Set the auto magnitude limit at 45 degrees to 9.0 and show labels for stars and open clusters in Celestia.",
    "Celestia/B-07": "Go to the Andromeda Galaxy with time scale set to 6.25x faster in Celestia.",
    "Celestia/B-09": "Approach Pluto and observe sol with time stopped in Celestia.",
    "Celestia/B-11": "Display a complete view of the sun and its eight planets with their orbits shown in Celestia.",
    "Celestia/C-10": "What is the radius, in light-years, of the globular cluster with the largest Distance (ly) value in Celestia's Deep Sky Objects browser? Submit your answer with two decimal places.",
    "ChimeraX/A-09": "Let current lighting to be ambient in ChimeraX.",
    "KAlgebra/C-12": "Plot a curve of all points whose Euclidean distance product from (1, 0) and (-1, 0) is equal to 16 in KAlgebra.",
    "TeXstudio/B-04": "Find the paper named 'A New Method in the Problem of Three Cubes' via Google Scholar and copy its BibTeX to refs.bib, then save refs.bib.",
    "ChimeraX/C-05": "Submit your answer: the number of bonds shown in the base pairs under plain styling.",
    "ChimeraX/D-01": "Detect all clashes with VDW overlap ≥ 0.3Å in ChimeraX.",
    "Celestia/B-05": "Go to the moon of Eris and display its frame axes and direction vector to sun in Celestia.",
    "GrassGIS/C-02": "What is the provincial administrative region corresponding to 35.319°N? Answer the question in local language.",
    "KAlgebra/C-14": "Plot a sphere with diameter 2√2 and origin (0, 0, 0) in KAlgebra.",
    "KAlgebra/C-17": "If the equation of a cylinder directrix is { x^2 + y^2 + z^2 = 1, 2x^2 + 2y^2 + z^2 = 2 } and the direction numbers of its busbar are -1, 0, 1, please plot this cylinder in KAlgebra.",
    "KAlgebra/B-02": "Remove Euler's constant from variables list in KAlgebra.",
    "QGIS/NDVI": "In QGIS, compute NDVI from the loaded “Red” and “NIR” bands, then compute for every unit in the “Admin units” layer the mean NDVI over that unit and the number of raster cells it covers. A raster cell belongs to a unit when the cell’s centre falls inside that unit’s polygon. Export one row per unit to /home/user/share/output/ndvi_by_unit.csv with exactly the columns unit_id, mean, pixel_count."
  }
  const searches = {
    "Celestia/B-07": [
      {
        "call": 2,
        "rank": 1,
        "query": "how to select M31 Andromeda galaxy and go to object in Celestia Qt",
        "excerpt": "For example, pressing ↵M 31↵g takes you to the Andromeda Galaxy (aka M 31), the closest spiral galaxy to the Milky Way."
      }
    ],
    "KAlgebra/B-02": [
      {
        "call": 1,
        "rank": 1,
        "query": "Remove Euler's constant from variables list in KAlgebra.",
        "excerpt": "If you want to edit the value of a variable, you can double click on the current value in the variables list and enter anything you want."
      },
      {
        "call": 2,
        "rank": 2,
        "query": "KAlgebra remove a variable from variables list right click delete",
        "excerpt": "m_removeBtn = m_buttonBox->addButton(i18n(\"Remove Variable\"), QDialogButtonBox::DestructiveRole);"
      }
    ],
    "ChimeraX/A-09": [
      {
        "call": 2,
        "rank": 1,
        "query": "Graphics toolbar ambient lighting button command",
        "excerpt": "ambient lighting and ambient shadows | lighting soft"
      }
    ],
    "KAlgebra/C-17": [
      {
        "call": 3,
        "rank": 3,
        "query": "KAlgebra 3D implicit equation syntax xyz arrow equation parametric surface vector u v accepted examples",
        "excerpt": "The implicit sphere x*x+y*y+z*z=4 produced 2,142 mesh vertices."
      }
    ],
    "QGIS/NDVI": [
      {
        "call": 2,
        "rank": 2,
        "query": "QGIS raster calculator NDVI formula floating point red near infrared no data division zero output",
        "excerpt": "ndvi = (nir-red)/(nir+red)"
      },
      {
        "call": 5,
        "rank": 1,
        "query": "QGIS PyQGIS QgsZonalStatistics calculateStatistics count mean example Qgis Zoned statistic enum",
        "excerpt": "0 — Count 1 — Sum 2 — Mean"
      }
    ]
  }

  const en = document.documentElement.lang === 'en'
  function element(tag, text, className) {
    const node = document.createElement(tag)
    if (className) node.className = className
    if (text) node.textContent = text
    return node
  }

  function showTrace(container, id) {
    const task = element('p', null, 'trace-task')
    const instruction = element('q', prompts[id])
    instruction.lang = 'en'
    task.append(element('b', en ? 'Task' : '英文原题'), instruction)
    container.querySelector('.caseIntro').after(task)

    const details = element('details', null, 'trace-source')
    details.append(element('summary', en ? 'Search queries and source excerpts' : '检索词与原文摘录'))
    for (const {call, rank, query, excerpt} of searches[id]) {
      const label = en
        ? `${call === 1 ? 'Opening query' : 'Query ' + call} · Result ${rank}`
        : `第 ${call} 次检索 · 第 ${rank} 条结果`
      const item = element('div')
      const words = element('p', query)
      const passage = element('q', excerpt)
      words.lang = passage.lang = 'en'
      item.append(element('b', label), words, passage)
      details.append(item)
    }
    // The QGIS replay has no side-by-side comparison.
    const anchor = container.querySelector('.evidenceLine') || task
    anchor.after(details)
  }

  const version = document.getElementById('obsVersion')
  const notes = document.getElementById('notes')
  let openButton
  function collapse() {
    if (!openButton) return
    document.getElementById(openButton.getAttribute('aria-controls')).remove()
    openButton.setAttribute('aria-expanded', 'false')
    openButton.removeAttribute('aria-controls')
    openButton = null
  }
  version.addEventListener('click', event => {
    const button = event.target.closest('.question-button')
    if (!button) return
    const same = openButton === button
    collapse()
    if (same) return

    const id = button.dataset.task
    const row = element('tr', null, 'original-prompt')
    row.id = 'question-' + id.replace('/', '-')
    const cell = row.insertCell()
    cell.colSpan = 3
    cell.lang = 'en'
    cell.textContent = prompts[id]
    button.closest('tr').after(row)
    openButton = button
    button.setAttribute('aria-expanded', 'true')
    button.setAttribute('aria-controls', row.id)
    const overflow = row.getBoundingClientRect().bottom - notes.getBoundingClientRect().bottom + 14
    if (overflow > 0) notes.scrollTop += overflow
  })
  notes.addEventListener('close', collapse)

  return {showTrace}
})()
