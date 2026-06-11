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

const topicDefaults = {
  "大模型在教育中的应用": {
    gap: {
      name: "弱势学生群体研究不足", type: "Population Gap", priority: "High",
      description: "当前关于大模型辅助学习的研究多集中于普通高校学生，对不同社会经济背景学生群体的差异化影响研究不足。",
      scores: { novelty: "High", significance: "High", feasibility: "Medium", evidence: "Strong" },
    },
    rq: {
      question: "大模型辅助学习对不同社会经济背景的 K12 学生学习效果有何影响？",
      gapToRQLogic: "将弱势学生群体研究不足转化为不同社会经济背景学生是否存在学习效果差异的可研究问题。",
      logic: "将弱势学生群体研究不足转化为不同社会经济背景学生是否存在学习效果差异的可研究问题。",
      hypothesis: "不同社会经济背景的学生从大模型辅助学习中获得的收益存在差异。",
      contribution: "将教育 AI 研究拓展到教育公平与弱势学生群体场景。",
      practicalValue: "为学校制定更包容的 AI 学习工具使用策略提供依据。",
      evidence: {
        papers: [["Paper A", "Zhang et al. (2025)", "GenAI adoption in higher education"], ["Paper B", "Wang & Lee (2024)", "LLM-assisted learning outcomes"], ["Paper C", "Martinez et al. (2025)", "AI access and student engagement"]],
        findings: ["多数研究发现大模型辅助学习与学习参与度呈正相关。", "现有样本主要来自资源较充足的高校。"],
        limitations: ["缺少低收入、农村及第一代大学生群体的分层分析。"],
        contradictions: ["大模型可能缩小资源差距，也可能因数字素养差异扩大不平等。"],
      },
    },
    summary: "围绕生成式 AI 对大学生深度学习行为的影响机制，形成初步研究机会与证据链。",
    designs: [
      ["A", "Survey Study", "问卷调查 + 学业表现数据", "Regression / Heterogeneity Analysis", "样本覆盖范围广，便于比较群体差异", "自陈偏差与因果解释有限", "Medium"],
      ["B", "Quasi-experimental Study", "前后测 + 干预组与对照组", "Difference-in-Differences", "更接近因果识别，可评估真实干预效果", "实施协调和组间可比性要求较高", "High"],
      ["C", "Mixed Methods Study", "问卷 + 访谈 + 使用日志", "Sequential Explanatory Design", "同时解释效果大小与作用机制", "数据整合与研究周期较长", "High"],
    ],
  },
  "医学影像中的AI偏差": {
    gap: {
      name: "少数族裔与边缘人群覆盖不足", type: "Population Gap", priority: "High",
      description: "医学影像 AI 训练数据以欧美主流人群为主，对少数族裔、低收入地区及罕见病患群体的代表性不足。",
      scores: { novelty: "High", significance: "High", feasibility: "Medium", evidence: "Strong" },
    },
    rq: {
      question: "医学影像 AI 在不同种族与性别子群体中的诊断性能差异有多大？",
      gapToRQLogic: "将少数族裔覆盖不足转化为可量化 subgroup 性能差异的研究问题。",
      logic: "将少数族裔覆盖不足转化为可量化 subgroup 性能差异的研究问题。",
      hypothesis: "模型在少数族裔子群体上的 AUC 显著低于主流群体。",
      contribution: "为医学 AI 公平性评估提供子群体层面的实证证据。",
      practicalValue: "帮助监管机构制定影像 AI 审批中的公平性要求。",
      evidence: {
        papers: [["Paper A", "Obermeyer et al. (2024)", "Bias in clinical prediction models"], ["Paper B", "Larrazabal et al. (2023)", "Gender imbalance in chest X-ray datasets"], ["Paper C", "Wu et al. (2025)", "Fairness in dermatology AI"]],
        findings: ["主流公开影像数据集存在显著的人口统计学偏差。", "模型在少数族裔子群体上的诊断性能普遍低于主流群体。"],
        limitations: ["多数研究未报告按种族、性别、年龄分层的性能指标。"],
        contradictions: ["数据增强可缓解偏差，但无法弥补结构性代表不足。"],
      },
    },
    summary: "围绕医学影像 AI 的算法公平性与子群体性能差异，形成可与临床团队讨论的研究机会与证据链。",
    designs: [
      ["A", "Subgroup Fairness Audit", "多中心影像 + 人口统计标签", "Equalized Odds / Calibration Analysis", "直接评估子群体公平性", "子群体样本量不足时统计功效受限", "Medium"],
      ["B", "Multi-Site External Validation", "跨设备跨机构验证集", "Domain Adaptation + Performance Monitoring", "检验模型泛化与偏差稳定性", "多中心协调与数据合规成本高", "High"],
      ["C", "Clinical Outcome Linkage", "AI 预测 + 临床结局追踪", "Causal Inference + Propensity Matching", "连接算法偏差与患者结局", "长期追踪与伦理审批周期长", "High"],
    ],
  },
  "因果推断中的网络干扰": {
    gap: {
      name: "大规模社交网络场景研究不足", type: "Population Gap", priority: "High",
      description: "现有网络干扰方法多在小规模或模拟网络中验证，对百万级节点真实社交平台的适用性研究不足。",
      scores: { novelty: "High", significance: "High", feasibility: "Low", evidence: "Strong" },
    },
    rq: {
      question: "大规模在线社交网络中处理效应的 spillover 范围有多大？",
      gapToRQLogic: "将大规模网络场景研究不足转化为可估计的干扰半径问题。",
      logic: "将大规模网络场景研究不足转化为可估计的干扰半径问题。",
      hypothesis: "干扰效应在 2–3 跳邻居内显著，之后快速衰减。",
      contribution: "扩展网络干扰方法到百万级节点的真实平台场景。",
      practicalValue: "为社交平台政策评估提供方法参考。",
      evidence: {
        papers: [["Paper A", "Aronow & Samii (2024)", "Estimating spillover effects"], ["Paper B", "Eckles et al. (2023)", "Design and analysis of experiments in networks"], ["Paper C", "Li et al. (2025)", "Spillover on social media platforms"]],
        findings: ["真实社交平台网络结构动态变化，静态网络假设普遍不成立。", "现有实证研究多局限于校园或社区级小规模网络。"],
        limitations: ["大规模网络的完整拓扑结构通常不可观测。"],
        contradictions: ["局部干扰假设在大规模网络中结论因平台而异。"],
      },
    },
    summary: "围绕网络干扰下的因果识别与 spillover 效应估计，形成可与方法学团队深入讨论的研究准备材料。",
    designs: [
      ["A", "Network Randomized Experiment", "平台 A/B 测试 + 网络拓扑", "Spillover Effect Estimation", "直接识别干扰效应", "完整网络数据获取受限", "High"],
      ["B", "Scalable Inference Study", "大规模稀疏网络采样", "Graph Sampling + Doubly Robust Estimation", "兼顾计算效率与估计偏差", "采样策略影响估计性质", "Medium"],
      ["C", "Dynamic Network Panel", "纵向网络快照 + 多波次处理", "Temporal Network Causal Model", "捕捉动态干扰演化", "数据采集成本极高", "High"],
    ],
  },
};

const defaults = topicDefaults[topicKey] || topicDefaults[DEFAULT_TOPIC];
const defaultGap = defaults.gap;
const defaultRQ = {
  id: "default-rq-1",
  question: defaults.rq.question,
  relatedGap: defaultGap.name,
  gapType: defaultGap.type,
  gapToRQLogic: defaults.rq.gapToRQLogic,
  logic: defaults.rq.logic,
  contribution: defaults.rq.contribution,
  practicalValue: defaults.rq.practicalValue,
  hypothesis: defaults.rq.hypothesis,
  difficulty: "Medium",
  requiredData: [],
  suggestedMethods: [],
  riskNotes: [],
  evidenceSupport: "Strong",
  evidence: defaults.rq.evidence,
};

function readArray(key, fallbackOnError) {
  const raw = localStorage.getItem(key);
  if (!raw) return [];
  try {
    const value = JSON.parse(raw);
    return Array.isArray(value) ? value : fallbackOnError;
  } catch {
    return fallbackOnError;
  }
}

const gaps = readArray("selectedGaps", [defaultGap]);
const questions = readArray("selectedResearchQuestions", [defaultRQ]);

function scoreValue(gap, key, fallback) {
  return gap.scores?.[key] || fallback;
}

function renderPackage() {
  const hasQuestions = questions.length > 0;
  document.querySelector("#package-content").hidden = !hasQuestions;
  document.querySelector("#package-empty-state").hidden = hasQuestions;
  if (!hasQuestions) return;

  const topic = getCurrentTopic();
  const projectNameEl = document.querySelector("#package-project-name");
  if (projectNameEl) projectNameEl.textContent = topic;

  const primary = questions[0];
  const relatedGap = gaps.find(gap => gap.name === primary.relatedGap) || gaps[0] || defaultGap;
  const evidence = primary.evidence || defaultRQ.evidence;
  document.querySelector("#package-gap-count").textContent = gaps.length || 1;
  document.querySelector("#package-rq-count").textContent = questions.length;

  document.querySelector("#package-gap").innerHTML = `
    <article class="package-gap-detail">
      <div><span class="gap-type">${relatedGap.type || primary.gapType}</span><span class="summary-priority priority-${(relatedGap.priority || "High").toLowerCase()}">${relatedGap.priority || "High"} Priority</span></div>
      <h3>${relatedGap.name || primary.relatedGap}</h3><p>${relatedGap.description || defaultGap.description}</p>
      <div class="package-score-row"><span><small>Novelty</small><b>${scoreValue(relatedGap,"novelty","High")}</b></span><span><small>Significance</small><b>${scoreValue(relatedGap,"significance","High")}</b></span><span><small>Feasibility</small><b>${scoreValue(relatedGap,"feasibility","Medium")}</b></span><span><small>Evidence Support</small><b>${scoreValue(relatedGap,"evidence",primary.evidenceSupport || "Strong")}</b></span></div>
    </article>`;

  document.querySelector("#package-questions").innerHTML = questions.map((rq, index) => `
    <article class="package-rq-item ${index === 0 ? "primary" : ""}">
      <span>${index === 0 ? "PRIMARY RQ" : `SECONDARY RQ ${index}`}</span>
      <h3>${rq.question}</h3>
      <div><small>Related Gap</small><strong>${rq.gapType} · ${rq.relatedGap}</strong></div>
      <div><small>Gap-to-RQ Logic</small><p>${rq.gapToRQLogic || rq.logic}</p></div>
      <b class="difficulty-${rq.difficulty.toLowerCase()}">${rq.difficulty} Difficulty</b>
    </article>`).join("");

  document.querySelector("#package-hypotheses").innerHTML = questions.map((rq, index) => `
    <article><span>H${index + 1}</span><div><small>For ${index === 0 ? "Primary RQ" : `Secondary RQ ${index}`}</small><p>${rq.hypothesis}</p></div></article>`).join("");

  const sections = [
    ["Supporting Papers", evidence.papers || defaultRQ.evidence.papers],
    ["Key Findings", evidence.findings || defaultRQ.evidence.findings],
    ["Limitations", evidence.limitations || defaultRQ.evidence.limitations],
    ["Contradictions", evidence.contradictions || defaultRQ.evidence.contradictions],
  ];
  document.querySelector("#package-evidence").innerHTML = sections.map(([title, items], sectionIndex) => `
    <article class="package-evidence-card"><span>0${sectionIndex + 1}</span><h3>${title}</h3>
      ${title === "Supporting Papers"
        ? items.map(paper => `<div class="package-paper"><b>${paper[0]}</b><p>${paper[1]}</p><small>${paper[2]}</small></div>`).join("")
        : `<ul>${items.map(item => `<li>${item}</li>`).join("")}</ul>`}
    </article>`).join("");

  const designs = defaults.designs;
  document.querySelector("#design-options").innerHTML = designs.map(item => `
    <article><span>OPTION ${item[0]}</span><h3>${item[1]}</h3><dl><div><dt>Data Source</dt><dd>${item[2]}</dd></div><div><dt>Method</dt><dd>${item[3]}</dd></div><div><dt>Strength</dt><dd>${item[4]}</dd></div><div><dt>Risk</dt><dd>${item[5]}</dd></div></dl><b class="difficulty-${item[6].toLowerCase()}">${item[6]} Difficulty</b></article>`).join("");
}

function showToast(message) {
  const toast = document.querySelector("#package-toast");
  toast.textContent = message;
  toast.classList.add("visible");
  setTimeout(() => toast.classList.remove("visible"), 2200);
}

document.querySelectorAll(".package-export").forEach(button => button.addEventListener("click", () => showToast("Research Package exported successfully.")));
document.querySelectorAll(".package-share").forEach(button => button.addEventListener("click", () => showToast("Share link copied.")));
renderPackage();
