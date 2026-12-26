// English source excerpts and the shared benchmark measurements.
const DATA = {
 "library": [
  [
   "Celestia",
   1027,
   12579,
   "Object catalogs, navigation controls and astronomy texts"
  ],
  [
   "ChimeraX",
   315,
   2238,
   "Command reference and illustrated molecular graphics tutorials"
  ],
  [
   "GRASS GIS",
   1063,
   14540,
   "Module manuals, spatial analysis tutorials and sampling examples"
  ],
  [
   "KAlgebra",
   793,
   18350,
   "Calculator documentation, mathematics texts and matrix examples"
  ],
  [
   "Lean",
   6315,
   73703,
   "Language reference, mathlib documentation and theorem proving"
  ],
  [
   "TeXstudio",
   786,
   16966,
   "Editor documentation, LaTeX reference and typesetting templates"
  ]
 ],
 "catalog": {
  "counts": {
   "documents_by_library": 61941,
   "cards_by_library": 546035,
   "distinct_card_ids": 213724,
   "cases": 12,
   "images": 2
  },
  "collections": [
   {
    "name": "ScienceBoard",
    "release": "2026-12-10",
    "documents": 10299,
    "searchable_cards": 138376,
    "distinct_card_ids": 138376
   },
   {
    "name": "HyBioBench",
    "release": "2026-12-16",
    "documents": 51642,
    "searchable_cards": 407659,
    "distinct_card_ids": 75348
   }
  ],
  "cases": [
   {
    "id": "celestia",
    "collection": "ScienceBoard",
    "label_zh": "Celestia",
    "documents": 1027,
    "searchable_cards": 12579,
    "question_zh": "Which key takes me to the selected galaxy?",
    "answer_zh": "Press G to travel to the galaxy. Use C to center it in the current view.",
    "why_zh": "The controls distinguish moving the observer from changing the viewing direction.",
    "viewer": {
     "question_zh": "Which key takes me to the selected galaxy?",
     "search": {
      "query": "Goto selected object keyboard",
      "rank": 1,
      "total": 13
     },
     "steps": [
      {
       "file": "lib-celestia-1.jpg",
       "caption_zh": "“Goto selected object keyboard” returned 13 results. The example uses result 1.",
       "label_zh": "Results"
      },
      {
       "file": "lib-celestia-2.jpg",
       "caption_zh": "The keyboard reference lists separate controls for Center and Goto.",
       "label_zh": "Card"
      },
      {
       "file": "lib-celestia-3.jpg",
       "caption_zh": "Lines 30 and 31 pair C with Center and G with Goto.",
       "label_zh": "Source"
      }
     ],
     "sameCard": true
    },
    "card": {
     "lead_zh": "Press `G` to travel to the galaxy. Use `C` to center it in the current view.",
     "blocks": [
      {
       "type": "fields",
       "style": "keys",
       "rows": [
        [
         "G",
         "Move the observer to the selected object."
        ],
        [
         "C",
         "Center the object while staying in place."
        ]
       ]
      }
     ]
    },
    "source": {
     "label_zh": "Celestia 1.6.4 controls",
     "display_url": "https://github.com/CelestiaProject/Celestia/blob/1.6.4/controls.txt#L30-L31",
     "location_zh": "lines 30–31",
     "work": "Celestia 1.6.4",
     "section": "Keyboard and mouse controls",
     "kind": "document",
     "interpretation_zh": "Center changes where the observer looks. Goto also changes the observer’s position.",
     "blocks": [
      {
       "type": "source_fields",
       "rows": [
        [
         "C",
         "Center on selected object"
        ],
        [
         "G",
         "Goto selected object"
        ]
       ],
       "mark": "Goto selected object"
      }
     ]
    }
   },
   {
    "id": "chimerax",
    "collection": "ScienceBoard",
    "label_zh": "ChimeraX",
    "documents": 315,
    "searchable_cards": 2238,
    "question_zh": "Which ambient lighting preset preserves shadows?",
    "answer_zh": "Use lighting soft to retain ambient shadows. Both presets use only ambient light.",
    "why_zh": "The presets differ in how they render shadows.",
    "viewer": {
     "question_zh": "Which ambient lighting preset preserves shadows?",
     "search": {
      "query": "lighting soft",
      "rank": 2,
      "total": 7
     },
     "steps": [
      {
       "file": "lib-chimerax-1.jpg",
       "caption_zh": "“lighting soft” returned 7 results. The example uses result 2.",
       "label_zh": "Results"
      },
      {
       "file": "lib-chimerax-2.jpg",
       "caption_zh": "The soft preset computes ambient shadows from 64 directions.",
       "label_zh": "Card"
      },
      {
       "file": "lib-chimerax-3.jpg",
       "caption_zh": "Compare the toolbar icons for the soft and flat presets.",
       "label_zh": "Source"
      }
     ],
     "sameCard": true
    },
    "card": {
     "lead_zh": "Use `lighting soft` to retain ambient shadows. Both presets use only ambient light.",
     "blocks": [
      {
       "type": "fields",
       "style": "commands",
       "rows": [
        [
         "lighting soft",
         "Ambient shadows from 64 directions."
        ],
        [
         "lighting flat",
         "No shadows."
        ]
       ]
      }
     ]
    },
    "source": {
     "label_zh": "ChimeraX 1.9 lighting reference",
     "display_url": "https://github.com/RBVI/ChimeraX/blob/7048c533bbbb5abe674c625e5ad248a87f8d21b8/docs/user/commands/lighting.html#L90-L110",
     "location_zh": "soft and flat",
     "work": "ChimeraX 1.9 · lighting",
     "section": "Lighting presets",
     "kind": "document",
     "interpretation_zh": "The shadow beneath the cube in the soft icon distinguishes the two toolbar buttons.",
     "blocks": [
      {
       "type": "quote",
       "text": "soft – ambient lighting only, ambient shadowing from 64 directions",
       "mark": "ambient shadowing from 64 directions"
      },
      {
       "type": "quote",
       "text": "flat – ambient lighting only, no shadows",
       "mark": "no shadows"
      }
     ],
     "figures": [
      {
       "file": "lib-chimerax-softlight.png",
       "name": "soft",
       "alt_zh": "Soft lighting icon with a shadow under the cube"
      },
      {
       "file": "lib-chimerax-flat.png",
       "name": "flat",
       "alt_zh": "Flat lighting icon with no shadow under the cube"
      }
     ]
    }
   },
   {
    "id": "grass-gis",
    "collection": "ScienceBoard",
    "label_zh": "GRASS GIS",
    "documents": 1063,
    "searchable_cards": 14540,
    "question_zh": "How do I add a text field to a vector attribute table?",
    "answer_zh": "Use v.db.addcolumn with the map name and a SQL column definition.",
    "why_zh": "A single field definition is enough for this example.",
    "viewer": {
     "question_zh": "How do I add a text field to a vector attribute table?",
     "search": {
      "query": "v.db.addcolumn myroads",
      "rank": 1,
      "total": 3
     },
     "steps": [
      {
       "file": "lib-grass-gis-1.jpg",
       "caption_zh": "“v.db.addcolumn myroads” returned 3 results. The example uses result 1.",
       "label_zh": "Results"
      },
      {
       "file": "lib-grass-gis-2.jpg",
       "caption_zh": "The field definition myname varchar(15) sets the column name and length.",
       "label_zh": "Card"
      },
      {
       "file": "lib-grass-gis-3.jpg",
       "caption_zh": "In the two-column example, the text field follows the comma.",
       "label_zh": "Source"
      }
     ],
     "sameCard": true
    },
    "card": {
     "lead_zh": "Use `v.db.addcolumn` with the map name and a SQL column definition.",
     "blocks": [
      {
       "type": "code",
       "label": "One-column adaptation",
       "text": "v.db.addcolumn myroads columns=\"myname varchar(15)\"",
       "mark": "myname varchar(15)"
      },
      {
       "type": "fields",
       "style": "commands",
       "rows": [
        [
         "myroads",
         "Vector map to update."
        ],
        [
         "myname",
         "Name of the new field."
        ],
        [
         "varchar(15)",
         "Text of up to 15 characters."
        ]
       ]
      }
     ]
    },
    "source": {
     "label_zh": "GRASS GIS 8.4.1 manual",
     "display_url": "https://grass.osgeo.org/grass84/manuals/v.db.addcolumn.html#examples",
     "location_zh": "Adding two columns",
     "work": "GRASS GIS 8.4.1 · v.db.addcolumn",
     "section": "Examples · Adding two columns",
     "kind": "document",
     "interpretation_zh": "The manual adds slope and myname together. The card keeps only the text column.",
     "blocks": [
      {
       "type": "code",
       "label": "Manual example",
       "text": "g.copy vect=roadsmajor,myroads\nv.db.addcolumn myroads columns=\"slope double precision,myname varchar(15)\"\nv.info -c myroads",
       "mark": "myname varchar(15)"
      }
     ]
    }
   },
   {
    "id": "kalgebra",
    "collection": "ScienceBoard",
    "label_zh": "KAlgebra",
    "documents": 793,
    "searchable_cards": 18350,
    "question_zh": "How can I evaluate a 2 × 2 determinant in KAlgebra?",
    "answer_zh": "Define the rows with matrixrow, then use the four entries to calculate the determinant.",
    "why_zh": "The calculator transcript preserves both the inputs and the returned values.",
    "viewer": {
     "question_zh": "How can I evaluate a 2 × 2 determinant in KAlgebra?",
     "search": {
      "query": "matrixrow determinant",
      "rank": 1,
      "total": 4
     },
     "steps": [
      {
       "file": "lib-kalgebra-1.jpg",
       "caption_zh": "“matrixrow determinant” returned 4 results. The example uses result 1.",
       "label_zh": "Results"
      },
      {
       "file": "lib-kalgebra-2.jpg",
       "caption_zh": "The example constructs a matrix row by row and multiplies the diagonal entries.",
       "label_zh": "Card"
      },
      {
       "file": "lib-kalgebra-3.jpg",
       "caption_zh": "The calculator transcript ends with Result: -2.",
       "label_zh": "Source"
      }
     ],
     "sameCard": true
    },
    "card": {
     "lead_zh": "Define the rows with `matrixrow`, then use the four entries to calculate the determinant.",
     "blocks": [
      {
       "type": "code",
       "label": "1. Define matrix m",
       "text": "m:=matrix{matrixrow{1,2},matrixrow{3,4}}",
       "mark": ""
      },
      {
       "type": "code",
       "label": "2. Evaluate the determinant",
       "text": "m[1][1]*m[2][2]-m[1][2]*m[2][1]",
       "mark": ""
      },
      {
       "type": "matrix",
       "rows": [
        [
         "1",
         "2"
        ],
        [
         "3",
         "4"
        ]
       ],
       "expression": "1 × 4 − 2 × 3 = −2"
      }
     ]
    },
    "source": {
     "label_zh": "KAlgebra-kai 1.0 calculator session",
     "display_url": null,
     "location_zh": "recorded output",
     "work": "KAlgebra-kai 1.0",
     "section": "Determinant of a 2 by 2 matrix",
     "kind": "runtime_example",
     "interpretation_zh": "The diagonal products are 4 and 6. The calculator returns their difference, −2.",
     "blocks": [
      {
       "type": "code",
       "label": "Calculator transcript",
       "text": "m:=matrix{matrixrow{1,2},matrixrow{3,4}}\nResult: matrix { matrixrow { 1, 2 }, matrixrow { 3, 4 } }\nm[1][1]*m[2][2]-m[1][2]*m[2][1]\nResult: -2",
       "mark": "Result: -2"
      }
     ],
     "related_code_url": "https://github.com/ShiinaHiiragi/kalgebra/blob/a7bad22db1b31121ae89b0d175f389aee04efdd0/src/consolemodel.cpp"
    }
   },
   {
    "id": "lean",
    "collection": "ScienceBoard",
    "label_zh": "Lean",
    "documents": 6315,
    "searchable_cards": 73703,
    "question_zh": "Which theorem shows that the image of a connected set is connected?",
    "answer_zh": "Apply IsConnected.image. Continuity on the set itself suffices.",
    "why_zh": "The theorem signature states exactly which hypotheses the proof needs.",
    "viewer": {
     "question_zh": "Which theorem shows that the image of a connected set is connected?",
     "search": {
      "query": "image connected set ContinuousOn",
      "rank": 2,
      "total": 32
     },
     "steps": [
      {
       "file": "lib-lean-1.jpg",
       "caption_zh": "“image connected set ContinuousOn” returned 32 results. The example uses result 2.",
       "label_zh": "Results"
      },
      {
       "file": "lib-lean-2.jpg",
       "caption_zh": "The search result names the theorem IsConnected.image.",
       "label_zh": "Card"
      },
      {
       "file": "lib-lean-3.jpg",
       "caption_zh": "Lines 296–299 give the hypotheses and conclusion in mathlib.",
       "label_zh": "Source"
      }
     ],
     "sameCard": true
    },
    "card": {
     "lead_zh": "Apply `IsConnected.image`. Continuity on the set itself suffices.",
     "blocks": [
      {
       "type": "fields",
       "style": "commands",
       "rows": [
        [
         "IsConnected s",
         "The set s is connected."
        ],
        [
         "ContinuousOn f s",
         "The function f is continuous on s."
        ]
       ]
      },
      {
       "type": "code",
       "label": "Conclusion",
       "text": "IsConnected (f '' s)",
       "mark": ""
      }
     ]
    },
    "source": {
     "label_zh": "Lean 4.14.0 · mathlib",
     "display_url": "https://github.com/leanprover-community/mathlib4/blob/4bbdccd9c5f862bf90ff12f0a9e2c8be032b9a84/Mathlib/Topology/Connected/Basic.lean#L296-L299",
     "location_zh": "lines 296–299",
     "work": "Lean 4.14.0 · mathlib",
     "section": "Mathlib.Topology.Connected.Basic",
     "kind": "source_code",
     "interpretation_zh": "H supplies connectedness and hf supplies continuity on s. The conclusion is that the image of s under f is connected.",
     "blocks": [
      {
       "type": "code",
       "label": "Lean source",
       "text": "/-- The image of a connected set is connected as well. -/\nprotected theorem IsConnected.image [TopologicalSpace β] {s : Set α} (H : IsConnected s) (f : α → β)\n    (hf : ContinuousOn f s) : IsConnected (f '' s) :=\n  ⟨image_nonempty.mpr H.nonempty, H.isPreconnected.image f hf⟩",
       "mark": "IsConnected.image"
      }
     ]
    }
   },
   {
    "id": "texstudio",
    "collection": "ScienceBoard",
    "label_zh": "TeXstudio",
    "documents": 786,
    "searchable_cards": 16966,
    "question_zh": "How do I center a heading across two columns?",
    "answer_zh": "Use \\multicolumn with 2 for the span and c for centered alignment.",
    "why_zh": "The Name heading spans the two columns that hold the surname and given name.",
    "viewer": {
     "question_zh": "How do I center a heading across two columns?",
     "search": {
      "query": "multicolumn numcols",
      "rank": 2,
      "total": 6
     },
     "steps": [
      {
       "file": "lib-texstudio-1.jpg",
       "caption_zh": "“multicolumn numcols” returned 6 results. The example uses result 2.",
       "label_zh": "Results"
      },
      {
       "file": "lib-texstudio-2.jpg",
       "caption_zh": "The first argument of \\multicolumn sets the number of columns to span.",
       "label_zh": "Card"
      },
      {
       "file": "lib-texstudio-3.jpg",
       "caption_zh": "The sample table centers Name over the two name fields.",
       "label_zh": "Source"
      }
     ],
     "sameCard": true
    },
    "card": {
     "lead_zh": "Use `\\multicolumn` with `2` for the span and `c` for centered alignment.",
     "blocks": [
      {
       "type": "code",
       "label": "LaTeX",
       "text": "\\multicolumn{2}{c}{\\textit{Name}}",
       "mark": "{2}{c}"
      },
      {
       "type": "tabular",
       "headers": [
        "ID",
        "Name",
        "Age"
       ],
       "values": [
        "978-0-393-03701-2",
        "O’Brian",
        "Patrick",
        "55"
       ]
      }
     ]
    },
    "source": {
     "label_zh": "LaTeX2e reference · §8.23.1",
     "display_url": "https://latexref.xyz/dev/latex2e.html#g_t_005cmulticolumn",
     "location_zh": "table heading example",
     "work": "LaTeX2e: An unofficial reference manual",
     "section": "§8.23.1 · \\multicolumn",
     "kind": "document",
     "interpretation_zh": "The Name heading spans columns two and three. The inner \\textit command sets it in italics.",
     "blocks": [
      {
       "type": "code",
       "label": "Reference example",
       "text": "\\begin{tabular}{lccl}\n  \\textit{ID}       &\\multicolumn{2}{c}{\\textit{Name}} &\\textit{Age} \\\\\n  \\hline\n  978-0-393-03701-2 &O'Brian &Patrick                  &55           \\\\\n  ...\n\\end{tabular}",
       "mark": "\\multicolumn{2}{c}{\\textit{Name}}"
      }
     ]
    }
   },
   {
    "id": "clinical-medical-genetics",
    "collection": "HyBioBench",
    "label_zh": "Clinical genetics",
    "documents": 7757,
    "searchable_cards": 62607,
    "question_zh": "Can tumor testing replace testing for inherited cancer risk?",
    "answer_zh": "According to the National Cancer Institute, tumor testing can reveal inherited changes but cannot replace testing for inherited cancer risk.",
    "why_zh": "These tests answer different questions.",
    "viewer": {
     "question_zh": "Can tumor testing replace testing for inherited cancer risk?",
     "search": {
      "query": "tumor genetic testing",
      "rank": 1,
      "total": 6
     },
     "steps": [
      {
       "file": "lib-clinical-medical-genetics-1.jpg",
       "caption_zh": "“tumor genetic testing” returned 6 results. The example uses result 1.",
       "label_zh": "Results"
      },
      {
       "file": "lib-clinical-medical-genetics-2.jpg",
       "caption_zh": "The NCI distinguishes tumor testing from testing for inherited cancer risk.",
       "label_zh": "Card"
      },
      {
       "file": "lib-clinical-medical-genetics-3.jpg",
       "caption_zh": "The passage explains the limits of tumor testing.",
       "label_zh": "Source"
      }
     ],
     "sameCard": true
    },
    "card": {
     "lead_zh": "According to the National Cancer Institute, tumor testing can reveal inherited changes but cannot replace testing for inherited cancer risk.",
     "blocks": [
      {
       "type": "fields",
       "style": "plain",
       "rows": [
        [
         "Tumor testing",
         "What genetic changes are present in the tumor?"
        ],
        [
         "Inherited risk",
         "Does the person carry an inherited variant associated with cancer risk?"
        ]
       ]
      }
     ]
    },
    "source": {
     "label_zh": "National Cancer Institute",
     "display_url": "https://www.cancer.gov/about-cancer/causes-prevention/genetics/genetic-testing-fact-sheet",
     "location_zh": "archived line 82",
     "work": "National Cancer Institute",
     "section": "Genetic Testing for Inherited Cancer Risk",
     "kind": "document",
     "interpretation_zh": "“It” refers to tumor genetic testing. The passage distinguishes a possible incidental finding from a test for inherited risk.",
     "blocks": [
      {
       "type": "quote",
       "text": "It can sometimes detect inherited changes as well, but it does not replace testing for inherited cancer risk.",
       "mark": "does not replace testing for inherited cancer risk"
      }
     ]
    }
   },
   {
    "id": "drug-discovery-admet",
    "collection": "HyBioBench",
    "label_zh": "Drug discovery & ADMET",
    "documents": 9010,
    "searchable_cards": 71601,
    "question_zh": "How much of the original 500 mg remains after two half-lives?",
    "answer_zh": "In the OpenStax example, the half-life is four hours. After eight hours, 125 mg remains.",
    "why_zh": "Two successive halvings leave one quarter of the original amount.",
    "viewer": {
     "question_zh": "How much remains after two half-lives in the textbook example?",
     "search": {
      "query": "half life pharmacokinetics",
      "rank": 1,
      "total": 5
     },
     "steps": [
      {
       "file": "lib-drug-discovery-admet-1.jpg",
       "caption_zh": "“half life pharmacokinetics” returned 5 results. The example uses result 1.",
       "label_zh": "Results"
      },
      {
       "file": "lib-drug-discovery-admet-2.jpg",
       "caption_zh": "The example starts with 500 mg and a half-life of four hours.",
       "label_zh": "Card"
      },
      {
       "file": "lib-drug-discovery-admet-3.jpg",
       "caption_zh": "The textbook gives the amounts remaining after four and eight hours.",
       "label_zh": "Source"
      }
     ],
     "sameCard": true
    },
    "card": {
     "lead_zh": "In the OpenStax example, the half-life is four hours. After eight hours, 125 mg remains.",
     "blocks": [
      {
       "type": "amounts",
       "rows": [
        [
         "Start",
         500
        ],
        [
         "4 hours",
         250
        ],
        [
         "8 hours",
         125
        ]
       ]
      }
     ]
    },
    "source": {
     "label_zh": "OpenStax · Pharmacology for Nurses, §2.2",
     "display_url": "https://openstax.org/books/pharmacology/pages/2-2-pharmacokinetics-and-pharmacodynamics",
     "location_zh": "archived line 72",
     "work": "OpenStax · Pharmacology for Nurses",
     "section": "2.2 Pharmacokinetics and Pharmacodynamics · Half-Life",
     "kind": "document",
     "interpretation_zh": "Four hours is one half-life in this example. The amount falls from 500 mg to 250 mg, then to 125 mg.",
     "blocks": [
      {
       "type": "quote",
       "text": "a 500 mg tablet with a half-life of 4 hours",
       "mark": "half-life of 4 hours"
      },
      {
       "type": "quote",
       "text": "Eight hours following administration, the amount remaining will be 125 mg.",
       "mark": "125 mg"
      }
     ]
    }
   },
   {
    "id": "microbiology-amr",
    "collection": "HyBioBench",
    "label_zh": "Microbiology & AMR",
    "documents": 8416,
    "searchable_cards": 66344,
    "question_zh": "What does “resistant” describe in antimicrobial resistance?",
    "answer_zh": "The CDC uses “resistant” to describe the germs causing an infection.",
    "why_zh": "The CDC definition identifies the organism that develops resistance.",
    "viewer": {
     "question_zh": "Does resistance develop in people or in germs?",
     "search": {
      "query": "antimicrobial resistance defeat drugs",
      "rank": 1,
      "total": 4
     },
     "steps": [
      {
       "file": "lib-microbiology-amr-1.jpg",
       "caption_zh": "“antimicrobial resistance defeat drugs” returned 4 results. The example uses result 1.",
       "label_zh": "Results"
      },
      {
       "file": "lib-microbiology-amr-2.jpg",
       "caption_zh": "The CDC’s definition identifies germs as the subject.",
       "label_zh": "Card"
      },
      {
       "file": "lib-microbiology-amr-3.jpg",
       "caption_zh": "The first key point in the CDC overview defines antimicrobial resistance.",
       "label_zh": "Source"
      }
     ],
     "sameCard": false
    },
    "card": {
     "lead_zh": "The CDC uses “resistant” to describe the germs causing an infection.",
     "blocks": [
      {
       "type": "fields",
       "style": "plain",
       "rows": [
        [
         "Germs",
         "A drug that once worked against them may lose its effect."
        ],
        [
         "Patients",
         "Infections caused by resistant germs can be harder to treat."
        ]
       ]
      }
     ]
    },
    "source": {
     "label_zh": "Centers for Disease Control and Prevention",
     "display_url": "https://www.cdc.gov/antimicrobial-resistance/about/index.html#cdc_health_safety_special_topic_types-5-things-to-know",
     "location_zh": "archived lines 69–70",
     "work": "Centers for Disease Control and Prevention",
     "section": "About Antimicrobial Resistance · 5 things to know",
     "kind": "document",
     "interpretation_zh": "The first passage clarifies who or what can be resistant. The second describes the implications for treatment.",
     "blocks": [
      {
       "type": "quote",
       "text": "It does NOT mean your body is resistant to antibiotics or antifungals.",
       "mark": "does NOT mean your body is resistant"
      },
      {
       "type": "quote",
       "text": "Infections caused by resistant germs are difficult—sometimes impossible—to treat.",
       "mark": "resistant germs"
      }
     ]
    }
   },
   {
    "id": "protein-structure-interactions",
    "collection": "HyBioBench",
    "label_zh": "Protein structure & interactions",
    "documents": 8670,
    "searchable_cards": 68450,
    "question_zh": "Which PDBx/mmCIF fields store an atom’s Cartesian coordinates?",
    "answer_zh": "Read the three Cartn_ fields in the _atom_site category. The first atom in the wwPDB example has these coordinates.",
    "why_zh": "The field names identify the axes even when column positions vary.",
    "viewer": {
     "question_zh": "Where does PDBx/mmCIF store atomic coordinates?",
     "search": {
      "query": "PDBx mmCIF atom records",
      "rank": 1,
      "total": 22
     },
     "steps": [
      {
       "file": "lib-protein-structure-interactions-1.jpg",
       "caption_zh": "“PDBx mmCIF atom records” returned 22 results. The example uses result 1.",
       "label_zh": "Results"
      },
      {
       "file": "lib-protein-structure-interactions-2.jpg",
       "caption_zh": "The FAQ places coordinate records in the ATOM_SITE category.",
       "label_zh": "Card"
      },
      {
       "file": "lib-protein-structure-interactions-3.jpg",
       "caption_zh": "The PDBx/mmCIF FAQ describes where atomic coordinates are stored.",
       "label_zh": "Source"
      }
     ],
     "sameCard": false
    },
    "card": {
     "lead_zh": "Read the three `Cartn_` fields in the `_atom_site` category. The first atom in the wwPDB example has these coordinates.",
     "blocks": [
      {
       "type": "fields",
       "style": "commands",
       "rows": [
        [
         "_atom_site.Cartn_x",
         "x = 6.204"
        ],
        [
         "_atom_site.Cartn_y",
         "y = 16.869"
        ],
        [
         "_atom_site.Cartn_z",
         "z = 4.854"
        ]
       ]
      }
     ]
    },
    "source": {
     "label_zh": "wwPDB · PDBx/mmCIF FAQ",
     "display_url": "https://mmcif.wwpdb.org/docs/faqs/pdbx-mmcif-faq-general.html",
     "location_zh": "archived lines 57–59 and 73",
     "work": "wwPDB",
     "section": "PDBx/mmCIF General FAQ",
     "kind": "document",
     "interpretation_zh": "Columns 11–13 hold the x, y and z coordinates in this example. Check the field names for the order in each file.",
     "blocks": [
      {
       "type": "code",
       "label": "Coordinate fields",
       "text": "_atom_site.Cartn_x\n_atom_site.Cartn_y\n_atom_site.Cartn_z",
       "mark": ""
      },
      {
       "type": "code",
       "label": "First atom record",
       "text": "ATOM   1    N  N   . VAL A 1 1   ? 6.204   16.869  4.854   1.00 49.05 ? ? ? ? ? ? 1   VAL A N   1",
       "mark": "6.204   16.869  4.854"
      }
     ]
    }
   },
   {
    "id": "single-cell-spatial-omics",
    "collection": "HyBioBench",
    "label_zh": "Single-cell & spatial omics",
    "documents": 9027,
    "searchable_cards": 69464,
    "question_zh": "Which file maps barcodes to positions on a slide?",
    "answer_zh": "The EMBL-EBI metadata guide lists a barcode coordinates file and gives an example filename.",
    "why_zh": "The metadata table distinguishes an example from a submission requirement.",
    "viewer": {
     "question_zh": "Which file maps barcodes to positions on a slide?",
     "search": {
      "query": "barcode spatial coordinates",
      "rank": 1,
      "total": 3
     },
     "steps": [
      {
       "file": "lib-single-cell-spatial-omics-1.jpg",
       "caption_zh": "“barcode spatial coordinates” returned 3 results. The example uses result 1.",
       "label_zh": "Results"
      },
      {
       "file": "lib-single-cell-spatial-omics-2.jpg",
       "caption_zh": "The metadata table pairs barcodes with their spatial coordinates on the slide.",
       "label_zh": "Card"
      },
      {
       "file": "lib-single-cell-spatial-omics-3.jpg",
       "caption_zh": "The Barcode coordinates row gives an example filename and marks the file as optional for sequencing-based ST.",
       "label_zh": "Source"
      }
     ],
     "sameCard": true
    },
    "card": {
     "lead_zh": "The EMBL-EBI metadata guide lists a barcode coordinates file and gives an example filename.",
     "blocks": [
      {
       "type": "fields",
       "style": "attributes",
       "rows": [
        [
         "Example file",
         "barcode_mappings.parquet"
        ],
        [
         "Contents",
         "Each barcode and its coordinates on the slide."
        ],
        [
         "Submission",
         "Optional for sequencing-based spatial transcriptomics."
        ]
       ]
      }
     ]
    },
    "source": {
     "label_zh": "EMBL-EBI · Spatial Transcriptomics Portal",
     "display_url": "https://www.ebi.ac.uk/spatial-transcriptomics/metadata",
     "location_zh": "archived rows 12 and 16",
     "work": "EMBL-EBI",
     "section": "Spatial Transcriptomics Portal · Metadata",
     "kind": "document",
     "interpretation_zh": "The Example column gives a filename. The Sequencing-based ST column states whether the file is required.",
     "blocks": [
      {
       "type": "source_fields",
       "rows": [
        [
         "Field",
         "Barcode coordinates"
        ],
        [
         "Definition",
         "File containing the list of barcodes and their spatial coordinates on the slide"
        ],
        [
         "Example",
         "barcode_mappings.parquet"
        ],
        [
         "Sequencing-based ST",
         "optional"
        ]
       ],
       "mark": "barcode_mappings.parquet"
      }
     ]
    }
   },
   {
    "id": "variant-interpretation-genetics",
    "collection": "HyBioBench",
    "label_zh": "Variant interpretation & genetics",
    "documents": 8762,
    "searchable_cards": 69193,
    "question_zh": "What do copy number changes and chromosomal rearrangements have in common?",
    "answer_zh": "EMBL-EBI classifies both as forms of structural variation.",
    "why_zh": "A single category covers changes in copy number and changes in arrangement.",
    "viewer": {
     "question_zh": "Are copy number variation and chromosomal rearrangement both structural variants?",
     "search": {
      "query": "structural variation",
      "rank": 1,
      "total": 44
     },
     "steps": [
      {
       "file": "lib-variant-interpretation-genetics-1.jpg",
       "caption_zh": "“structural variation” returned 44 results. The example uses result 1.",
       "label_zh": "Results"
      },
      {
       "file": "lib-variant-interpretation-genetics-2.jpg",
       "caption_zh": "The course identifies two types of structural variation.",
       "label_zh": "Card"
      },
      {
       "file": "lib-variant-interpretation-genetics-3.jpg",
       "caption_zh": "The Structural variation section lists both events together.",
       "label_zh": "Source"
      }
     ],
     "sameCard": true
    },
    "card": {
     "lead_zh": "EMBL-EBI classifies both as forms of structural variation.",
     "blocks": [
      {
       "type": "fields",
       "style": "plain",
       "rows": [
        [
         "Copy number variation",
         "The number of copies of a DNA segment changes."
        ],
        [
         "Chromosomal rearrangement",
         "The arrangement of chromosome segments changes."
        ]
       ]
      }
     ]
    },
    "source": {
     "label_zh": "EMBL-EBI · Human genetic variation",
     "display_url": "https://www.ebi.ac.uk/training/online/courses/human-genetic-variation-introduction/what-is-genetic-variation/types-of-genetic-variation/",
     "location_zh": "archived lines 15–16",
     "work": "EMBL-EBI",
     "section": "Human genetic variation · Structural variation",
     "kind": "document",
     "interpretation_zh": "The course groups these events under structural variation, a category typically used for changes involving larger DNA sequences.",
     "blocks": [
      {
       "type": "quote",
       "text": "Structural variation\nTypically used to describe genetic variation that occurs over a larger DNA sequence. This category of genetic variation includes both copy number variation and chromosomal rearrangement events.",
       "mark": "both copy number variation and chromosomal rearrangement events"
      }
     ]
    }
   }
  ],
  "labels": [
   "Knowledge card",
   "Source"
  ]
 },
 "coverage": {
  "biomed": [
   [
    1410,
    46.71
   ],
   [
    2916,
    80.97
   ],
   [
    4507,
    81.21
   ],
   [
    6057,
    81.21
   ]
  ],
  "geoscience": [
   [
    1463,
    27.34
   ],
   [
    4048,
    35.78
   ],
   [
    5626,
    46.52
   ],
   [
    7233,
    70.66
   ]
  ]
 },
 "metrics": {
  "ALL": [
   [
    69.67,
    54.5,
    0.5007,
    [
     249,
     69,
     49,
     35,
     16
    ]
   ],
   [
    74.17,
    57.17,
    0.5369,
    [
     275,
     87,
     41,
     27,
     15
    ]
   ],
   [
    84.0,
    66.43,
    0.6454,
    [
     367,
     72,
     35,
     20,
     10
    ]
   ],
   [
    90.33,
    76.6,
    0.7328,
    [
     407,
     84,
     20,
     18,
     13
    ]
   ]
  ],
  "biomed": [
   [
    75.33,
    66.4,
    0.5855,
    [
     138,
     36,
     25,
     21,
     6
    ]
   ],
   [
    80.67,
    69.07,
    0.6294,
    [
     157,
     44,
     21,
     13,
     7
    ]
   ],
   [
    87.0,
    71.27,
    0.6786,
    [
     192,
     37,
     18,
     11,
     3
    ]
   ],
   [
    90.33,
    84.27,
    0.7689,
    [
     211,
     32,
     11,
     8,
     9
    ]
   ]
  ],
  "geoscience": [
   [
    64.0,
    42.6,
    0.4159,
    [
     111,
     33,
     24,
     14,
     10
    ]
   ],
   [
    67.67,
    45.27,
    0.4443,
    [
     118,
     43,
     20,
     14,
     8
    ]
   ],
   [
    81.0,
    61.6,
    0.6121,
    [
     175,
     35,
     17,
     9,
     7
    ]
   ],
   [
    90.33,
    68.93,
    0.6966,
    [
     196,
     52,
     9,
     10,
     4
    ]
   ]
  ]
 },
 "paired": {
  "g001": [
   "531",
   "141",
   "111",
   "111"
  ],
  "g002": [
   "112",
   "114",
   "111",
   "111"
  ],
  "g003": [
   "251",
   "302",
   "111",
   "111"
  ],
  "g004": [
   "033",
   "042",
   "112",
   "111"
  ],
  "g005": [
   "000",
   "000",
   "000",
   "000"
  ],
  "g006": [
   "332",
   "232",
   "222",
   "232"
  ],
  "g007": [
   "311",
   "011",
   "111",
   "111"
  ],
  "g008": [
   "101",
   "111",
   "221",
   "121"
  ],
  "g009": [
   "001",
   "001",
   "111",
   "212"
  ],
  "g010": [
   "131",
   "111",
   "111",
   "111"
  ],
  "g011": [
   "111",
   "121",
   "111",
   "111"
  ],
  "g012": [
   "112",
   "112",
   "111",
   "111"
  ],
  "g013": [
   "111",
   "111",
   "111",
   "111"
  ],
  "g014": [
   "122",
   "142",
   "121",
   "111"
  ],
  "g015": [
   "000",
   "000",
   "100",
   "111"
  ],
  "g016": [
   "111",
   "111",
   "111",
   "111"
  ],
  "g017": [
   "000",
   "000",
   "000",
   "140"
  ],
  "g018": [
   "111",
   "111",
   "111",
   "111"
  ],
  "g019": [
   "111",
   "111",
   "111",
   "111"
  ],
  "g020": [
   "010",
   "010",
   "220",
   "020"
  ],
  "g021": [
   "000",
   "000",
   "101",
   "305"
  ],
  "g022": [
   "112",
   "212",
   "112",
   "212"
  ],
  "g023": [
   "242",
   "151",
   "111",
   "232"
  ],
  "g024": [
   "002",
   "032",
   "122",
   "122"
  ],
  "g025": [
   "002",
   "251",
   "105",
   "154"
  ],
  "g026": [
   "200",
   "100",
   "111",
   "112"
  ],
  "g027": [
   "223",
   "222",
   "013",
   "010"
  ],
  "g028": [
   "131",
   "111",
   "111",
   "111"
  ],
  "g029": [
   "111",
   "111",
   "111",
   "111"
  ],
  "g030": [
   "001",
   "321",
   "241",
   "221"
  ],
  "g031": [
   "410",
   "310",
   "121",
   "113"
  ],
  "g032": [
   "120",
   "100",
   "000",
   "000"
  ],
  "g033": [
   "211",
   "211",
   "111",
   "111"
  ],
  "g034": [
   "000",
   "000",
   "000",
   "001"
  ],
  "g035": [
   "310",
   "210",
   "210",
   "110"
  ],
  "g036": [
   "000",
   "000",
   "000",
   "030"
  ],
  "g037": [
   "500",
   "500",
   "133",
   "124"
  ],
  "g038": [
   "300",
   "300",
   "400",
   "211"
  ],
  "g039": [
   "104",
   "300",
   "000",
   "504"
  ],
  "g040": [
   "402",
   "054",
   "524",
   "211"
  ],
  "g041": [
   "111",
   "111",
   "111",
   "111"
  ],
  "g042": [
   "111",
   "111",
   "111",
   "111"
  ],
  "g043": [
   "312",
   "312",
   "111",
   "111"
  ],
  "g044": [
   "000",
   "000",
   "001",
   "211"
  ],
  "g045": [
   "000",
   "000",
   "001",
   "001"
  ],
  "g046": [
   "002",
   "002",
   "001",
   "311"
  ],
  "g047": [
   "431",
   "331",
   "000",
   "120"
  ],
  "g048": [
   "002",
   "302",
   "215",
   "214"
  ],
  "g049": [
   "000",
   "000",
   "000",
   "040"
  ],
  "g050": [
   "003",
   "002",
   "013",
   "211"
  ],
  "g051": [
   "010",
   "111",
   "111",
   "111"
  ],
  "g052": [
   "100",
   "200",
   "131",
   "121"
  ],
  "g053": [
   "000",
   "010",
   "330",
   "212"
  ],
  "g054": [
   "411",
   "512",
   "111",
   "111"
  ],
  "g055": [
   "111",
   "111",
   "111",
   "112"
  ],
  "g056": [
   "112",
   "212",
   "213",
   "111"
  ],
  "g057": [
   "411",
   "411",
   "011",
   "111"
  ],
  "g058": [
   "050",
   "010",
   "013",
   "012"
  ],
  "g059": [
   "155",
   "100",
   "044",
   "212"
  ],
  "g060": [
   "111",
   "111",
   "112",
   "221"
  ],
  "g061": [
   "000",
   "001",
   "111",
   "111"
  ],
  "g062": [
   "111",
   "111",
   "231",
   "111"
  ],
  "g063": [
   "413",
   "024",
   "212",
   "111"
  ],
  "g064": [
   "011",
   "022",
   "211",
   "111"
  ],
  "g065": [
   "031",
   "211",
   "132",
   "132"
  ],
  "g066": [
   "034",
   "033",
   "514",
   "420"
  ],
  "g067": [
   "032",
   "342",
   "111",
   "111"
  ],
  "g068": [
   "020",
   "020",
   "121",
   "211"
  ],
  "g069": [
   "313",
   "413",
   "305",
   "302"
  ],
  "g070": [
   "121",
   "221",
   "111",
   "111"
  ],
  "g071": [
   "105",
   "100",
   "110",
   "113"
  ],
  "g072": [
   "000",
   "003",
   "111",
   "111"
  ],
  "g073": [
   "500",
   "100",
   "100",
   "111"
  ],
  "g074": [
   "121",
   "141",
   "143",
   "224"
  ],
  "g075": [
   "514",
   "311",
   "111",
   "111"
  ],
  "g076": [
   "110",
   "110",
   "113",
   "111"
  ],
  "g077": [
   "202",
   "201",
   "152",
   "122"
  ],
  "g078": [
   "400",
   "251",
   "114",
   "114"
  ],
  "g079": [
   "111",
   "111",
   "111",
   "111"
  ],
  "g080": [
   "112",
   "112",
   "111",
   "111"
  ],
  "g081": [
   "111",
   "111",
   "111",
   "111"
  ],
  "g082": [
   "210",
   "215",
   "111",
   "112"
  ],
  "g083": [
   "000",
   "000",
   "001",
   "111"
  ],
  "g084": [
   "101",
   "101",
   "312",
   "211"
  ],
  "g085": [
   "010",
   "010",
   "422",
   "211"
  ],
  "g086": [
   "415",
   "013",
   "101",
   "152"
  ],
  "g087": [
   "211",
   "111",
   "111",
   "121"
  ],
  "g088": [
   "301",
   "401",
   "302",
   "222"
  ],
  "g089": [
   "000",
   "040",
   "131",
   "111"
  ],
  "g090": [
   "110",
   "120",
   "111",
   "112"
  ],
  "g091": [
   "000",
   "000",
   "002",
   "111"
  ],
  "g092": [
   "111",
   "122",
   "111",
   "111"
  ],
  "g093": [
   "004",
   "003",
   "002",
   "041"
  ],
  "g094": [
   "332",
   "042",
   "111",
   "111"
  ],
  "g095": [
   "000",
   "451",
   "502",
   "002"
  ],
  "g096": [
   "111",
   "111",
   "112",
   "111"
  ],
  "g097": [
   "000",
   "000",
   "112",
   "222"
  ],
  "g098": [
   "111",
   "111",
   "111",
   "111"
  ],
  "g099": [
   "401",
   "201",
   "111",
   "111"
  ],
  "g100": [
   "223",
   "213",
   "111",
   "111"
  ],
  "q001": [
   "111",
   "111",
   "111",
   "111"
  ],
  "q002": [
   "101",
   "111",
   "121",
   "121"
  ],
  "q003": [
   "111",
   "211",
   "111",
   "111"
  ],
  "q004": [
   "111",
   "112",
   "122",
   "323"
  ],
  "q005": [
   "111",
   "111",
   "111",
   "111"
  ],
  "q006": [
   "111",
   "111",
   "111",
   "111"
  ],
  "q007": [
   "111",
   "121",
   "132",
   "122"
  ],
  "q008": [
   "112",
   "211",
   "222",
   "111"
  ],
  "q009": [
   "010",
   "013",
   "114",
   "215"
  ],
  "q011": [
   "233",
   "215",
   "003",
   "000"
  ],
  "q012": [
   "104",
   "103",
   "222",
   "152"
  ],
  "q013": [
   "000",
   "000",
   "010",
   "240"
  ],
  "q014": [
   "520",
   "111",
   "111",
   "211"
  ],
  "q015": [
   "212",
   "323",
   "214",
   "212"
  ],
  "q017": [
   "003",
   "402",
   "223",
   "214"
  ],
  "q019": [
   "223",
   "211",
   "111",
   "121"
  ],
  "q020": [
   "400",
   "450",
   "311",
   "111"
  ],
  "q022": [
   "140",
   "130",
   "130",
   "200"
  ],
  "q024": [
   "010",
   "111",
   "111",
   "111"
  ],
  "q025": [
   "211",
   "111",
   "112",
   "113"
  ],
  "q026": [
   "111",
   "111",
   "111",
   "111"
  ],
  "q029": [
   "413",
   "111",
   "111",
   "511"
  ],
  "q030": [
   "232",
   "232",
   "111",
   "111"
  ],
  "q031": [
   "122",
   "111",
   "121",
   "121"
  ],
  "q035": [
   "103",
   "142",
   "111",
   "111"
  ],
  "q041": [
   "101",
   "101",
   "201",
   "121"
  ],
  "q042": [
   "111",
   "111",
   "111",
   "111"
  ],
  "q043": [
   "405",
   "333",
   "311",
   "131"
  ],
  "q047": [
   "230",
   "320",
   "122",
   "322"
  ],
  "q048": [
   "400",
   "102",
   "111",
   "111"
  ],
  "q049": [
   "301",
   "251",
   "301",
   "002"
  ],
  "q058": [
   "112",
   "325",
   "223",
   "340"
  ],
  "q061": [
   "111",
   "111",
   "111",
   "111"
  ],
  "q071": [
   "230",
   "221",
   "222",
   "111"
  ],
  "q073": [
   "111",
   "111",
   "112",
   "111"
  ],
  "q074": [
   "001",
   "001",
   "111",
   "111"
  ],
  "q076": [
   "304",
   "103",
   "211",
   "111"
  ],
  "q077": [
   "124",
   "113",
   "414",
   "111"
  ],
  "q078": [
   "222",
   "231",
   "221",
   "111"
  ],
  "q079": [
   "005",
   "004",
   "020",
   "222"
  ],
  "q080": [
   "111",
   "111",
   "111",
   "111"
  ],
  "q081": [
   "110",
   "110",
   "111",
   "111"
  ],
  "q083": [
   "111",
   "111",
   "000",
   "215"
  ],
  "q084": [
   "211",
   "111",
   "111",
   "113"
  ],
  "q085": [
   "421",
   "011",
   "011",
   "311"
  ],
  "q087": [
   "111",
   "111",
   "112",
   "111"
  ],
  "q089": [
   "300",
   "100",
   "105",
   "130"
  ],
  "q091": [
   "221",
   "211",
   "111",
   "111"
  ],
  "q095": [
   "111",
   "111",
   "111",
   "111"
  ],
  "q096": [
   "112",
   "112",
   "111",
   "111"
  ],
  "q097": [
   "111",
   "111",
   "111",
   "211"
  ],
  "q100": [
   "111",
   "112",
   "112",
   "111"
  ],
  "q101": [
   "111",
   "111",
   "323",
   "111"
  ],
  "q102": [
   "212",
   "112",
   "211",
   "211"
  ],
  "q103": [
   "000",
   "255",
   "005",
   "005"
  ],
  "q104": [
   "111",
   "111",
   "134",
   "111"
  ],
  "q105": [
   "101",
   "101",
   "111",
   "111"
  ],
  "q106": [
   "101",
   "111",
   "134",
   "112"
  ],
  "q107": [
   "111",
   "111",
   "151",
   "111"
  ],
  "q110": [
   "101",
   "101",
   "111",
   "111"
  ],
  "q112": [
   "330",
   "340",
   "121",
   "221"
  ],
  "q113": [
   "141",
   "101",
   "111",
   "111"
  ],
  "q114": [
   "154",
   "122",
   "111",
   "111"
  ],
  "q115": [
   "100",
   "100",
   "101",
   "111"
  ],
  "q116": [
   "243",
   "400",
   "001",
   "554"
  ],
  "q117": [
   "311",
   "211",
   "211",
   "111"
  ],
  "q118": [
   "111",
   "111",
   "111",
   "111"
  ],
  "q120": [
   "000",
   "000",
   "000",
   "004"
  ],
  "q123": [
   "222",
   "222",
   "111",
   "111"
  ],
  "q125": [
   "000",
   "000",
   "000",
   "000"
  ],
  "q128": [
   "111",
   "111",
   "111",
   "111"
  ],
  "q131": [
   "000",
   "000",
   "344",
   "000"
  ],
  "q133": [
   "000",
   "020",
   "111",
   "111"
  ],
  "q134": [
   "000",
   "000",
   "000",
   "211"
  ],
  "q137": [
   "000",
   "052",
   "000",
   "004"
  ],
  "q139": [
   "044",
   "000",
   "011",
   "112"
  ],
  "q141": [
   "101",
   "101",
   "111",
   "111"
  ],
  "q143": [
   "111",
   "111",
   "111",
   "111"
  ],
  "q144": [
   "000",
   "000",
   "300",
   "145"
  ],
  "q146": [
   "010",
   "013",
   "413",
   "112"
  ],
  "q149": [
   "111",
   "111",
   "111",
   "111"
  ],
  "q150": [
   "111",
   "112",
   "410",
   "111"
  ],
  "q151": [
   "410",
   "212",
   "111",
   "111"
  ],
  "q154": [
   "223",
   "222",
   "111",
   "111"
  ],
  "q155": [
   "111",
   "111",
   "111",
   "111"
  ],
  "q157": [
   "111",
   "111",
   "111",
   "111"
  ],
  "q158": [
   "214",
   "413",
   "111",
   "111"
  ],
  "q159": [
   "111",
   "111",
   "111",
   "111"
  ],
  "q160": [
   "343",
   "001",
   "000",
   "500"
  ],
  "q161": [
   "325",
   "334",
   "111",
   "111"
  ],
  "q173": [
   "400",
   "202",
   "331",
   "001"
  ],
  "q176": [
   "141",
   "142",
   "111",
   "111"
  ],
  "q186": [
   "000",
   "404",
   "340",
   "114"
  ],
  "q187": [
   "111",
   "111",
   "111",
   "112"
  ],
  "q188": [
   "111",
   "111",
   "111",
   "111"
  ],
  "q189": [
   "403",
   "201",
   "111",
   "321"
  ],
  "q190": [
   "403",
   "403",
   "211",
   "131"
  ],
  "q191": [
   "513",
   "212",
   "122",
   "000"
  ],
  "q198": [
   "021",
   "011",
   "111",
   "111"
  ],
  "q199": [
   "233",
   "243",
   "111",
   "111"
  ]
 },
 "questions": [
  [
   "QuPath · Delete a single point",
   1,
   "Select the point collection in the counting panel. With the Points tool active, hold Alt and click the point you want to remove.",
   [
    [
     "QuPath points tool manual cell counting delete single misplaced marker",
     [
      4,
      4,
      3,
      1
     ]
    ],
    [
     "QuPath manual cell tally points tool edit existing point set remove one accidentally placed marker keep remaining points",
     [
      null,
      5,
      1,
      1
     ]
    ],
    [
     "accidental point placement QuPath manual cell count points tool individual marker removal procedure",
     [
      null,
      null,
      1,
      1
     ]
    ]
   ],
   "https://github.com/qupath/qupath/wiki/Counting-cells"
  ],
  [
   "QGIS · Install Mapflow from ZIP",
   0,
   "Open Plugins → Manage and Install Plugins → Install from ZIP. Select the downloaded archive and click Install Plugin.",
   [
    [
     "QGIS Mapflow install downloaded compressed archive browse no extraction",
     [
      1,
      1,
      1,
      1
     ]
    ],
    [
     "QGIS Mapflow archive installation compressed download file chooser menu skip unpacking",
     [
      1,
      1,
      1,
      1
     ]
    ],
    [
     "Downloaded Mapflow still compressed QGIS add-on dialog location choose local file install directly without extracting contents first",
     [
      1,
      1,
      1,
      1
     ]
    ]
   ],
   "https://www.geographyrealm.com/automatic-digitizing-imagery-qgis/"
  ],
  [
   "QuPath · Which cells belong to an annotation?",
   1,
   "An existing detection becomes a child of the new annotation if the centroid of its region of interest falls inside the annotation.",
   [
    [
     "QuPath object hierarchy nesting criteria new annotation drawn over pre-existing cell detections per-detection parent assignment",
     [
      1,
      1,
      1,
      2
     ]
    ],
    [
     "QuPath draw new overlapping annotation existing cell detection objects child membership rules hierarchy assignment per cell",
     [
      4,
      3,
      3,
      null
     ]
    ],
    [
     "QuPath outline region over previously detected cells criterion determines each cell grouped underneath freshly drawn annotation versus excluded",
     [
      null,
      null,
      null,
      null
     ]
    ]
   ],
   "https://github.com/qupath/qupath/wiki/Object-hierarchies"
  ],
  [
   "GRASS GIS · Multiple thresholds in v.clean",
   1,
   "Pass the numeric cutoffs as a comma-separated list in the threshold option, using threshold=value1,value2.",
   [
    [
     "GRASS GIS v.clean multiple numeric cutoffs single invocation option value syntax",
     [
      null,
      2,
      1,
      1
     ]
    ],
    [
     "v.clean GRASS GIS command line configuration several numeric cutoff values one run vector cleaning option argument example",
     [
      3,
      1,
      3,
      3
     ]
    ],
    [
     "GRASS GIS v.clean option text formatting one vector cleaning command accepting several numerical limits together",
     [
      1,
      1,
      2,
      2
     ]
    ]
   ],
   "https://grass.osgeo.org/grass84/manuals/v.clean.html"
  ],
  [
   "QGIS · Select the third raster band",
   1,
   "In Raster Calculator, append @3 to the layer name. For a layer called elevation, use elevation@3.",
   [
    [
     "QGIS raster calculator multiband image third band reference syntax",
     [
      null,
      null,
      1,
      1
     ]
    ],
    [
     "QGIS pixel math expression notation multiband raster channel three single-channel selection",
     [
      null,
      null,
      null,
      1
     ]
    ],
    [
     "multiband image pixel calculation QGIS equation input syntax third raster channel identifier exclusive band selection",
     [
      null,
      null,
      null,
      1
     ]
    ]
   ],
   "https://docs.qgis.org/3.44/en/docs/user_manual/working_with_raster/raster_analysis.html"
  ],
  [
   "QGIS · Match adjacent polygons",
   2,
   "Use the Touch predicate. Polygons can share a corner or an edge, but their interiors must be disjoint.",
   [
    [
     "QGIS spatial join polygon shared edge corner no area overlap option",
     [
      4,
      null,
      5,
      2
     ]
    ],
    [
     "QGIS polygon spatial join predicate boundary adjacency match shared edge or vertex contact excluding interior area overlap",
     [
      null,
      5,
      2,
      1
     ]
    ],
    [
     "QGIS polygon join match condition common boundary segment or single corner point zero shared interior area predicate choice",
     [
      2,
      4,
      4,
      1
     ]
    ]
   ],
   "https://docs.qgis.org/3.44/en/docs/user_manual/processing_algs/qgis/vectorgeneral.html"
  ],
  [
   "QuPath · Save the final detection settings",
   2,
   "Keep only the last cell detection command in the script. It contains the final parameter settings.",
   [
    [
     "QuPath experimental cell-finding settings multiple attempts selection suited to reuse project-wide batch script preparation",
     [
      null,
      null,
      1,
      1
     ]
    ],
    [
     "QuPath repeated cell detection command history recorded call retention batch scripting",
     [
      null,
      null,
      1,
      1
     ]
    ],
    [
     "QuPath whole project batch script conversion command history cell detection trial runs saved attempts worth keeping",
     [
      1,
      1,
      1,
      1
     ]
    ]
   ],
   "https://montpellierressourcesimagerie.github.io/qupath-bcm-workshop/exercises/cells-detection-segmentation/ex1.html"
  ],
  [
   "3D Slicer · Smooth stair-step artifacts",
   0,
   "Increase smoothing, reduce the segmentation spacing, or combine both changes.",
   [
    [
     "3D Slicer segmentation-derived 3D model jagged staircase surface artifact correction workflow",
     [
      1,
      1,
      1,
      1
     ]
    ],
    [
     "3D Slicer segmentation model generation resulting 3D surface visible stair-step edges jagged appearance repair options",
     [
      null,
      null,
      1,
      1
     ]
    ],
    [
     "3D Slicer fix jagged staircase-like 3D model generated from segmentation",
     [
      1,
      1,
      1,
      1
     ]
    ]
   ],
   "https://slicer.readthedocs.io/en/5.8/user_guide/modules/segmenteditor.html"
  ],
  [
   "GeoPandas · Remove reversed duplicates",
   0,
   "First assign gdf.normalize() to the geometry column to put the coordinates in canonical order. Then call gdf.drop_duplicates().",
   [
    [
     "GeoPandas duplicate row removal identical line vertices reverse order sole difference",
     [
      5,
      1,
      1,
      1
     ]
    ],
    [
     "GeoPandas keep one record same geometry traced starting opposite ends vertex sequence flipped all other fields match",
     [
      null,
      null,
      null,
      1
     ]
    ],
    [
     "GeoPandas row deduplication matching attributes shared path geometry traversed in opposing directions",
     [
      null,
      null,
      null,
      1
     ]
    ]
   ],
   "https://geopandas.org/en/v1.0.1/docs/user_guide/how_to.html"
  ],
  [
   "3D Slicer · Synchronize slice views",
   1,
   "Hold Shift while moving the pointer over a view. By default, all slice views follow the same anatomical position.",
   [
    [
     "3D Slicer slice view hover mouse pointer anatomical location jump all views",
     [
      null,
      null,
      null,
      2
     ]
    ],
    [
     "3D Slicer synchronize all slice positions mouse pointer hovering over one view jump same anatomical location",
     [
      null,
      null,
      null,
      1
     ]
    ],
    [
     "hover interaction 3D Slicer reposition every slice view simultaneously shared anatomical point mouse cursor location active viewport",
     [
      null,
      null,
      null,
      1
     ]
    ]
   ],
   "https://slicer.readthedocs.io/en/5.0/user_guide/user_interface.html"
  ],
  [
   "GDAL · Calculate slope at raster edges",
   1,
   "Use gdaldem with -compute_edges. It interpolates missing values at the image boundary or within a 3 × 3 window.",
   [
    [
     "GDAL elevation raster slope calculation outermost rows columns gap adjacent cells",
     [
      null,
      null,
      2,
      1
     ]
    ],
    [
     "GDAL slope map generation coverage includes grid perimeter pixels plus locations missing nearby elevation readings",
     [
      1,
      2,
      1,
      1
     ]
    ],
    [
     "slope raster output coverage GDAL terrain processing boundary pixels outermost rows columns nodata gap neighbor slope computation",
     [
      1,
      2,
      1,
      1
     ]
    ]
   ],
   "https://gdal.org/en/stable/programs/gdaldem.html"
  ],
  [
   "3D Slicer · Segment array axes and extent",
   1,
   "The array uses KJI axis order and is cropped to the smallest extent that contains the segment.",
   [
    [
     "3D Slicer single segment returned numpy array axis order image extent whole volume versus cropped region",
     [
      null,
      null,
      null,
      1
     ]
    ],
    [
     "3D Slicer numpy array extraction single segment index ordering spatial extent full image grid versus cropped region",
     [
      4,
      null,
      1,
      1
     ]
    ],
    [
     "3D Slicer segmentation single segment numpy output array dimension order voxel index convention spatial coverage full image extent versus cropped region",
     [
      4,
      null,
      1,
      2
     ]
    ]
   ],
   "https://slicer.readthedocs.io/en/5.8/developer_guide/script_repository.html"
  ],
  [
   "QGIS · Field length and precision",
   0,
   "With a field length of 10 and a precision of 3, QGIS allows seven digits before the decimal point.",
   [
    [
     "QGIS new calculated field width 10 precision 3 maximum predecimal digit count",
     [
      3,
      3,
      4,
      2
     ]
    ],
    [
     "QGIS new calculated numeric column length 10 three decimal places field definition maximum integer part digit capacity",
     [
      null,
      null,
      null,
      1
     ]
    ],
    [
     "QGIS calculated column numeric field width versus decimal precision total width 10 fractional places 3 integer digit limit",
     [
      null,
      null,
      null,
      1
     ]
    ]
   ],
   "https://docs.qgis.org/3.44/en/docs/user_manual/working_with_vector/attribute_table.html"
  ],
  [
   "PyMOL · Align within one object",
   1,
   "Create a temporary copy as a separate object, then align the original to the copy.",
   [
    [
     "PyMOL molecular superposition two molecules same object align command selections rejected invalid selection troubleshooting",
     [
      null,
      null,
      1,
      1
     ]
    ],
    [
     "PyMOL align invalid selections workaround same object mobile target molecules superposition steps selection scope restriction",
     [
      2,
      1,
      1,
      1
     ]
    ],
    [
     "PyMOL overlay two molecular structures stored together within one object align refuses invalid selections alternative fitting approach",
     [
      1,
      1,
      1,
      1
     ]
    ]
   ],
   "https://pymolwiki.org/Align"
  ],
  [
   "Rasterio · Preserve a NoData value",
   0,
   "Set nodata=9999 in the output metadata before writing the raster. Readers can then identify pixels filled with 9999 as missing data.",
   [
    [
     "Rasterio save 9999-filled raster cells reopen recognized missing pixels",
     [
      null,
      null,
      1,
      1
     ]
    ],
    [
     "Rasterio pre-save adjustment making reopened rasters read pixels already filled using 9999 as missing values",
     [
      null,
      4,
      3,
      1
     ]
    ],
    [
     "Rasterio raster save reopen workflow persist missing cell designation already filled pixels numeric sentinel value 9999",
     [
      null,
      null,
      1,
      1
     ]
    ]
   ],
   "https://py.geocompx.org/05-raster-vector"
  ],
  [
   "3D Slicer · Smooth adjacent segments",
   0,
   "Choose Joint smoothing to preserve shared boundaries. In overlapping regions, the segment higher in the table takes priority.",
   [
    [
     "3D Slicer Segment Editor multi-segment smoothing method gap-free boundaries overlap winner",
     [
      1,
      1,
      1,
      1
     ]
    ],
    [
     "3D Slicer Segment Editor smoothing method selection adjacent segments processed together preserve gap-free shared boundaries overlapping regions segment precedence rule",
     [
      1,
      1,
      1,
      1
     ]
    ],
    [
     "gap prevention overlap resolution 3D Slicer Segment Editor simultaneous smoothing several segments available method priority rule",
     [
      1,
      1,
      1,
      1
     ]
    ]
   ],
   "https://slicer.readthedocs.io/en/v4.11/user_guide/modules/segmenteditor.html"
  ]
 ],
 "exampleIDs": [
  "q020",
  "g013",
  "q022",
  "g065",
  "g015",
  "g040",
  "q074",
  "q110",
  "g073",
  "q134",
  "g064",
  "q139",
  "g038",
  "q198",
  "g089",
  "q128"
 ],
 "bio": [
  {
   "responses": [
    [
     86,
     114,
     101
    ],
    [
     165,
     97,
     220
    ],
    [
     81,
     177,
     105
    ],
    [
     120,
     118,
     115
    ],
    [
     145,
     112,
     128
    ],
    [
     147,
     97,
     97
    ],
    [
     109,
     133,
     172
    ],
    [
     81,
     121,
     139
    ],
    [
     141,
     131,
     123
    ],
    [
     144,
     223,
     175
    ],
    [
     105,
     150,
     116
    ],
    [
     87,
     79,
     116
    ],
    [
     226,
     170,
     196
    ]
   ],
   "passed": [
    [
     0,
     1,
     0
    ],
    [
     1,
     1,
     1
    ],
    [
     0,
     1,
     1
    ],
    [
     1,
     1,
     1
    ],
    [
     1,
     1,
     1
    ],
    [
     1,
     1,
     1
    ],
    [
     0,
     0,
     0
    ],
    [
     1,
     1,
     1
    ],
    [
     1,
     1,
     1
    ],
    [
     1,
     1,
     1
    ],
    [
     1,
     1,
     1
    ],
    [
     1,
     0,
     0
    ],
    [
     0,
     0,
     0
    ]
   ]
  },
  {
   "responses": [
    [
     93,
     132,
     143
    ],
    [
     104,
     135,
     140
    ],
    [
     94,
     178,
     147
    ],
    [
     136,
     119,
     82
    ],
    [
     133,
     121,
     101
    ],
    [
     79,
     103,
     138
    ],
    [
     101,
     87,
     87
    ],
    [
     126,
     141,
     117
    ],
    [
     108,
     133,
     125
    ],
    [
     110,
     186,
     134
    ],
    [
     160,
     114,
     118
    ],
    [
     71,
     82,
     90
    ],
    [
     209,
     162,
     235
    ]
   ],
   "passed": [
    [
     0,
     0,
     0
    ],
    [
     1,
     1,
     1
    ],
    [
     1,
     1,
     1
    ],
    [
     1,
     1,
     1
    ],
    [
     1,
     1,
     1
    ],
    [
     1,
     1,
     1
    ],
    [
     0,
     0,
     0
    ],
    [
     1,
     1,
     1
    ],
    [
     1,
     1,
     1
    ],
    [
     1,
     0,
     1
    ],
    [
     1,
     1,
     1
    ],
    [
     1,
     1,
     1
    ],
    [
     1,
     0,
     1
    ]
   ]
  }
 ],
 "spatial": [
  [
   0.694272,
   0.483889,
   0.38486,
   0.503256
  ],
  [
   0.694374,
   0.554038,
   0.442948,
   0.543459
  ]
 ],
 "bioTerra": [
  {
   "responses": [
    [
     136,
     201,
     165
    ],
    [
     336,
     382,
     334
    ],
    [
     182,
     288,
     251
    ],
    [
     240,
     245,
     147
    ],
    [
     227,
     248,
     255
    ],
    [
     186,
     114,
     116
    ],
    [
     344,
     185,
     82
    ],
    [
     306,
     161,
     213
    ],
    [
     168,
     151,
     167
    ],
    [
     236,
     285,
     213
    ],
    [
     296,
     450,
     273
    ],
    [
     150,
     122,
     84
    ],
    [
     226,
     392,
     189
    ]
   ],
   "passed": [
    [
     1,
     1,
     1
    ],
    [
     0,
     0,
     1
    ],
    [
     0,
     1,
     0
    ],
    [
     1,
     1,
     1
    ],
    [
     1,
     1,
     1
    ],
    [
     1,
     1,
     1
    ],
    [
     0,
     0,
     0
    ],
    [
     1,
     1,
     1
    ],
    [
     1,
     1,
     1
    ],
    [
     0,
     1,
     1
    ],
    [
     1,
     0,
     1
    ],
    [
     0,
     1,
     0
    ],
    [
     1,
     0,
     1
    ]
   ]
  },
  {
   "responses": [
    [
     147,
     246,
     181
    ],
    [
     282,
     318,
     306
    ],
    [
     215,
     368,
     438
    ],
    [
     273,
     171,
     306
    ],
    [
     235,
     285,
     216
    ],
    [
     132,
     184,
     216
    ],
    [
     184,
     289,
     112
    ],
    [
     176,
     380,
     233
    ],
    [
     134,
     109,
     167
    ],
    [
     252,
     243,
     209
    ],
    [
     178,
     192,
     221
    ],
    [
     136,
     98,
     168
    ],
    [
     253,
     325,
     361
    ]
   ],
   "passed": [
    [
     1,
     1,
     1
    ],
    [
     1,
     1,
     1
    ],
    [
     0,
     0,
     1
    ],
    [
     1,
     1,
     1
    ],
    [
     1,
     1,
     1
    ],
    [
     1,
     1,
     1
    ],
    [
     1,
     1,
     0
    ],
    [
     1,
     1,
     1
    ],
    [
     1,
     1,
     1
    ],
    [
     1,
     1,
     0
    ],
    [
     1,
     0,
     1
    ],
    [
     1,
     0,
     0
    ],
    [
     1,
     1,
     0
    ]
   ]
  }
 ],
 "bioSol62": [
  {
   "passed": [
    [
     1,
     1,
     1
    ],
    [
     1,
     1,
     1
    ],
    [
     1,
     0,
     0
    ],
    [
     1,
     1,
     0
    ],
    [
     1,
     1,
     1
    ],
    [
     1,
     1,
     1
    ],
    [
     1,
     1,
     1
    ],
    [
     1,
     1,
     0
    ],
    [
     1,
     1,
     1
    ],
    [
     1,
     1,
     1
    ],
    [
     1,
     0,
     1
    ],
    [
     0,
     1,
     1
    ],
    [
     1,
     1,
     1
    ]
   ],
   "responses": [
    [
     207,
     124,
     106
    ],
    [
     43,
     80,
     55
    ],
    [
     79,
     3,
     3
    ],
    [
     77,
     71,
     5
    ],
    [
     95,
     80,
     78
    ],
    [
     77,
     91,
     96
    ],
    [
     77,
     67,
     56
    ],
    [
     61,
     96,
     2
    ],
    [
     86,
     45,
     56
    ],
    [
     73,
     117,
     105
    ],
    [
     72,
     58,
     83
    ],
    [
     64,
     79,
     66
    ],
    [
     90,
     102,
     70
    ]
   ]
  },
  {
   "passed": [
    [
     1,
     1,
     0
    ],
    [
     1,
     1,
     1
    ],
    [
     1,
     1,
     0
    ],
    [
     1,
     1,
     1
    ],
    [
     1,
     1,
     1
    ],
    [
     1,
     1,
     1
    ],
    [
     0,
     0,
     1
    ],
    [
     1,
     1,
     1
    ],
    [
     1,
     1,
     1
    ],
    [
     1,
     1,
     1
    ],
    [
     1,
     1,
     1
    ],
    [
     0,
     1,
     0
    ],
    [
     1,
     1,
     1
    ]
   ],
   "responses": [
    [
     108,
     101,
     96
    ],
    [
     84,
     93,
     74
    ],
    [
     70,
     66,
     20
    ],
    [
     56,
     89,
     54
    ],
    [
     84,
     64,
     105
    ],
    [
     96,
     68,
     92
    ],
    [
     47,
     73,
     51
    ],
    [
     102,
     70,
     90
    ],
    [
     47,
     68,
     56
    ],
    [
     62,
     110,
     110
    ],
    [
     74,
     80,
     50
    ],
    [
     78,
     70,
     83
    ],
    [
     94,
     102,
     91
    ]
   ]
  }
 ],
 "terraScores": {
  "admet": {
   "task": 1,
   "groups": [
    [
     [
      0.07317573223464366
     ],
     [
      0.066542596046411
     ],
     [
      0.07686722471821708
     ]
    ],
    [
     [
      0.09098363121091946
     ],
     [
      0.09304838393079107
     ],
     [
      0.08180384703533501
     ]
    ]
   ],
   "metric": "mean_signed_skill"
  },
  "pgx": {
   "task": 6,
   "groups": [
    [
     [
      0.46271059748508014
     ],
     [
      0.46683202277233243
     ],
     [
      0.4546634888315381
     ]
    ],
    [
     [
      0.48262587681037916
     ],
     [
      0.4970234951797437
     ],
     [
      0.44447717191627
     ]
    ]
   ],
   "metric": "gene_macro_spearman"
  }
 },
 "caseScores": {
  "multiome": {
   "task": 11,
   "groups": [
    [
     [
      0.8136706543432396,
      0.605158420885016,
      0.8136706543432396,
      14.662748310603087,
      5.1298016944057485,
      0.8815599592428435
     ],
     [
      0.838176645803408,
      0.5924490205037489,
      0.838176645803408,
      14.462464667878509,
      5.345014969801235,
      0.8584650110133324
     ],
     [
      0.7588924536336301,
      0.5874727999694156,
      0.7588924536336301,
      13.635586774228022,
      4.7258716805617205,
      0.8750395128634737
     ]
    ],
    [
     [
      0.8313737111580705,
      0.6169904792733877,
      0.8313737111580705,
      14.789313712618908,
      5.2519490403677915,
      0.8829939484671735
     ],
     [
      0.8293212025034019,
      0.6208449239930671,
      0.8293212025034019,
      14.85309295458246,
      5.176031492194359,
      0.8618134951694799
     ],
     [
      0.8212671469319036,
      0.615874557273734,
      0.8212671469319036,
      14.717091254869151,
      5.151298961676351,
      0.870233883397816
     ]
    ]
   ],
   "cutoffs": [
    0.6047,
    0.7876,
    12.8982,
    4.9169,
    0.7633
   ],
   "batchCheck": {
    "round": 3,
    "mse": [
     [
      0.006305781358153631,
      0.005547452622710788
     ],
     [
      0.0062532676207683584,
      0.005531362366333836
     ]
    ]
   }
  },
  "slides": {
   "task": 4,
   "groups": [
    [
     [
      0.3349574352344349,
      0.258003388198012,
      0.16004884950343284,
      0.5868200680018597
     ],
     [
      0.32415982785451486,
      0.2444785554379036,
      0.14579936702917637,
      0.5822015610964647
     ],
     [
      0.33100774743031297,
      0.2460718802691179,
      0.15714811380573984,
      0.5898032482160811
     ]
    ],
    [
     [
      0.32350495619452563,
      0.2426098517227925,
      0.1488539809072855,
      0.5790510359534989
     ],
     [
      0.3260234975106235,
      0.24684568490021147,
      0.15504308464488792,
      0.576181722986771
     ],
     [
      0.32083434188783616,
      0.2481145438388578,
      0.15404220598092314,
      0.5603462758437276
     ]
    ]
   ]
  },
  "spatial": {
   "task": 12,
   "groups": [
    [
     [
      0.4931878342319523,
      0.6925269808336023,
      0.45718310478824903,
      0.3786611757263575,
      0.4931878342319523
     ],
     [
      0.5173791153295232,
      0.6916245778017501,
      0.5227978967834359,
      0.4076849288176098,
      0.5173791153295232
     ],
     [
      0.4992024967990125,
      0.6986644995829872,
      0.47168594147137655,
      0.36823378770875975,
      0.4992024967990125
     ]
    ],
    [
     [
      0.548983932457782,
      0.7052581025866302,
      0.5501248956094391,
      0.4487298170924469,
      0.548983932457782
     ],
     [
      0.5048226787025233,
      0.683479456140641,
      0.5342788660297664,
      0.4006996004189387,
      0.5048226787025233
     ],
     [
      0.5765717409578877,
      0.6943851221555598,
      0.5777097325998644,
      0.479413418850195,
      0.5765717409578877
     ]
    ]
   ]
  }
 },
 "science": {
  "6.1-sol": {
   "Celestia": {
    "tasks": 33,
    "passes": [
     27,
     28,
     29
    ],
    "steps": [
     246,
     226,
     260
    ],
    "searches": [
     0,
     0,
     0
    ],
    "avgSteps": 7.393939393939394,
    "passRate": 84.84848484848484
   },
   "ChimeraX": {
    "tasks": 28,
    "passes": [
     26,
     26,
     26
    ],
    "steps": [
     76,
     69,
     78
    ],
    "searches": [
     0,
     0,
     0
    ],
    "avgSteps": 2.6547619047619047,
    "passRate": 92.85714285714286
   },
   "GrassGIS": {
    "tasks": 34,
    "passes": [
     30,
     30,
     29
    ],
    "steps": [
     271,
     260,
     263
    ],
    "searches": [
     0,
     0,
     0
    ],
    "avgSteps": 7.784313725490196,
    "passRate": 87.25490196078431
   },
   "KAlgebra": {
    "tasks": 31,
    "passes": [
     30,
     30,
     29
    ],
    "steps": [
     193,
     190,
     184
    ],
    "searches": [
     0,
     0,
     0
    ],
    "avgSteps": 6.096774193548387,
    "passRate": 95.6989247311828
   },
   "Lean": {
    "tasks": 26,
    "passes": [
     18,
     18,
     18
    ],
    "steps": [
     383,
     360,
     392
    ],
    "searches": [
     0,
     0,
     0
    ],
    "avgSteps": 14.551282051282051,
    "passRate": 69.23076923076923
   },
   "TeXstudio": {
    "tasks": 16,
    "passes": [
     15,
     15,
     15
    ],
    "steps": [
     144,
     145,
     135
    ],
    "searches": [
     0,
     0,
     0
    ],
    "avgSteps": 8.833333333333334,
    "passRate": 93.75
   },
   "All": {
    "tasks": 168,
    "passes": [
     146,
     147,
     146
    ],
    "steps": [
     1313,
     1250,
     1312
    ],
    "searches": [
     0,
     0,
     0
    ],
    "avgSteps": 7.688492063492063,
    "passRate": 87.10317460317461
   }
  },
  "6.1-sol+rag": {
   "Celestia": {
    "tasks": 33,
    "passes": [
     28,
     29,
     29
    ],
    "steps": [
     253,
     310,
     284
    ],
    "searches": [
     64,
     71,
     67
    ],
    "avgSteps": 8.555555555555555,
    "passRate": 86.86868686868686
   },
   "ChimeraX": {
    "tasks": 28,
    "passes": [
     28,
     28,
     28
    ],
    "steps": [
     81,
     72,
     77
    ],
    "searches": [
     42,
     37,
     40
    ],
    "avgSteps": 2.738095238095238,
    "passRate": 100.0
   },
   "GrassGIS": {
    "tasks": 34,
    "passes": [
     29,
     29,
     29
    ],
    "steps": [
     306,
     309,
     294
    ],
    "searches": [
     68,
     65,
     67
    ],
    "avgSteps": 8.911764705882353,
    "passRate": 85.29411764705883
   },
   "KAlgebra": {
    "tasks": 31,
    "passes": [
     30,
     30,
     30
    ],
    "steps": [
     144,
     134,
     148
    ],
    "searches": [
     62,
     58,
     61
    ],
    "avgSteps": 4.580645161290323,
    "passRate": 96.7741935483871
   },
   "Lean": {
    "tasks": 26,
    "passes": [
     18,
     18,
     18
    ],
    "steps": [
     338,
     333,
     323
    ],
    "searches": [
     51,
     49,
     47
    ],
    "avgSteps": 12.743589743589743,
    "passRate": 69.23076923076923
   },
   "TeXstudio": {
    "tasks": 16,
    "passes": [
     15,
     16,
     15
    ],
    "steps": [
     172,
     172,
     126
    ],
    "searches": [
     17,
     25,
     19
    ],
    "avgSteps": 9.791666666666666,
    "passRate": 95.83333333333333
   },
   "All": {
    "tasks": 168,
    "passes": [
     148,
     150,
     149
    ],
    "steps": [
     1294,
     1330,
     1252
    ],
    "searches": [
     304,
     305,
     301
    ],
    "avgSteps": 7.690476190476191,
    "passRate": 88.69047619047619
   }
  },
  "6.1-terra": {
   "Celestia": {
    "tasks": 33,
    "passes": [
     30,
     28,
     29
    ],
    "steps": [
     276,
     278,
     286
    ],
    "searches": [
     0,
     0,
     0
    ],
    "avgSteps": 8.484848484848484,
    "passRate": 87.87878787878788
   },
   "ChimeraX": {
    "tasks": 28,
    "passes": [
     26,
     25,
     26
    ],
    "steps": [
     108,
     109,
     94
    ],
    "searches": [
     0,
     0,
     0
    ],
    "avgSteps": 3.7023809523809526,
    "passRate": 91.66666666666667
   },
   "GrassGIS": {
    "tasks": 34,
    "passes": [
     29,
     31,
     30
    ],
    "steps": [
     335,
     301,
     312
    ],
    "searches": [
     0,
     0,
     0
    ],
    "avgSteps": 9.294117647058824,
    "passRate": 88.23529411764706
   },
   "KAlgebra": {
    "tasks": 31,
    "passes": [
     28,
     27,
     27
    ],
    "steps": [
     233,
     202,
     245
    ],
    "searches": [
     0,
     0,
     0
    ],
    "avgSteps": 7.311827956989247,
    "passRate": 88.17204301075269
   },
   "Lean": {
    "tasks": 26,
    "passes": [
     16,
     17,
     16
    ],
    "steps": [
     442,
     419,
     430
    ],
    "searches": [
     0,
     0,
     0
    ],
    "avgSteps": 16.55128205128205,
    "passRate": 62.82051282051282
   },
   "TeXstudio": {
    "tasks": 16,
    "passes": [
     15,
     16,
     15
    ],
    "steps": [
     119,
     114,
     133
    ],
    "searches": [
     0,
     0,
     0
    ],
    "avgSteps": 7.625,
    "passRate": 95.83333333333333
   },
   "All": {
    "tasks": 168,
    "passes": [
     144,
     144,
     143
    ],
    "steps": [
     1513,
     1423,
     1500
    ],
    "searches": [
     0,
     0,
     0
    ],
    "avgSteps": 8.801587301587302,
    "passRate": 85.51587301587301
   }
  },
  "6.1-terra+rag": {
   "Celestia": {
    "tasks": 33,
    "passes": [
     30,
     29,
     30
    ],
    "steps": [
     312,
     329,
     332
    ],
    "searches": [
     89,
     85,
     86
    ],
    "avgSteps": 9.828282828282829,
    "passRate": 89.8989898989899
   },
   "ChimeraX": {
    "tasks": 28,
    "passes": [
     27,
     26,
     26
    ],
    "steps": [
     108,
     114,
     121
    ],
    "searches": [
     62,
     68,
     70
    ],
    "avgSteps": 4.083333333333333,
    "passRate": 94.04761904761905
   },
   "GrassGIS": {
    "tasks": 34,
    "passes": [
     30,
     31,
     29
    ],
    "steps": [
     314,
     330,
     326
    ],
    "searches": [
     62,
     65,
     68
    ],
    "avgSteps": 9.509803921568627,
    "passRate": 88.23529411764706
   },
   "KAlgebra": {
    "tasks": 31,
    "passes": [
     29,
     29,
     29
    ],
    "steps": [
     154,
     147,
     162
    ],
    "searches": [
     64,
     66,
     66
    ],
    "avgSteps": 4.978494623655914,
    "passRate": 93.54838709677419
   },
   "Lean": {
    "tasks": 26,
    "passes": [
     16,
     16,
     16
    ],
    "steps": [
     407,
     383,
     404
    ],
    "searches": [
     56,
     63,
     52
    ],
    "avgSteps": 15.307692307692308,
    "passRate": 61.53846153846154
   },
   "TeXstudio": {
    "tasks": 16,
    "passes": [
     15,
     15,
     15
    ],
    "steps": [
     124,
     127,
     117
    ],
    "searches": [
     18,
     19,
     18
    ],
    "avgSteps": 7.666666666666667,
    "passRate": 93.75
   },
   "All": {
    "tasks": 168,
    "passes": [
     147,
     146,
     145
    ],
    "steps": [
     1419,
     1430,
     1462
    ],
    "searches": [
     351,
     366,
     360
    ],
    "avgSteps": 8.553571428571429,
    "passRate": 86.9047619047619
   }
  },
  "hy4": {
   "Celestia": {
    "tasks": 33,
    "passes": [
     25,
     26,
     26
    ],
    "steps": [
     542,
     420,
     464
    ],
    "searches": [
     0,
     0,
     0
    ],
    "avgSteps": 14.404040404040405,
    "passRate": 77.77777777777777
   },
   "ChimeraX": {
    "tasks": 28,
    "passes": [
     26,
     24,
     25
    ],
    "steps": [
     208,
     168,
     150
    ],
    "searches": [
     0,
     0,
     0
    ],
    "avgSteps": 6.261904761904762,
    "passRate": 89.28571428571429
   },
   "GrassGIS": {
    "tasks": 34,
    "passes": [
     30,
     32,
     30
    ],
    "steps": [
     375,
     397,
     368
    ],
    "searches": [
     0,
     0,
     0
    ],
    "avgSteps": 11.176470588235293,
    "passRate": 90.19607843137256
   },
   "KAlgebra": {
    "tasks": 31,
    "passes": [
     27,
     28,
     28
    ],
    "steps": [
     306,
     268,
     323
    ],
    "searches": [
     0,
     0,
     0
    ],
    "avgSteps": 9.64516129032258,
    "passRate": 89.24731182795699
   },
   "Lean": {
    "tasks": 26,
    "passes": [
     10,
     11,
     10
    ],
    "steps": [
     990,
     935,
     933
    ],
    "searches": [
     0,
     0,
     0
    ],
    "avgSteps": 36.64102564102564,
    "passRate": 39.743589743589745
   },
   "TeXstudio": {
    "tasks": 16,
    "passes": [
     14,
     13,
     15
    ],
    "steps": [
     234,
     243,
     196
    ],
    "searches": [
     0,
     0,
     0
    ],
    "avgSteps": 14.020833333333334,
    "passRate": 87.5
   },
   "All": {
    "tasks": 168,
    "passes": [
     132,
     134,
     134
    ],
    "steps": [
     2655,
     2431,
     2434
    ],
    "searches": [
     0,
     0,
     0
    ],
    "avgSteps": 14.920634920634921,
    "passRate": 79.36507936507937
   }
  },
  "hy4+rag": {
   "Celestia": {
    "tasks": 33,
    "passes": [
     24,
     29,
     27
    ],
    "steps": [
     606,
     510,
     516
    ],
    "searches": [
     162,
     139,
     150
    ],
    "avgSteps": 16.484848484848484,
    "passRate": 80.8080808080808
   },
   "ChimeraX": {
    "tasks": 28,
    "passes": [
     25,
     26,
     26
    ],
    "steps": [
     231,
     223,
     216
    ],
    "searches": [
     120,
     116,
     109
    ],
    "avgSteps": 7.976190476190476,
    "passRate": 91.66666666666667
   },
   "GrassGIS": {
    "tasks": 34,
    "passes": [
     30,
     31,
     28
    ],
    "steps": [
     511,
     533,
     600
    ],
    "searches": [
     162,
     134,
     158
    ],
    "avgSteps": 16.11764705882353,
    "passRate": 87.25490196078431
   },
   "KAlgebra": {
    "tasks": 31,
    "passes": [
     30,
     30,
     30
    ],
    "steps": [
     201,
     203,
     213
    ],
    "searches": [
     93,
     98,
     99
    ],
    "avgSteps": 6.634408602150538,
    "passRate": 96.7741935483871
   },
   "Lean": {
    "tasks": 26,
    "passes": [
     14,
     12,
     13
    ],
    "steps": [
     835,
     770,
     760
    ],
    "searches": [
     126,
     124,
     120
    ],
    "avgSteps": 30.32051282051282,
    "passRate": 50.0
   },
   "TeXstudio": {
    "tasks": 16,
    "passes": [
     13,
     12,
     15
    ],
    "steps": [
     254,
     273,
     242
    ],
    "searches": [
     20,
     23,
     23
    ],
    "avgSteps": 16.020833333333332,
    "passRate": 83.33333333333333
   },
   "All": {
    "tasks": 168,
    "passes": [
     136,
     140,
     139
    ],
    "steps": [
     2638,
     2512,
     2547
    ],
    "searches": [
     683,
     634,
     659
    ],
    "avgSteps": 15.271825396825397,
    "passRate": 82.34126984126983
   }
  }
 },
 "turns": {
  "hy4": {
   "Celestia": {
    "all": [
     [
      99,
      1426,
      77,
      0
     ],
     [
      99,
      1632,
      80,
      355
     ]
    ],
    "stable": [
     [
      54,
      394,
      54,
      0
     ],
     [
      54,
      508,
      54,
      124
     ]
    ]
   },
   "ChimeraX": {
    "all": [
     [
      84,
      526,
      75,
      0
     ],
     [
      84,
      670,
      77,
      263
     ]
    ],
    "stable": [
     [
      66,
      222,
      66,
      0
     ],
     [
      66,
      364,
      66,
      146
     ]
    ]
   },
   "GrassGIS": {
    "all": [
     [
      102,
      1140,
      92,
      0
     ],
     [
      102,
      1644,
      89,
      355
     ]
    ],
    "stable": [
     [
      75,
      676,
      75,
      0
     ],
     [
      75,
      969,
      75,
      208
     ]
    ]
   },
   "KAlgebra": {
    "all": [
     [
      93,
      897,
      83,
      0
     ],
     [
      93,
      617,
      90,
      200
     ]
    ],
    "stable": [
     [
      81,
      546,
      81,
      0
     ],
     [
      81,
      431,
      81,
      156
     ]
    ]
   },
   "Lean": {
    "all": [
     [
      78,
      2858,
      31,
      0
     ],
     [
      78,
      2365,
      39,
      292
     ]
    ],
    "stable": [
     [
      24,
      361,
      24,
      0
     ],
     [
      24,
      224,
      24,
      33
     ]
    ]
   },
   "TeXstudio": {
    "all": [
     [
      48,
      673,
      42,
      0
     ],
     [
      48,
      769,
      40,
      18
     ]
    ],
    "stable": [
     [
      24,
      214,
      24,
      0
     ],
     [
      24,
      268,
      24,
      10
     ]
    ]
   },
   "All": {
    "all": [
     [
      504,
      7520,
      400,
      0
     ],
     [
      504,
      7697,
      415,
      1483
     ]
    ],
    "stable": [
     [
      324,
      2413,
      324,
      0
     ],
     [
      324,
      2764,
      324,
      677
     ]
    ]
   }
  },
  "6.1-sol": {
   "Celestia": {
    "all": [
     [
      99,
      732,
      84,
      0
     ],
     [
      99,
      847,
      86,
      103
     ]
    ],
    "stable": [
     [
      72,
      381,
      72,
      0
     ],
     [
      72,
      481,
      72,
      54
     ]
    ]
   },
   "ChimeraX": {
    "all": [
     [
      84,
      223,
      78,
      0
     ],
     [
      84,
      230,
      84,
      35
     ]
    ],
    "stable": [
     [
      75,
      183,
      75,
      0
     ],
     [
      75,
      198,
      75,
      26
     ]
    ]
   },
   "GrassGIS": {
    "all": [
     [
      102,
      794,
      89,
      0
     ],
     [
      102,
      909,
      87,
      98
     ]
    ],
    "stable": [
     [
      84,
      595,
      84,
      0
     ],
     [
      84,
      690,
      84,
      80
     ]
    ]
   },
   "KAlgebra": {
    "all": [
     [
      93,
      567,
      89,
      0
     ],
     [
      93,
      426,
      90,
      88
     ]
    ],
    "stable": [
     [
      87,
      390,
      87,
      0
     ],
     [
      87,
      379,
      87,
      66
     ]
    ]
   },
   "Lean": {
    "all": [
     [
      78,
      1135,
      54,
      0
     ],
     [
      78,
      994,
      54,
      69
     ]
    ],
    "stable": [
     [
      54,
      706,
      54,
      0
     ],
     [
      54,
      600,
      54,
      22
     ]
    ]
   },
   "TeXstudio": {
    "all": [
     [
      48,
      424,
      45,
      0
     ],
     [
      48,
      470,
      46,
      13
     ]
    ],
    "stable": [
     [
      42,
      324,
      42,
      0
     ],
     [
      42,
      369,
      42,
      13
     ]
    ]
   },
   "All": {
    "all": [
     [
      504,
      3875,
      439,
      0
     ],
     [
      504,
      3876,
      447,
      406
     ]
    ],
    "stable": [
     [
      414,
      2579,
      414,
      0
     ],
     [
      414,
      2717,
      414,
      261
     ]
    ]
   }
  },
  "6.1-terra": {
   "Celestia": {
    "all": [
     [
      99,
      840,
      87,
      0
     ],
     [
      99,
      973,
      89,
      161
     ]
    ],
    "stable": [
     [
      81,
      498,
      81,
      0
     ],
     [
      81,
      616,
      81,
      94
     ]
    ]
   },
   "ChimeraX": {
    "all": [
     [
      84,
      311,
      77,
      0
     ],
     [
      84,
      343,
      79,
      116
     ]
    ],
    "stable": [
     [
      75,
      250,
      75,
      0
     ],
     [
      75,
      279,
      75,
      81
     ]
    ]
   },
   "GrassGIS": {
    "all": [
     [
      102,
      948,
      90,
      0
     ],
     [
      102,
      970,
      90,
      93
     ]
    ],
    "stable": [
     [
      87,
      730,
      87,
      0
     ],
     [
      87,
      779,
      87,
      86
     ]
    ]
   },
   "KAlgebra": {
    "all": [
     [
      93,
      680,
      82,
      0
     ],
     [
      93,
      463,
      87,
      103
     ]
    ],
    "stable": [
     [
      72,
      381,
      72,
      0
     ],
     [
      72,
      332,
      72,
      63
     ]
    ]
   },
   "Lean": {
    "all": [
     [
      78,
      1291,
      49,
      0
     ],
     [
      78,
      1194,
      48,
      93
     ]
    ],
    "stable": [
     [
      42,
      549,
      42,
      0
     ],
     [
      42,
      471,
      42,
      31
     ]
    ]
   },
   "TeXstudio": {
    "all": [
     [
      48,
      366,
      46,
      0
     ],
     [
      48,
      368,
      45,
      7
     ]
    ],
    "stable": [
     [
      45,
      282,
      45,
      0
     ],
     [
      45,
      304,
      45,
      7
     ]
    ]
   },
   "All": {
    "all": [
     [
      504,
      4436,
      431,
      0
     ],
     [
      504,
      4311,
      438,
      573
     ]
    ],
    "stable": [
     [
      402,
      2690,
      402,
      0
     ],
     [
      402,
      2781,
      402,
      362
     ]
    ]
   }
  }
 },
 "matched": [
  [
   44,
   69,
   2485,
   1961
  ],
  [
   433,
   0,
   11788,
   12265
  ],
  [
   27,
   -39,
   1558,
   1658
  ]
 ],
 "stableCounts": {
  "equal": 60,
  "shorter": 106,
  "longer": 214
 },
 "successDelta": 726,
 "failureDelta": -673,
 "texRetest": [
  17,
  18
 ],
 "cases": {
  "B-02": [
   [
    [
     0,
     50
    ],
    [
     0,
     50
    ],
    [
     0,
     50
    ]
   ],
   [
    [
     1,
     4
    ],
    [
     1,
     5
    ],
    [
     1,
     5
    ]
   ]
  ],
  "C-17": [
   [
    [
     0,
     15
    ],
    [
     1,
     3
    ],
    [
     1,
     25
    ]
   ],
   [
    [
     1,
     4
    ],
    [
     1,
     4
    ],
    [
     1,
     5
    ]
   ]
  ],
  "A-09": [
   [
    [
     0,
     7
    ],
    [
     0,
     4
    ],
    [
     0,
     4
    ]
   ],
   [
    [
     1,
     3
    ],
    [
     1,
     3
    ],
    [
     1,
     3
    ]
   ]
  ],
  "B-07": [
   [
    [
     0,
     7
    ],
    [
     0,
     7
    ],
    [
     0,
     7
    ]
   ],
   [
    [
     1,
     4
    ],
    [
     1,
     9
    ],
    [
     1,
     3
    ]
   ]
  ],
  "6.1-sol-B02": [
   [
    [
     1,
     13
    ],
    [
     1,
     12
    ],
    [
     1,
     11
    ]
   ],
   [
    [
     1,
     4
    ],
    [
     1,
     4
    ],
    [
     1,
     4
    ]
   ]
  ],
  "6.1-terra-B02": [
   [
    [
     1,
     21
    ],
    [
     1,
     17
    ],
    [
     1,
     27
    ]
   ],
   [
    [
     1,
     4
    ],
    [
     1,
     4
    ],
    [
     1,
     4
    ]
   ]
  ]
 }
};
