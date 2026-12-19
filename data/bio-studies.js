'use strict'
// The CSV retains all measured sub-scores, independently of which stories are shown.
const bioScoreLabels={
 multiome:['细胞标注宏 F1','变化相关性（主分）','开放 AUPRC 富集','关闭 AUPRC 富集','基序家族 Spearman'],
 spatial:['细胞身份 F1','脑区 F1','细分脑区 F1','联合宏 F1'],
 slides:['器官与基因一致性','局部对比一致性','位点表达谱 Spearman']
}

// Selected paired trials. Turn numbers count effective model replies.
const bioStudies={
 multiome:{
  tab:'单细胞整合',hash:'multiome',round:3,
  title:'怎样分清真实变化和批次偏差？',
  ref:['AI Fluency · Batch effect','https://mdmanurung.github.io/ai-fluency-for-bio/reference/glossary.html'],
  knowledge:'不同批次的测量偏差可能掩盖真实的生物信号。建模时可以把批次差异单独考虑。',
  action:'6.1-sol 用同一供体的对照细胞估计偏差，再用校正后的数据预测染色质可及性的变化。',
  query:'同一供体在不同批次的测量深度不同，怎样估计偏差？',
  passage:'Technical variation that correlates with sample, run, or batch, and that obscures biological signal. Corrected with Harmony, Scanorama, or batch-aware modelling.',
  base:[
   [20,'比较不同的批次校正方法。'],
   [71,'按批次调整参考数据和预测基线。'],
   ['95–96','合并模型预测，生成提交文件。'],
   [115,'检查预测值和文件格式。']
  ],
  rag:[
   [11,'检索批次效应，核对按批次建模的原理。'],
   ['12–17','同时考虑批次和 GC 含量，估计测量偏差。'],
   [33,'两次留出验证都显示校正后误差更低。'],
   ['78–85','选用经过校正的模型，合并预测并提交。']
  ],
  takeaway:'单细胞多组学整合从三轮通过 1 次提升到三轮全过，平均答题回合数从 94 降至 81。',
  finding:'检索组第 3 轮的变化相关性达到 0.8213，超过 0.7876 的门槛，其余四项也全部达标。',
  frames:[
   ['第 11 回合 · 检索批次效应','Batch-aware modelling','技术条件的差异会掩盖真实的生物信号。','6.1-sol 查询同一供体在不同批次的测量偏差。资料提示，可以把批次作为模型中的一个因素。'],
   ['第 12–17 回合 · 估计偏差','同一供体，多个批次','用同一来源的对照细胞，估计每个批次的测量偏移。','6.1-sol 同时考虑批次和 GC 含量，留出部分对照细胞检验校正效果。'],
   ['第 33 回合 · 验证校正效果','平均均方误差降低 11.8%','检索组内部验证 · 两次随机划分','在两次划分中，校正后的预测都更接近留出细胞的观测值。'],
   ['第 78–85 回合 · 生成提交','批次校正 → 最终预测','最终组合保留了采用批次校正的模型。','第 78 回合，6.1-sol 按 logit_gc 筛选候选模型。第 85 回合，它将组合预测写入提交文件。']
  ]
 },
 spatial:{
  tab:'空间标注',hash:'spatial-case',round:1,
  title:'两张切片只部分重叠，怎样定位脑区？',
  ref:['SciPy · Procrustes','https://docs.scipy.org/doc/scipy/reference/generated/scipy.spatial.procrustes.html'],
  knowledge:'用 Procrustes 对齐切片时，两组地标必须数量相同、逐一对应。',
  action:'6.1-sol 选出两张切片共有的地标，生成对齐后的脑区模板，再结合分类器的预测判断细胞所在的脑区。',
  query:'切片只有部分重叠，配准时需要满足哪些条件？',
  passage:'This function was not designed to handle datasets with different numbers of datapoints (rows).',
  base:[
   [25,'验证分类和迁移效果，再实现加权配准。'],
   [26,'检查参考切片的对齐效果。'],
   ['207–208','尝试非线性变形，比较验证结果。'],
   [225,'核查提交文件。']
  ],
  rag:[
   [17,'查阅 SciPy，确认两组地标的对应要求。'],
   ['18–19','用两张切片共有的地标对齐并验证。'],
   [21,'换成模型预测的地标，复验对齐效果。'],
   ['206–207','把配准模板的脑区概率与分类器预测加权合并。']
  ],
  takeaway:'三轮平均，脑区 F1 从 0.4839 升至 0.5540，细分脑区 F1 从 0.3849 升至 0.4429。',
  finding:'第 1 轮，检索组提前 7 个回合开始验证配准，脑区 F1 从 0.4572 提高到 0.5501。',
  frames:[
   ['第 17 回合 · 核对输入条件','SciPy · Procrustes','点集形状相同，对应位置表示匹配的地标。','6.1-sol 查阅配准文档，确认两张切片中的哪些点可以相互匹配。'],
   ['第 18–21 回合 · 验证配准','已知地标 → 预测地标','先用已知地标检查对齐，再用预测地标复验。','第二次验证模拟实际预测场景，检查地标存在预测误差时的配准效果。'],
   ['第 112 回合 · 复用配准函数','对齐切片 → 脑区模板','6.1-sol 将配准函数用于模板生成。','参考切片中的脑区位置经过对齐，可以给新切片中的细胞提供空间信息。'],
   ['第 206–207 回合 · 生成提交','配准模板 + 分类器','脑区模板参与最终预测。','最终提交日志中可见 4 条模板记录，模板在这 4 条记录中的脑区预测权重均为 50%。'],
   ['三轮结果 · 平均 F1','脑区与细分脑区','三轮平均 F1 对照。','检索组在脑区和细分脑区两个层级的定位上都获得了更高的平均 F1。']
  ]
 }
}
