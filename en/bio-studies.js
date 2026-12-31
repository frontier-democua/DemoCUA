'use strict'
// Names follow the native component scores in the HyBioBench trial summaries.
const bioScoreLabels={
 multiome:['Cell annotation macro F1','Peak correlation','Open AUPRC enrichment','Close AUPRC enrichment','Motif family Spearman'],
 spatial:['Supertype F1','Structure F1','Substructure F1','Joint macro F1'],
 slides:['Organ–gene concordance','Local contrast concordance','Spot profile Spearman']
}

// The query and passage fields are literal text from recall_log.jsonl.
// Turn numbers count model replies after merging message fragments by ID.
const bioStudies={
 multiome:{
  tab:'Multiome',hash:'multiome',round:3,
  title:'Validation of batch correction across two data splits',contribution:'Batch effects',
  ref:['AI Fluency · Glossary','https://mdmanurung.github.io/ai-fluency-for-bio/reference/glossary.html'],
  knowledge:'The glossary explains how differences between batches can obscure a biological signal. It suggests accounting for the batch in the model.',
  action:'6.1-sol tested the correction on two validation splits. Across both splits, the correction reduced mean squared error by 11.8% within the RAG run. The model kept it for the final submission.',
  call:3,rank:1,
  query:'In scATAC-seq, when the same control donor is sequenced in multiple batches with different fragment depth, how should binary peak accessibility rates be adjusted for capture efficiency, and what are the limitations of logit versus complementary log-log batch offsets?',
  passage:'Technical variation that correlates with sample, run, or batch, and that obscures biological signal. Corrected with Harmony, Scanorama, or batch-aware modelling.',
  base:[
   [20,'Compared ways to correct for batch effects.'],
   [71,'Adjusted the reference data and baseline estimates by batch.'],
   ['95–96','Combined the predictions and saved the submission.'],
   [115,'Checked the values and file format.']
  ],
  rag:[
   [11,'Found a glossary entry on batch-aware modeling.'],
   ['12–17','Estimated technical differences across batches.'],
   [33,'Confirmed that the correction reduced error on both validation splits.'],
   ['78–85','Kept the correction and submitted the combined predictions.']
  ],
  takeaway:'With RAG, 6.1-sol met all five criteria in every run. In run 3, peak correlation rose from 0.7589 to 0.8213, clearing the 0.7876 cutoff.',
  finding:'Peak correlation reached 0.8213 in run 3, above the 0.7876 cutoff. The submission met all four remaining criteria.',
  frames:[
   ['Turn 11 · Look up batch effects','Batch-aware modeling','Differences between batches can mask a signal.','The model asks about measurements from the same donor across batches. The glossary suggests accounting for batch effects in the model.'],
   ['Turns 12–17 · Estimate the bias','Same donor, different batches','Hold out controls for validation','6.1-sol estimates how much measurements vary by batch and holds back some observations for validation.'],
   ['Turn 33 · Check the effect','11.8% lower mean squared error','Before vs. after correction in one RAG run','The correction reduced error on both validation splits. This comparison uses predictions from a single run.'],
   ['Turns 78–85 · Submit','Keep the correction','The final predictions use the corrected model.','6.1-sol chooses the corrected model on turn 78. By turn 85, it has combined the predictions and saved the submission.']
  ]
 },
 spatial:{
  tab:'Spatial annotation',hash:'spatial-case',round:1,
  title:'Landmark matching in partially overlapping sections',contribution:'Input requirements',
  ref:['SciPy · Procrustes','https://docs.scipy.org/doc/scipy/reference/generated/scipy.spatial.procrustes.html'],
  knowledge:'SciPy’s Procrustes function expects two arrays of the same shape. Here, each row needs a matching landmark in the other section.',
  action:'6.1-sol checked the alignment first with shared landmarks and again with predicted ones. It used the aligned template alongside a classifier to assign the final labels.',
  call:4,rank:1,
  query:'In spatial transcriptomics section registration with incomplete overlap, what safeguards make weighted Procrustes alignment of molecular cell-subclass centroids and subsequent nearest-neighbor anatomy label transfer robust to rotations, reflections, and donor size differences using SciPy?',
  passage:'This function was not designed to handle datasets with different numbers of datapoints (rows).',
  base:[
   [25,'Tested label transfer and added weighted alignment.'],
   [26,'Checked the alignment on reference sections.'],
   ['207–208','Tested a nonlinear transformation and compared validation scores.'],
   [225,'Checked the submission.']
  ],
  rag:[
   [17,'Checked the input requirements for Procrustes alignment.'],
   ['18–19','Aligned the sections using shared landmarks and tested the fit.'],
   [21,'Repeated the check with predicted landmarks.'],
   ['206–207','Combined the aligned template with the classifier’s predictions.']
  ],
  takeaway:'Across three runs, mean structure F1 rose from 0.4839 to 0.5540, and mean substructure F1 rose from 0.3849 to 0.4429.',
  finding:'In run 1, the model first checked the alignment on turn 19 with RAG and turn 26 without it. Structure F1 rose from 0.4572 to 0.5501.',
  frames:[
   ['Turn 17 · Check the inputs','SciPy · Procrustes','Each row needs a corresponding landmark.','After checking the input requirements, the model identifies landmarks present in both sections.'],
   ['Turns 18–21 · Test the alignment','Known and predicted landmarks','Two tests of the same alignment','The model repeats the test with predicted landmarks to see how the alignment holds up under uncertainty.'],
   ['Turn 112 · Reuse the alignment','An anatomical template','The reference sections supply the template.','6.1-sol reuses the alignment function to build an anatomical template from the reference sections.'],
   ['Turns 206–207 · Combine predictions','Template + classifier','Both contribute to the final labels.','In the four examples we could inspect, the model gave the template and classifier equal weight at 50% each.'],
   ['Three runs · Mean F1','Structure and substructure','Mean F1 across three runs.','Mean F1 increased at both anatomical levels with RAG.']
  ]
 },
 admet:{
  tab:'Drug ADMET',hash:'admet',round:2,model:1,scoreLabel:'Mean signed skill',
  title:'Preventing data leakage during feature selection',contribution:'Validation',
  ref:['scikit-learn · Data leakage','https://scikit-learn.org/1.5/common_pitfalls.html'],
  call:11,rank:4,
  knowledge:'Letting validation data influence feature selection can inflate the score. A scikit-learn example shows how to keep the two steps separate.',
  action:'6.1-terra fit the selector using only the training data. It then used those same features to compare models on the validation data.',
  query:'In scikit-learn 1.7, how should SelectKBest with f_regression or f_classif be fitted within scaffold cross-validation to avoid supervised feature-selection leakage?',
  passage:'The pipeline ensures that only the training data is used when performing fit and the test data is used only for calculating the accuracy score',
  base:[
   [124,'Wrote code to refit the model and generate predictions.'],
   ['342–369','Compared the remaining candidates using grouped validation.'],
   [371,'Refit the chosen model and saved its predictions.'],
   [381,'Checked the file format and sample coverage.']
  ],
  rag:[
   [114,'Looked up how to avoid leakage during feature selection.'],
   ['115–117','Fit the selector on the training split and applied it to the validation split.'],
   [139,'Compared candidates using the revised validation code.'],
   ['308–316','Refit the chosen model and checked its output.']
  ],
  evidenceNote:'6.1-terra consulted the documentation on turn 114, added feature selection on turns 115–117 and used it to compare candidates on turn 139.',
  takeaway:'With RAG, 6.1-terra passed all three runs and used fewer turns each time. The average fell from 350.67 turns to 302.00.',
  finding:'In run 2, mean signed skill rose from 0.0665 to 0.0930, and the number of turns fell from 382 to 318.',
  frames:[
   ['Turn 114 · Check for leakage','Feature selection','Keep validation data out of the fit.','The fourth result explains how feature selection can leak information from the validation data.'],
   ['Turns 115–117 · Add feature selection','Fit on training data','Apply the same selection to both splits.','6.1-terra adds feature selection to its evaluation code.'],
   ['Turn 139 · Compare candidates','Compare models','Evaluate on held-out data.','The model runs the revised evaluation on several candidates.'],
   ['Turns 308–316 · Submit','0.0665 → 0.0930','Run 2 · Without RAG → With RAG','The agent refits the chosen model and checks its output. The submission passes.']
  ]
 },
 pgx:{
  tab:'Enzyme variants',hash:'pgx',round:1,model:1,scoreLabel:'Gene-level macro Spearman',
  title:'Eigenvector centrality as a predictive feature',topic:'Cross-domain transfer',contribution:'Graph analysis',
  ref:['scikit-learn · Wikipedia principal eigenvector','https://scikit-learn.org/1.5/auto_examples/applications/wikipedia_principal_eigenvector.html'],
  refShort:'scikit-learn example',call:9,rank:5,
  knowledge:'6.1-terra asked how to measure a node’s importance. A scikit-learn example on Wikipedia links suggested eigenvector centrality, a measure that gives more weight to links with important neighbors.',
  action:'The metric appeared in the fifth result on turn 87. By turn 88, the model had added it to the code. It tested the metric alongside other measures and kept it in the final submission.',
  query:'Which graph-derived contact-network descriptors, such as long-range contact order and domain-bridging centrality, can be calculated from protein structures to characterize residue importance, and why are predicted-structure confidence and graph construction important?',
  passage:'analyze the graph of links inside wikipedia articles to rank articles by relative importance according to this eigenvector centrality',
  base:[
   [21,'Compared candidates in the first validation run.'],
   [127,'Explored graph measures. The trace shows no use of eigenvector centrality.'],
   ['281–284','Compared candidates across groups and checked the results.'],
   ['335–343','Checked the submission twice and confirmed the file was valid.']
  ],
  rag:[
   [87,'Found eigenvector centrality in an example about Wikipedia links.'],
   ['88–93','Computed the metric and tested it alongside other measures.'],
   ['157–158','Generated predictions using the new metric.'],
   ['173–174','Kept the metric in the final revision and regenerated the output.']
  ],
  evidenceNote:'Both runs explored graph measures. Only the RAG run used eigenvector centrality, a term missing from the model’s own query.',
  takeaway:'With RAG, the model went from 0/3 to 2/3 passes. The average fell from 203.67 turns to 195.00. In run 1, it passed in 160 fewer turns.',
  finding:'In run 1, the gene-level macro Spearman score rose from 0.4627 to 0.4826. The model used 184 turns with RAG and 344 without it.',
  frames:[
   ['Turn 87 · Search','Eigenvector centrality','Illustration · A and B each have two neighbors.','The model asks how to assess node importance. The fifth result introduces a term the model did not use in its query.'],
   ['Turns 88–93 · Test','Same degree, different scores','Illustration · Maximum score scaled to 1.','A scores higher because its neighbors are more influential. In the recorded run, 6.1-terra first computes the metric on turn 88.'],
   ['Turns 157–158 · Predict','A feature in the model','Submission code runs on turn 158.','6.1-terra uses eigenvector centrality in the code that generates its predictions.'],
   ['Turns 173–183 · Check','Still in the final model','Run 1 · Gene-level macro Spearman','The metric survives the final edit. 6.1-terra regenerates the submission on turn 174 and checks it on turn 183.']
  ]
 }
}
