const DEFAULT_TOPIC = "大模型在教育中的应用";

function resolveTopicKey(topic) {
  const input = (topic || "").trim();
  if (!input) return DEFAULT_TOPIC;
  const normalized = input.replace(/\s+/g, "");
  if (/医学影像|AI偏差|算法公平|影像.*偏差/.test(normalized)) return "医学影像中的AI偏差";
  if (/因果推断|网络干扰|spillover|干扰效应/.test(normalized)) return "因果推断中的网络干扰";
  if (/大模型|教育|学习|GenAI|ChatGPT/.test(normalized)) return DEFAULT_TOPIC;
  const keys = ["大模型在教育中的应用", "医学影像中的AI偏差", "因果推断中的网络干扰"];
  for (const key of keys) {
    if (key.replace(/\s+/g, "") === normalized) return key;
  }
  return DEFAULT_TOPIC;
}

function getCurrentTopic() {
  return localStorage.getItem("currentResearchTopic") || DEFAULT_TOPIC;
}

const topicKey = resolveTopicKey(getCurrentTopic());

const topicToTemplates = {
  "大模型在教育中的应用": {
    "Population Gap": [
      {
        question: "大模型辅助学习对不同社会经济背景的 K12 学生学习效果有何影响？",
        logic: "将「弱势学生群体研究不足」转化为「不同社会经济背景学生是否存在学习效果差异」的可研究问题。",
        contribution: "将教育 AI 研究拓展到教育公平与弱势学生群体场景。",
        practicalValue: "为学校和教育部门制定更包容的 AI 学习工具使用策略提供依据。",
        hypothesis: "不同社会经济背景的学生从大模型辅助学习中获得的收益存在差异。",
        difficulty: "Medium",
        data: ["学生学习行为数据", "问卷调查数据", "学业表现数据", "学校背景变量"],
        methods: ["Survey Study", "Quasi-experimental Design", "Regression Analysis", "Heterogeneity Analysis"],
        risks: ["弱势学生样本获取可能较难", "学校背景变量需要规范化", "样本代表性需要注意"],
      },
      {
        question: "数字素养是否调节大模型辅助学习对弱势学生学习参与度的影响？",
        logic: "从群体差异进一步识别数字素养这一可能解释教育不平等的关键机制。",
        contribution: "揭示大模型使用效果差异背后的数字能力机制。",
        practicalValue: "帮助学校识别需要额外数字能力支持的学生群体。",
        hypothesis: "数字素养越高，大模型辅助学习对学习参与度的正向作用越强。",
        difficulty: "Medium",
        data: ["数字素养量表", "工具使用日志", "学习参与度数据", "人口统计变量"],
        methods: ["Moderation Analysis", "Survey Study", "Learning Analytics"],
        risks: ["数字素养测量可能存在自陈偏差", "使用日志获取依赖平台合作"],
      },
      {
        question: "学校资源水平如何影响生成式 AI 工具对学生学习结果的作用？",
        logic: "把个体社会经济背景扩展到学校资源环境，检验技术效果的情境边界。",
        contribution: "建立个体与学校双层情境下的教育 AI 效果解释。",
        practicalValue: "为不同资源学校配置 AI 教育投入提供决策依据。",
        hypothesis: "学校支持资源越充分，生成式 AI 对学生学习结果的促进作用越明显。",
        difficulty: "High",
        data: ["学生层级数据", "学校资源数据", "学业表现数据", "AI 使用记录"],
        methods: ["Multilevel Modeling", "Comparative Study", "Regression Analysis"],
        risks: ["多学校数据协调成本高", "层级样本量要求较高"],
      },
    ],
    "Method Gap": [
      {
        question: "持续使用大模型辅助学习是否会在一个学期内改善大学生的客观学习表现？",
        logic: "将横断面研究不足转化为带时间维度和客观结果变量的纵向研究问题。",
        contribution: "提供大模型学习效果的纵向证据。",
        practicalValue: "帮助高校判断持续使用而非短期体验的真实价值。",
        hypothesis: "持续且有策略地使用大模型的学生在学期末表现提升更明显。",
        difficulty: "Medium",
        data: ["多时间点测量", "课程成绩", "AI 使用日志", "学习策略量表"],
        methods: ["Longitudinal Study", "Growth Curve Analysis", "Panel Regression"],
        risks: ["样本流失可能影响结果", "自选择偏差需要控制"],
      },
      {
        question: "引入结构化提示训练是否能因果性提升学生使用大模型完成复杂任务的质量？",
        logic: "用准实验设计替代单一问卷，直接检验干预与学习结果之间的因果关系。",
        contribution: "补充教育 AI 提示训练的因果证据。",
        practicalValue: "为高校设计 AI 素养课程提供干预方案。",
        hypothesis: "接受结构化提示训练的学生任务质量显著高于对照组。",
        difficulty: "High",
        data: ["实验分组数据", "任务作品评分", "提示词记录", "前后测数据"],
        methods: ["Quasi-experimental Design", "Difference-in-Differences", "Rubric Scoring"],
        risks: ["随机分组可能受教学安排限制", "评分一致性需要校准"],
      },
      {
        question: "大模型使用日志与学生自陈使用行为之间存在多大差异？",
        logic: "针对自陈问卷占主导的问题，通过多源数据检验测量偏差。",
        contribution: "改进教育 AI 使用行为的测量方法。",
        practicalValue: "提升学校评估 AI 工具实际使用情况的准确性。",
        hypothesis: "学生自陈使用频率显著高于平台日志记录的实际频率。",
        difficulty: "Low",
        data: ["平台使用日志", "学生问卷", "学习任务数据"],
        methods: ["Measurement Validation", "Correlation Analysis", "Bland-Altman Analysis"],
        risks: ["日志口径与问卷口径需要对齐"],
      },
    ],
    "Temporal Gap": [
      {
        question: "生成式 AI 普及前后，大学生学习策略与成绩变化是否存在显著差异？",
        logic: "将数据时效性不足转化为可比较前后时期的纵向研究问题。",
        contribution: "区分大模型时代与早期在线工具时代的学习行为差异。",
        practicalValue: "帮助高校评估大模型引入对学习生态的真实影响。",
        hypothesis: "生成式 AI 普及后，学生自主规划与深度加工行为比例下降。",
        difficulty: "Medium",
        data: ["历史与当前学期数据", "学习策略量表", "工具使用记录"],
        methods: ["Interrupted Time Series", "Panel Data Analysis", "Difference-in-Differences"],
        risks: ["同期其他政策变化可能混淆结果"],
      },
      {
        question: "大模型辅助学习的效果是否随使用时间延长而发生变化？",
        logic: "检验短期体验与长期使用的学习效果差异，回应时效性局限。",
        contribution: "揭示大模型学习效果的动态演化规律。",
        practicalValue: "为制定长期使用指南提供依据。",
        hypothesis: "初期使用带来显著收益，但过度依赖可能导致深度学习能力下降。",
        difficulty: "High",
        data: ["多波次追踪数据", "使用频率日志", "认知负荷测量"],
        methods: ["Longitudinal Study", "Latent Growth Modeling", "Survival Analysis"],
        risks: ["长期追踪样本流失严重"],
      },
      {
        question: "不同版本大模型工具对学生学习结果的影响是否存在代际差异？",
        logic: "将工具快速迭代带来的不可比性转化为可检验的版本效应问题。",
        contribution: "建立 AI 工具版本与学习效果之间的关联证据。",
        practicalValue: "帮助教育机构选择合适版本的 AI 工具。",
        hypothesis: "能力更强的新版本工具对高阶思维任务的促进作用更大。",
        difficulty: "Medium",
        data: ["不同版本工具使用记录", "任务表现评分", "版本切换时间点"],
        methods: ["Comparative Study", "Regression Discontinuity", "A/B Testing"],
        risks: ["版本切换非随机可能引入偏差"],
      },
    ],
    "Theoretical Gap": [
      {
        question: "认知负荷在大模型辅助学习影响学习结果的过程中是否发挥中介作用？",
        logic: "将理论框架不足转化为可检验的机制模型问题。",
        contribution: "建立技术特征—认知过程—学习结果的理论链条。",
        practicalValue: "为设计降低认知过载的 AI 交互提供理论依据。",
        hypothesis: "大模型即时反馈通过降低外在认知负荷提升学习表现，但可能增加相关负荷。",
        difficulty: "High",
        data: ["认知负荷量表", "学习行为日志", "学业表现数据"],
        methods: ["Structural Equation Modeling", "Mediation Analysis", "Experimental Design"],
        risks: ["认知负荷测量工具信效度需验证"],
      },
      {
        question: "学习动机如何调节大模型辅助学习对深度学习行为的影响？",
        logic: "整合动机理论与 AI 学习研究，回应机制解释缺失。",
        contribution: "连接自我调节学习理论与生成式 AI 使用行为。",
        practicalValue: "帮助教师设计激发内在动机的 AI 辅助教学活动。",
        hypothesis: "内在动机高的学生更能将大模型用于高阶思维而非答案获取。",
        difficulty: "Medium",
        data: ["动机量表", "学习行为编码", "AI 交互日志"],
        methods: ["Moderation Analysis", "Mixed Methods", "Learning Analytics"],
        risks: ["动机测量可能存在社会期望偏差"],
      },
      {
        question: "大模型辅助学习是否改变学生的元认知监控策略？",
        logic: "从理论缺口出发，检验 AI 对学习自我调节过程的重塑效应。",
        contribution: "拓展元认知理论在 AI 时代的适用边界。",
        practicalValue: "为培养学生 AI 时代的元认知能力提供方向。",
        hypothesis: "频繁使用大模型的学生元认知监控频率下降但监控准确性未必降低。",
        difficulty: "High",
        data: ["元认知问卷", "think-aloud 协议", "学习过程录像"],
        methods: ["Mixed Methods", "Qualitative Coding", "Repeated Measures ANOVA"],
        risks: ["元认知测量依赖自陈报告"],
      },
    ],
  },
  "医学影像中的AI偏差": {
    "Population Gap": [
      {
        question: "医学影像 AI 在不同种族与性别子群体中的诊断性能差异有多大？",
        logic: "将「少数族裔覆盖不足」转化为可量化 subgroup 性能差异的研究问题。",
        contribution: "为医学 AI 公平性评估提供子群体层面的实证证据。",
        practicalValue: "帮助监管机构制定影像 AI 审批中的公平性要求。",
        hypothesis: "模型在少数族裔子群体上的 AUC 显著低于主流群体。",
        difficulty: "Medium",
        data: ["多中心影像数据", "人口统计学标签", "病理金标准"],
        methods: ["Subgroup Analysis", "Fairness Metrics", "Bootstrap Confidence Intervals"],
        risks: ["子群体样本量不足导致估计不稳定"],
      },
      {
        question: "增加少数族裔训练样本能否有效缩小医学影像 AI 的诊断性能差距？",
        logic: "从代表不足问题推进到可检验的数据干预策略。",
        contribution: "评估数据层面公平性干预的实际效果。",
        practicalValue: "指导数据集构建与模型训练中的采样策略。",
        hypothesis: "定向过采样少数族裔样本可缩小但不能完全消除性能差距。",
        difficulty: "High",
        data: ["平衡与不平衡训练集", "独立测试集", "子群体性能指标"],
        methods: ["Resampling Experiments", "Ablation Study", "Fairness-Aware Training"],
        risks: ["过采样可能导致过拟合"],
      },
      {
        question: "罕见病患群体在影像 AI 训练与测试中的最佳代表策略是什么？",
        logic: "聚焦边缘人群覆盖不足，形成可操作的采样与评估问题。",
        contribution: "补充罕见病场景下的 AI 公平性研究。",
        practicalValue: "为罕见病影像 AI 开发提供数据策略参考。",
        hypothesis: "联邦学习比简单数据合并更能改善罕见病子群体性能。",
        difficulty: "High",
        data: ["罕见病影像", "多中心联邦数据", "疾病标签"],
        methods: ["Federated Learning", "Transfer Learning", "Few-Shot Learning"],
        risks: ["罕见病标注质量与一致性难以保证"],
      },
    ],
    "Method Gap": [
      {
        question: "哪些公平性指标最适合评估医学影像 AI 的临床部署风险？",
        logic: "将评估指标不完善转化为指标比较与临床相关性验证问题。",
        contribution: "建立公平性指标选择与临床后果之间的关联。",
        practicalValue: "为 AI 医疗器械审批提供指标选择指南。",
        hypothesis: "equalized odds 比 demographic parity 更能预测临床决策偏差。",
        difficulty: "Medium",
        data: ["模型预测结果", "子群体标签", "临床决策记录"],
        methods: ["Metric Comparison", "Simulation Study", "Expert Evaluation"],
        risks: ["临床决策数据获取受隐私限制"],
      },
      {
        question: "模型校准度在不同子群体间的差异如何影响临床诊断阈值选择？",
        logic: "从 aggregate 指标转向 calibration 与子群体决策阈值问题。",
        contribution: "连接统计公平性与临床决策实践。",
        practicalValue: "帮助放射科医生调整不同患者群体的诊断阈值。",
        hypothesis: "未校准的模型在特定子群体中导致系统性过度诊断或漏诊。",
        difficulty: "High",
        data: ["预测概率", "真实标签", "子群体协变量"],
        methods: ["Calibration Analysis", "Decision Curve Analysis", "Threshold Optimization"],
        risks: ["阈值调整可能违反监管合规要求"],
      },
      {
        question: "多中心外部验证中如何系统报告 subgroup fairness？",
        logic: "将方法缺口转化为可复用的报告规范与验证流程问题。",
        contribution: "推动医学 AI 公平性报告的标准化。",
        practicalValue: "为期刊审稿与监管审查提供报告模板。",
        hypothesis: "标准化 subgroup 报告可显著降低跨研究结论不可比的问题。",
        difficulty: "Low",
        data: ["多中心验证结果", "子群体分层数据", "报告模板"],
        methods: ["Systematic Review", "Reporting Guideline Development", "Meta-Analysis"],
        risks: ["现有研究报告质量参差不齐"],
      },
    ],
    "Temporal Gap": [
      {
        question: "医学影像 AI 在扫描设备升级后性能衰减的幅度与机制是什么？",
        logic: "将跨设备泛化不足转化为设备变更前后的性能追踪问题。",
        contribution: "揭示设备升级对 AI 部署稳定性的影响。",
        practicalValue: "为医院 AI 系统维护与重训练提供决策依据。",
        hypothesis: "设备升级后 6 个月内模型 AUC 平均下降 5–15%。",
        difficulty: "Medium",
        data: ["升级前后影像", "设备元数据", "模型预测日志"],
        methods: ["Before-After Study", "Domain Adaptation", "Performance Monitoring"],
        risks: ["升级时间点与患者构成变化可能混淆"],
      },
      {
        question: "持续部署中的概念漂移能否通过在线监测指标提前预警？",
        logic: "针对时效性不足，建立部署期间性能变化的预警机制。",
        contribution: "补充医学 AI 生命周期管理的动态监测方法。",
        practicalValue: "降低因模型漂移导致的临床风险。",
        hypothesis: "预测分布偏移指标可在性能显著下降前 2–4 周发出预警。",
        difficulty: "High",
        data: ["部署日志", "预测分布统计", "定期验证标签"],
        methods: ["Drift Detection", "Control Charts", "Sequential Testing"],
        risks: ["预警阈值设定需要大量历史数据"],
      },
      {
        question: "域适应方法能否有效恢复跨时期、跨设备的模型性能？",
        logic: "将泛化失败问题转化为可评估的技术修复策略。",
        contribution: "比较不同域适应策略在医学影像中的实际效果。",
        practicalValue: "为模型更新与迁移提供技术路径参考。",
        hypothesis: "基于少量目标域标注数据的微调优于无监督域适应。",
        difficulty: "Medium",
        data: ["源域与目标域影像", "有限标注样本", "性能指标"],
        methods: ["Domain Adaptation", "Fine-Tuning", "Cross-Validation"],
        risks: ["目标域标注成本仍然较高"],
      },
    ],
    "Theoretical Gap": [
      {
        question: "算法 subgroup 性能差异是否转化为可测量的临床结局不平等？",
        logic: "将理论关联不清转化为算法偏差与患者结局之间的实证检验。",
        contribution: "建立 AI 公平性研究与健康公平理论的桥梁。",
        practicalValue: "为卫生政策制定者评估 AI 部署的公平性影响提供证据。",
        hypothesis: "模型偏差较大的子群体患者延误诊断率显著更高。",
        difficulty: "High",
        data: ["AI 辅助诊断记录", "患者临床结局", "子群体标签"],
        methods: ["Causal Inference", "Propensity Score Matching", "Longitudinal Outcome Tracking"],
        risks: ["临床结局追踪周期长且混淆因素多"],
      },
      {
        question: "临床决策中 AI 辅助如何与医生偏见交互影响最终诊断？",
        logic: "从算法层面推进到人机协作决策中的偏差放大机制。",
        contribution: "揭示 AI 偏差在真实临床工作流中的传播路径。",
        practicalValue: "优化 AI 辅助界面以减少偏差放大。",
        hypothesis: "医生对 AI 建议的过度依赖会放大模型在特定子群体上的错误。",
        difficulty: "High",
        data: ["诊断决策记录", "AI 建议日志", "医生特征变量"],
        methods: ["Randomized Controlled Trial", "Decision Analysis", "Mediation Analysis"],
        risks: ["RCT 设计受伦理与临床流程限制"],
      },
      {
        question: "健康公平理论框架如何指导医学影像 AI 的算法审计实践？",
        logic: "将理论解释不足转化为理论—实践整合的操作框架问题。",
        contribution: "推动 AI 审计从技术指标走向社会公平目标。",
        practicalValue: "为 AI 伦理审查委员会提供审计清单。",
        hypothesis: "整合社会决定因素框架的审计比纯技术指标审计更能识别临床风险。",
        difficulty: "Medium",
        data: ["审计报告", "临床结局", "社会决定因素指标"],
        methods: ["Framework Development", "Case Study", "Comparative Audit"],
        risks: ["理论框架操作化存在主观性"],
      },
    ],
  },
  "因果推断中的网络干扰": {
    "Population Gap": [
      {
        question: "大规模在线社交网络中处理效应的 spillover 范围有多大？",
        logic: "将「大规模网络场景研究不足」转化为可估计的干扰半径问题。",
        contribution: "扩展网络干扰方法到百万级节点的真实平台场景。",
        practicalValue: "为社交平台政策评估提供方法参考。",
        hypothesis: "干扰效应在 2–3 跳邻居内显著，之后快速衰减。",
        difficulty: "High",
        data: ["平台网络拓扑", "处理分配记录", "结果变量"],
        methods: ["Network Experiment", "Spillover Estimation", "Graph Sampling"],
        risks: ["完整网络不可观测需依赖采样"],
      },
      {
        question: "稀疏大图上的 spillover 估计方法在计算效率与偏差之间如何权衡？",
        logic: "针对大规模网络的方法缺口，比较不同估计策略的适用边界。",
        contribution: "为大规模网络因果推断提供方法选择指南。",
        practicalValue: "降低平台级实验分析的计算门槛。",
        hypothesis: "基于邻居采样的估计量在稀疏图上偏差可控且计算可行。",
        difficulty: "Medium",
        data: ["模拟与真实网络", "处理与结果数据", "计算时间记录"],
        methods: ["Simulation Study", "Scalable Inference", "Bias-Variance Tradeoff Analysis"],
        risks: ["模拟网络与真实网络结构差异可能影响结论"],
      },
      {
        question: "不同网络密度条件下 spillover 效应的异质性如何？",
        logic: "从人群/场景覆盖不足推进到网络结构调节效应问题。",
        contribution: "揭示网络拓扑对干扰效应的调节机制。",
        practicalValue: "帮助研究者根据网络特征选择合适方法。",
        hypothesis: "高密度网络中 spillover 效应更强但衰减更快。",
        difficulty: "Medium",
        data: ["多网络数据集", "密度指标", "处理效应估计"],
        methods: ["Heterogeneity Analysis", "Meta-Analysis", "Network Statistics"],
        risks: ["跨网络比较的可比性需要谨慎处理"],
      },
    ],
    "Method Gap": [
      {
        question: "当 SUTVA 不成立时，如何分解 direct effect 与 spillover effect？",
        logic: "将 SUTVA 违背下的识别难题转化为效应分解的可估计问题。",
        contribution: "提供可操作的 direct/spillover 效应分解框架。",
        practicalValue: "帮助政策制定者理解干预的直接与间接影响。",
        hypothesis: "在多数社交干预中，spillover effect 占总效应的 30–50%。",
        difficulty: "High",
        data: ["随机实验数据", "网络结构", "多层级结果"],
        methods: ["Effect Decomposition", "Instrumental Variables on Networks", "Randomization Inference"],
        risks: ["分解假设（如 interference radius）难以验证"],
      },
      {
        question: "观察性数据中如何稳健估计存在网络干扰的因果效应？",
        logic: "将方法缺口从实验场景扩展到观察性研究。",
        contribution: "补充网络干扰下的观察性因果推断工具箱。",
        practicalValue: "利用现有平台数据开展因果分析。",
        hypothesis: "结合网络结构的双重稳健估计量比单一调整策略偏差更小。",
        difficulty: "High",
        data: ["观察性网络数据", "协变量", "处理与结果"],
        methods: ["Doubly Robust Estimation", "Propensity Score on Networks", "Sensitivity Analysis"],
        risks: ["未观测混淆与网络形成过程难以完全控制"],
      },
      {
        question: "不同干扰估计方法在同一数据集上的结论一致性如何？",
        logic: "针对方法选择缺乏指南的问题，开展系统性方法比较。",
        contribution: "为研究者选择网络干扰估计方法提供实证依据。",
        practicalValue: "减少因方法选择导致的结论分歧。",
        hypothesis: "基于 exposure mapping 的方法对干扰半径假设更敏感。",
        difficulty: "Medium",
        data: ["公开网络实验数据", "多种估计结果", "敏感性参数"],
        methods: ["Method Comparison", "Replication Study", "Monte Carlo Simulation"],
        risks: ["公开数据集场景有限可能限制推广性"],
      },
    ],
    "Temporal Gap": [
      {
        question: "动态演化网络中 spillover 效应如何随时间变化？",
        logic: "将静态网络假设推进到时间维度上的干扰效应追踪。",
        contribution: "建立动态网络干扰效应的估计与解释框架。",
        practicalValue: "为长期政策干预的效果评估提供方法支持。",
        hypothesis: "spillover 效应在干预初期最强，随后因网络重组而衰减。",
        difficulty: "High",
        data: ["纵向网络快照", "多波次处理分配", "时间序列结果"],
        methods: ["Temporal Network Analysis", "Dynamic Causal Model", "Panel Data Methods"],
        risks: ["纵向网络数据采集成本极高"],
      },
      {
        question: "网络边形成与处理分配同时发生时，如何识别因果效应？",
        logic: "针对动态网络中的选择偏差，形成可检验的识别策略。",
        contribution: "解决网络内生形成带来的因果识别难题。",
        practicalValue: "适用于平台推荐、社交连接等内生网络场景。",
        hypothesis: "工具变量策略可有效分离网络形成与处理效应。",
        difficulty: "High",
        data: ["网络形成日志", "处理记录", "工具变量"],
        methods: ["Network Formation Model", "Instrumental Variables", "Structural Estimation"],
        risks: ["有效工具变量难以找到"],
      },
      {
        question: "静态网络估计量对动态干扰过程的偏差有多大？",
        logic: "量化时效性不足带来的方法偏差，指导估计量选择。",
        contribution: "评估静态方法在动态场景中的可靠性。",
        practicalValue: "提醒研究者在动态网络中谨慎使用静态估计量。",
        hypothesis: "静态估计量在快速演化网络中可产生方向性偏差。",
        difficulty: "Medium",
        data: ["动态网络模拟", "静态与动态估计对比", "偏差量化指标"],
        methods: ["Simulation Study", "Bias Analysis", "Robustness Check"],
        risks: ["模拟参数设定影响偏差估计"],
      },
    ],
    "Theoretical Gap": [
      {
        question: "信息扩散与同辈压力在网络干扰传播中分别扮演什么角色？",
        logic: "将机制解释不足转化为可区分的信息型与行为型干扰问题。",
        contribution: "建立干扰效应与社会传播机制的对应关系。",
        practicalValue: "帮助设计针对性干预以减少负面 spillover。",
        hypothesis: "信息型干扰衰减快于行为型干扰，但影响范围更广。",
        difficulty: "High",
        data: ["信息暴露日志", "行为模仿指标", "网络位置数据"],
        methods: ["Mechanism Decomposition", "Mediation on Networks", "Mixed Methods"],
        risks: ["机制变量难以精确分离测量"],
      },
      {
        question: "网络中心性能否预测个体受到 spillover 效应的强度？",
        logic: "从理论缺口出发，检验网络位置与干扰强度的关系。",
        contribution: "连接社会网络理论与因果推断实践。",
        practicalValue: "为精准干预目标选择提供网络位置依据。",
        hypothesis: "高中介中心性节点的 spillover 效应强于边缘节点。",
        difficulty: "Medium",
        data: ["网络中心性指标", "个体处理与结果", "邻居处理状态"],
        methods: ["Centrality Analysis", "Interaction Effects", "Network Regression"],
        risks: ["中心性与处理分配可能内生相关"],
      },
      {
        question: "如何构建整合 direct 与 spillover 效应的理论解释模型？",
        logic: "将分散的效应估计推进到统一的理论框架。",
        contribution: "提供网络干扰研究的概念整合与理论指导。",
        practicalValue: "为跨学科研究（社会学、经济学、CS）提供共同语言。",
        hypothesis: "整合模型比单独报告 direct/spillover 效应更能解释干预总效果。",
        difficulty: "Medium",
        data: ["多场景实验数据", "理论模型参数", "模型拟合指标"],
        methods: ["Theoretical Modeling", "Model Comparison", "Cross-Context Validation"],
        risks: ["理论模型可能过度简化真实社会过程"],
      },
    ],
  },
};

const topicFallbackGaps = {
  "大模型在教育中的应用": {
    name: "弱势学生群体研究不足", type: "Population Gap", priority: "High",
    description: "当前关于大模型辅助学习的研究多集中于普通高校学生，对不同社会经济背景学生群体的差异化影响研究不足。",
    scores: { novelty: "High", significance: "High", feasibility: "Medium", evidence: "Strong" },
    papers: [["Paper A", "Zhang et al. (2025)", "GenAI adoption in higher education", "普通高校本科生样本"]],
    findings: ["多数研究发现大模型辅助学习与学习参与度呈正相关。"],
    limitations: ["缺少低收入、农村及第一代大学生群体的分层分析。"],
    contradictions: ["大模型可能缩小资源差距，也可能因数字素养差异扩大不平等。"],
  },
  "医学影像中的AI偏差": {
    name: "少数族裔与边缘人群覆盖不足", type: "Population Gap", priority: "High",
    description: "医学影像 AI 训练数据以欧美主流人群为主，对少数族裔、低收入地区及罕见病患群体的代表性不足。",
    scores: { novelty: "High", significance: "High", feasibility: "Medium", evidence: "Strong" },
    papers: [["Paper A", "Obermeyer et al. (2024)", "Bias in clinical prediction models", "以美国商业保险数据为主"]],
    findings: ["主流公开影像数据集存在显著的人口统计学偏差。"],
    limitations: ["多数研究未报告按种族、性别、年龄分层的性能指标。"],
    contradictions: ["数据增强可缓解偏差，但无法弥补结构性代表不足。"],
  },
  "因果推断中的网络干扰": {
    name: "大规模社交网络场景研究不足", type: "Population Gap", priority: "High",
    description: "现有网络干扰方法多在小规模或模拟网络中验证，对百万级节点真实社交平台的适用性研究不足。",
    scores: { novelty: "High", significance: "High", feasibility: "Low", evidence: "Strong" },
    papers: [["Paper A", "Aronow & Samii (2024)", "Estimating spillover effects", "小规模模拟网络"]],
    findings: ["真实社交平台网络结构动态变化，静态网络假设普遍不成立。"],
    limitations: ["大规模网络的完整拓扑结构通常不可观测。"],
    contradictions: ["局部干扰假设在大规模网络中结论因平台而异。"],
  },
};

function getFallbackGap() {
  return topicFallbackGaps[topicKey] || topicFallbackGaps[DEFAULT_TOPIC];
}

function readSelectedGaps() {
  const raw = localStorage.getItem("selectedGaps");
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [getFallbackGap()];
  } catch {
    return [getFallbackGap()];
  }
}

function genericQuestions(gap) {
  const domainHints = {
    "大模型在教育中的应用": "大模型辅助学习",
    "医学影像中的AI偏差": "医学影像 AI 诊断",
    "因果推断中的网络干扰": "网络干扰下的因果效应",
  };
  const domain = domainHints[topicKey] || "该研究方向";
  return [
    {
      question: `在不同情境下，${gap.name}如何影响${domain}的实际效果？`,
      logic: `将「${gap.name}」转化为可比较不同情境与效果差异的研究问题。`,
      contribution: "补充现有研究的情境边界与解释范围。",
      practicalValue: "为后续研究设计提供聚焦方向。",
      hypothesis: `不同情境下，${domain}的效果存在显著差异。`,
      difficulty: "Medium",
      data: ["核心结果数据", "情境变量", "协变量"],
      methods: ["Comparative Study", "Regression Analysis", "Sensitivity Analysis"],
      risks: ["情境变量定义需要清晰", "样本可比性需要控制"],
    },
    {
      question: `哪些机制可以解释「${gap.name}」在${domain}中的作用？`,
      logic: `把描述性的 Gap 推进为机制解释问题，明确中介变量与作用路径。`,
      contribution: "建立从问题识别到机制解释的理论链条。",
      practicalValue: "帮助研究者为干预设计提供理论依据。",
      hypothesis: "关键中介变量在核心过程与结果之间发挥显著作用。",
      difficulty: "High",
      data: ["机制变量测量", "过程数据", "结果数据"],
      methods: ["Mediation Analysis", "Structural Equation Modeling", "Mixed Methods"],
      risks: ["机制变量测量复杂", "因果解释需要额外设计"],
    },
    {
      question: `针对「${gap.name}」，何种研究设计最能填补当前证据空白？`,
      logic: `将现有研究不足转化为可检验的设计比较问题。`,
      contribution: "从问题识别推进到可操作的证据生成策略。",
      practicalValue: "为研究方案选择提供直接参考。",
      hypothesis: "更 rigorous 的研究设计将显著改变当前结论的可靠性。",
      difficulty: "Medium",
      data: ["设计对比数据", "方法学指标", "效应估计"],
      methods: ["Quasi-experimental Design", "Method Comparison", "Power Analysis"],
      risks: ["设计实施可能受资源约束"],
    },
  ];
}

const selectedGaps = readSelectedGaps();
let activeGap = 0;
let activeRQ = 0;
const selectedRQIds = new Set();

try {
  const savedQuestions = JSON.parse(localStorage.getItem("selectedResearchQuestions") || "[]");
  if (Array.isArray(savedQuestions)) {
    savedQuestions.forEach((question) => {
      if (question?.id) selectedRQIds.add(question.id);
    });
  }
} catch {
  localStorage.removeItem("selectedResearchQuestions");
}

function getTemplates() {
  return topicToTemplates[topicKey] || topicToTemplates[DEFAULT_TOPIC];
}

function questionsForGap(gap, gapIndex) {
  const templates = getTemplates();
  const source = templates[gap.type] || genericQuestions(gap);
  const fallback = getFallbackGap();
  return source.map((item, index) => ({
    id: `${topicKey.replace(/\s+/g, "-")}-gap-${gapIndex + 1}-rq-${index + 1}`,
    ...item,
    gapToRQLogic: item.logic,
    requiredData: item.data,
    suggestedMethods: item.methods,
    riskNotes: item.risks,
    relatedGap: gap.name,
    gapType: gap.type,
    priority: gap.priority || "Medium",
    evidenceSupport: gap.scores?.evidence || "Medium",
    researchTopic: getCurrentTopic(),
    evidence: {
      papers: gap.papers || fallback.papers,
      findings: gap.findings || fallback.findings,
      limitations: gap.limitations || fallback.limitations,
      contradictions: gap.contradictions || fallback.contradictions,
    },
  }));
}

const questionGroups = selectedGaps.map(questionsForGap);

function renderProjectTopic() {
  const topicEl = document.querySelector("#project-topic");
  if (topicEl) topicEl.textContent = getCurrentTopic();
}

function renderGapList() {
  document.querySelector("#rq-gap-list").innerHTML = selectedGaps.map((gap, index) => `
    <article class="rq-gap-card ${index === activeGap ? "selected" : ""}" data-gap-index="${index}">
      <div><span class="gap-type">${gap.type}</span><strong class="priority-${(gap.priority || "Medium").toLowerCase()}">${gap.priority || "Medium"}</strong></div>
      <h3>${gap.name}</h3>
      <p>${gap.description}</p>
      <div class="rq-gap-scores">
        <span><small>Novelty</small><b>${gap.scores?.novelty || "High"}</b></span>
        <span><small>Significance</small><b>${gap.scores?.significance || "High"}</b></span>
        <span><small>Feasibility</small><b>${gap.scores?.feasibility || "Medium"}</b></span>
        <span><small>Evidence</small><b>${gap.scores?.evidence || "Strong"}</b></span>
      </div>
    </article>
  `).join("");
}

function renderCandidates() {
  const gap = selectedGaps[activeGap];
  document.querySelector("#rq-candidate-list").innerHTML = questionGroups[activeGap].map((rq, index) => `
    <article class="rq-card ${index === activeRQ ? "active" : ""}" data-rq-index="${index}">
      <div class="rq-card-head"><span>RQ${index + 1}</span><small>Related Gap · ${gap.type}</small></div>
      <h3>${rq.question}</h3>
      <div class="rq-logic"><small>Gap-to-RQ Logic</small><p>${rq.logic}</p></div>
      <div class="rq-card-grid">
        <div><small>Potential Contribution</small><p>${rq.contribution}</p></div>
        <div><small>Practical Value</small><p>${rq.practicalValue}</p></div>
      </div>
      <div class="rq-hypothesis"><small>Initial Hypothesis</small><p>${rq.hypothesis}</p></div>
      <div class="rq-card-footer">
        <span>Difficulty <b class="difficulty-${rq.difficulty.toLowerCase()}">${rq.difficulty}</b></span>
        <div>
          <button type="button" class="preview-rq" data-preview="${index}">Preview Package</button>
          <button type="button" class="select-rq ${selectedRQIds.has(rq.id) ? "selected" : ""}" data-select="${index}">${selectedRQIds.has(rq.id) ? "✓ Selected" : "＋ Select RQ"}</button>
        </div>
      </div>
    </article>
  `).join("");
}

function renderInsights() {
  const gap = selectedGaps[activeGap];
  const rq = questionGroups[activeGap][activeRQ];
  document.querySelector("#rq-insights").innerHTML = `
    <div class="insight-question"><span>RQ${activeRQ + 1}</span><h3>${rq.question}</h3><small>Ready for Research Package</small></div>
    <section class="insight-section"><h4>01 · Related Gap</h4><div class="insight-gap"><strong>${gap.name}</strong><span>${gap.type}</span><div><b class="priority-${(gap.priority || "Medium").toLowerCase()}">${gap.priority || "Medium"} Priority</b><b>${gap.scores?.evidence || "Strong"} Evidence</b></div></div></section>
    <section class="insight-section"><h4>02 · Gap-to-RQ Reasoning</h4><p>${rq.logic}</p></section>
    <section class="insight-section"><h4>03 · Potential Contribution</h4><ul><li><b>Theoretical</b>${rq.contribution}</li><li><b>Practical</b>${rq.practicalValue}</li></ul></section>
    <section class="insight-section"><h4>04 · Required Data</h4><div class="insight-tags">${rq.data.map(item => `<span>${item}</span>`).join("")}</div></section>
    <section class="insight-section"><h4>05 · Suggested Methods</h4><div class="insight-tags methods">${rq.methods.map(item => `<span>${item}</span>`).join("")}</div></section>
    <section class="insight-section"><h4>06 · Difficulty</h4><strong class="insight-difficulty difficulty-${rq.difficulty.toLowerCase()}">${rq.difficulty}</strong></section>
    <section class="insight-section"><h4>07 · Risk Notes</h4><ul>${rq.risks.map(item => `<li>${item}</li>`).join("")}</ul></section>
    <section class="insight-section evidence-continuity"><h4>08 · Evidence Support</h4><div><b>Supporting Papers</b><span>${rq.evidence.papers.length} linked sources</span></div><div><b>Key Findings</b><span>${rq.evidence.findings[0]}</span></div><div><b>Limitations</b><span>${rq.evidence.limitations[0]}</span></div></section>
  `;
}

function allQuestions() {
  return questionGroups.flat();
}

function selectedQuestions() {
  return allQuestions().filter(rq => selectedRQIds.has(rq.id));
}

function renderSelected() {
  const items = selectedQuestions();
  document.querySelector("#selected-rq-count").textContent = items.length;
  document.querySelector("#rq-action-count").textContent = items.length;
  document.querySelector("#selected-rq-list").innerHTML = items.length ? items.map((rq, index) => `
    <article class="selected-rq-card">
      <span class="selected-rq-number">RQ${index + 1}</span>
      <div><small>${rq.gapType} · ${rq.relatedGap}</small><strong>${rq.question}</strong><p>${rq.hypothesis}</p></div>
      <span class="difficulty-${rq.difficulty.toLowerCase()}">${rq.difficulty}</span>
      <button type="button" data-remove-rq="${rq.id}">Remove</button>
    </article>
  `).join("") : '<div class="summary-empty">选择 1–3 个 Research Questions，它们将组成最终 Research Package。</div>';
}

function initWorkspace() {
  renderProjectTopic();
  const hasGaps = selectedGaps.length > 0;
  document.querySelector("#context-gap-count").textContent = selectedGaps.length;
  document.querySelector("#rq-workspace").hidden = !hasGaps;
  document.querySelector("#selected-rq-section").hidden = !hasGaps;
  document.querySelector("#rq-actions").hidden = !hasGaps;
  document.querySelector("#rq-empty-state").hidden = hasGaps;
  if (!hasGaps) return;
  renderGapList();
  renderCandidates();
  renderInsights();
  renderSelected();
}

document.querySelector("#rq-gap-list").addEventListener("click", event => {
  const card = event.target.closest("[data-gap-index]");
  if (!card) return;
  activeGap = Number(card.dataset.gapIndex);
  activeRQ = 0;
  renderGapList();
  renderCandidates();
  renderInsights();
});

document.querySelector("#rq-candidate-list").addEventListener("click", event => {
  const card = event.target.closest("[data-rq-index]");
  if (!card) return;
  activeRQ = Number(card.dataset.rqIndex);
  const selectButton = event.target.closest("[data-select]");
  if (selectButton) {
    const rq = questionGroups[activeGap][activeRQ];
    if (selectedRQIds.has(rq.id)) selectedRQIds.delete(rq.id);
    else if (selectedRQIds.size >= 3) {
      window.alert("Please select up to 3 research questions.");
      return;
    } else selectedRQIds.add(rq.id);
    renderCandidates();
    renderSelected();
  } else {
    renderCandidates();
  }
  renderInsights();
});

document.querySelector("#selected-rq-list").addEventListener("click", event => {
  const button = event.target.closest("[data-remove-rq]");
  if (!button) return;
  selectedRQIds.delete(button.dataset.removeRq);
  renderCandidates();
  renderSelected();
});

document.querySelector("#generate-package").addEventListener("click", () => {
  const items = selectedQuestions();
  if (!items.length) {
    window.alert("Please select at least one research question before generating the Research Package.");
    return;
  }
  localStorage.setItem("selectedResearchQuestions", JSON.stringify(items));
  localStorage.setItem("currentResearchTopic", getCurrentTopic());
  window.location.href = "research-package.html";
});

initWorkspace();
