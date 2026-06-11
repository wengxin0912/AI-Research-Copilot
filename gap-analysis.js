const topicToGapData = {
  "大模型在教育中的应用": [
    {
      type: "Population Gap",
      name: "弱势学生群体研究不足",
      description: "当前关于大模型辅助学习的研究多集中于普通高校学生，对不同社会经济背景学生群体的差异化影响研究不足。",
      scores: { novelty: "High", significance: "High", feasibility: "Medium", evidence: "Strong" },
      papers: [
        ["Paper A", "Zhang et al. (2025)", "GenAI adoption in higher education", "普通高校本科生样本 · n=1,204"],
        ["Paper B", "Wang & Lee (2024)", "LLM-assisted learning outcomes", "重点高校学生样本 · n=486"],
        ["Paper C", "Martinez et al. (2025)", "AI access and student engagement", "未报告家庭社会经济背景"],
      ],
      findings: [
        "多数研究发现大模型辅助学习与学习参与度呈正相关。",
        "现有样本主要来自城市地区与资源较充足的高校。",
        "工具使用效果受到数字素养与使用频率影响。",
      ],
      limitations: [
        "缺少低收入、农村及第一代大学生群体的分层分析。",
        "社会经济背景变量在多数研究中未被测量或报告。",
      ],
      contradictions: [
        "部分研究认为大模型缩小资源差距，另一些研究则发现数字素养差异可能扩大不平等。",
      ],
    },
    {
      type: "Method Gap",
      name: "研究方法较为单一",
      description: "现有研究多依赖横断面问卷，缺少纵向追踪和准实验设计。",
      scores: { novelty: "Medium", significance: "High", feasibility: "High", evidence: "Strong" },
      papers: [
        ["Paper A", "Chen et al. (2025)", "Student perceptions of ChatGPT", "横断面问卷 · n=892"],
        ["Paper B", "Kim et al. (2024)", "Acceptance of generative AI", "自陈数据 · 单一时间点"],
        ["Paper C", "Brown & Davis (2025)", "AI use and academic performance", "相关性设计 · n=641"],
      ],
      findings: [
        "约 42% 的研究采用横断面 Survey。",
        "学习效果通常通过自陈量表而非客观行为数据测量。",
        "因果推断与纵向研究在当前文献集合中占比较低。",
      ],
      limitations: [
        "无法区分大模型使用与学习结果之间的因果方向。",
        "短期态度测量难以反映持续使用后的行为变化。",
      ],
      contradictions: [
        "自陈数据普遍显示积极效果，但使用日志研究发现高频使用并不总能改善成绩。",
      ],
    },
    {
      type: "Temporal Gap",
      name: "研究数据时效性不足",
      description: "部分研究基于早期在线学习工具数据，无法充分反映大模型出现后的新学习行为。",
      scores: { novelty: "High", significance: "Medium", feasibility: "High", evidence: "Medium" },
      papers: [
        ["Paper A", "Liu et al. (2022)", "AI tutors in online learning", "数据采集于 2020-2021"],
        ["Paper B", "Smith et al. (2023)", "Automated feedback systems", "非生成式 AI 工具"],
        ["Paper C", "Garcia et al. (2024)", "Emerging use of ChatGPT", "早期探索性样本"],
      ],
      findings: [
        "部分高被引研究的数据采集早于生成式 AI 的普及。",
        "早期工具主要提供固定反馈，与对话式大模型交互差异明显。",
        "学生使用场景已从答案查询扩展到规划、反馈与共同创作。",
      ],
      limitations: [
        "旧数据难以覆盖多轮对话、提示策略等新型学习行为。",
        "工具能力快速变化使不同年份研究的可比性受到影响。",
      ],
      contradictions: [
        "早期研究发现使用频率较低，新近研究则报告大模型已成为日常学习工具。",
      ],
    },
    {
      type: "Theoretical Gap",
      name: "理论解释框架不足",
      description: "现有研究更关注效果评估，较少解释大模型如何影响学习动机、认知负荷和学习策略。",
      scores: { novelty: "High", significance: "High", feasibility: "Low", evidence: "Strong" },
      papers: [
        ["Paper A", "Park et al. (2025)", "GenAI and learning performance", "聚焦结果变量"],
        ["Paper B", "Wilson et al. (2024)", "Motivation in AI-supported learning", "理论机制未完整检验"],
        ["Paper C", "He et al. (2025)", "Cognitive load with LLM feedback", "单一理论视角"],
      ],
      findings: [
        "大部分研究报告效果大小，但未说明作用机制。",
        "动机、认知负荷与自我调节学习通常被单独检验。",
        "缺少能够连接技术特征、学习行为与结果的整合框架。",
      ],
      limitations: [
        "理论变量测量不一致，难以进行跨研究比较。",
        "复杂机制模型需要纵向或实验数据支持。",
      ],
      contradictions: [
        "即时反馈可能降低认知负荷，也可能因过度依赖而削弱深度加工。",
      ],
    },
  ],
  "医学影像中的AI偏差": [
    {
      type: "Population Gap",
      name: "少数族裔与边缘人群覆盖不足",
      description: "医学影像 AI 训练数据以欧美主流人群为主，对少数族裔、低收入地区及罕见病患群体的代表性不足。",
      scores: { novelty: "High", significance: "High", feasibility: "Medium", evidence: "Strong" },
      papers: [
        ["Paper A", "Obermeyer et al. (2024)", "Bias in clinical prediction models", "以美国商业保险数据为主 · n=50,000+"],
        ["Paper B", "Larrazabal et al. (2023)", "Gender imbalance in chest X-ray datasets", "公开数据集性别分布严重失衡"],
        ["Paper C", "Wu et al. (2025)", "Fairness in dermatology AI", "深色皮肤样本占比不足 5%"],
      ],
      findings: [
        "主流公开影像数据集存在显著的人口统计学偏差。",
        "模型在少数族裔子群体上的诊断性能普遍低于主流群体。",
        "罕见病与边缘人群的标注样本极度稀缺。",
      ],
      limitations: [
        "多数研究未报告按种族、性别、年龄分层的性能指标。",
        "跨机构数据共享受隐私法规限制，难以补充边缘人群样本。",
      ],
      contradictions: [
        "部分研究认为数据增强可缓解偏差，另一些则发现增强无法弥补结构性代表不足。",
      ],
    },
    {
      type: "Method Gap",
      name: "公平性评估指标不完善",
      description: "现有研究多报告整体 AUC 或准确率，缺少系统性的 subgroup fairness 与 calibration 评估。",
      scores: { novelty: "High", significance: "High", feasibility: "High", evidence: "Strong" },
      papers: [
        ["Paper A", "Rajpurkar et al. (2024)", "CheXpert benchmark updates", "仅报告 aggregate metrics"],
        ["Paper B", "Pfohl et al. (2024)", "Fairness metrics in medical AI", "提出框架但临床落地有限"],
        ["Paper C", "Zhang et al. (2025)", "Calibration drift in deployed models", "部署后校准偏移未监测"],
      ],
      findings: [
        "约 68% 的影像 AI 论文仅报告单一整体性能指标。",
        "Equalized odds、demographic parity 等指标在临床应用中采用率较低。",
        "模型校准度在不同子群体间差异显著但很少被报告。",
      ],
      limitations: [
        "缺少统一的临床公平性评估标准与报告规范。",
        "子群体样本量不足时，公平性指标统计功效受限。",
      ],
      contradictions: [
        "提升整体准确率的优化策略，有时会加剧特定子群体的性能差距。",
      ],
    },
    {
      type: "Temporal Gap",
      name: "跨设备与跨时期泛化研究不足",
      description: "模型多基于特定扫描仪与历史数据训练，对设备更新换代和成像协议变化的鲁棒性验证不足。",
      scores: { novelty: "Medium", significance: "High", feasibility: "Medium", evidence: "Medium" },
      papers: [
        ["Paper A", "Zech et al. (2023)", "Hospital-specific artifacts in chest X-ray", "站点效应导致性能骤降"],
        ["Paper B", "Badgeley et al. (2024)", "Scanner upgrade impact on AI", "设备升级后 AUC 下降 8–12%"],
        ["Paper C", "Kim et al. (2025)", "Temporal drift in mammography AI", "3 年部署期间性能持续衰减"],
      ],
      findings: [
        "站点效应（site effect）是医学影像 AI 泛化失败的主要原因之一。",
        "成像协议微调可能导致模型性能显著波动。",
        "持续部署中的概念漂移缺乏系统监测机制。",
      ],
      limitations: [
        "多中心前瞻性验证研究成本高昂且周期长。",
        "公开数据集难以覆盖最新设备与成像参数组合。",
      ],
      contradictions: [
        "域适应方法在实验室环境有效，但临床部署中的效果报告不一致。",
      ],
    },
    {
      type: "Theoretical Gap",
      name: "算法偏差与临床后果关联不清",
      description: "现有研究聚焦模型层面的统计偏差，较少建立算法不公平与患者临床结局之间的因果链条。",
      scores: { novelty: "High", significance: "High", feasibility: "Low", evidence: "Medium" },
      papers: [
        ["Paper A", "Chen et al. (2025)", "Algorithmic bias audit framework", "停留在模型指标层面"],
        ["Paper B", "Adamson et al. (2024)", "Health equity and AI deployment", "理论讨论多于实证检验"],
        ["Paper C", "Seyyed-Kalantari et al. (2023)", "Underserved populations in radiology AI", "缺少纵向临床追踪"],
      ],
      findings: [
        "模型 subgroup 性能差异与患者实际诊疗路径变化之间缺少直接证据。",
        "健康公平理论框架与算法审计实践尚未有效整合。",
        "临床决策中的 AI 辅助如何放大或缩小既有医疗不平等，机制不明。",
      ],
      limitations: [
        "临床结局追踪需要长期多中心协作与伦理审批。",
        "混淆因素（共病、就医可及性）使因果识别极为复杂。",
      ],
      contradictions: [
        "部分研究认为 AI 辅助决策可缩小专家间差异，另一些则担心会固化历史诊断偏见。",
      ],
    },
  ],
  "因果推断中的网络干扰": [
    {
      type: "Population Gap",
      name: "大规模社交网络场景研究不足",
      description: "现有网络干扰方法多在小规模或模拟网络中验证，对百万级节点真实社交平台的适用性研究不足。",
      scores: { novelty: "High", significance: "High", feasibility: "Low", evidence: "Strong" },
      papers: [
        ["Paper A", "Aronow & Samii (2024)", "Estimating spillover effects", "小规模模拟网络 · n<500 节点"],
        ["Paper B", "Eckles et al. (2023)", "Design and analysis of experiments in networks", "理论框架为主"],
        ["Paper C", "Li et al. (2025)", "Spillover on social media platforms", "单一平台 · 子图采样"],
      ],
      findings: [
        "主流干扰效应估计方法在稀疏大图上的计算复杂度是主要瓶颈。",
        "真实社交平台网络结构动态变化，静态网络假设普遍不成立。",
        "现有实证研究多局限于校园或社区级小规模网络。",
      ],
      limitations: [
        "大规模网络的完整拓扑结构通常不可观测。",
        "平台级 A/B 测试数据获取受商业与隐私限制。",
      ],
      contradictions: [
        "局部干扰假设在大规模网络中有时被接受，有时被严格拒绝，结论因平台而异。",
      ],
    },
    {
      type: "Method Gap",
      name: "SUTVA 违背下的识别策略有限",
      description: "多数因果推断方法假设无干扰（SUTVA），对存在 spillover 时的处理效应识别策略仍不完善。",
      scores: { novelty: "High", significance: "High", feasibility: "Medium", evidence: "Strong" },
      papers: [
        ["Paper A", "Hudgens & Halloran (2024)", "Toward causal inference with interference", "经典综述 · 方法更新有限"],
        ["Paper B", "Tchetgen Tchetgen et al. (2023)", "Interference in randomized experiments", "依赖特定网络结构假设"],
        ["Paper C", "Forastiere et al. (2025)", "Estimating causal effects under interference", "中等规模网络验证"],
      ],
      findings: [
        "约 75% 的观察性因果推断研究仍默认 SUTVA 成立。",
        "网络干扰下的平均处理效应分解方法选择缺乏统一指南。",
        "不同干扰估计方法在相同数据上可能给出方向相反的结论。",
      ],
      limitations: [
        "干扰范围（interference radius）的设定缺乏客观标准。",
        "高维协变量与网络结构共存的调整策略不成熟。",
      ],
      contradictions: [
        "部分方法假设干扰仅来自直接邻居，另一些则发现二阶邻居效应同样显著。",
      ],
    },
    {
      type: "Temporal Gap",
      name: "动态网络干扰效应研究不足",
      description: "现有研究多基于静态网络快照，对网络结构随时间演化时干扰效应的动态变化关注不足。",
      scores: { novelty: "High", significance: "Medium", feasibility: "Medium", evidence: "Medium" },
      papers: [
        ["Paper A", "Bojinov et al. (2023)", "Time-varying network experiments", "理论提案 · 实证有限"],
        ["Paper B", "Athey et al. (2024)", "Temporal spillover in policy adoption", "面板数据 · 单一政策场景"],
        ["Paper C", "Zhou et al. (2025)", "Dynamic network formation and treatment", "模拟研究为主"],
      ],
      findings: [
        "网络边形成与处理分配可能同时发生，带来复杂的选择偏差。",
        "静态网络估计量对动态过程的偏差方向和大小缺乏系统评估。",
        "时变干扰效应的估计需要多时间点网络与结果联合观测。",
      ],
      limitations: [
        "纵向网络数据采集成本极高。",
        "动态网络模型识别假设强，实际应用门槛高。",
      ],
      contradictions: [
        "早期处理效应可能随网络演化被放大，也可能因新连接形成而被稀释。",
      ],
    },
    {
      type: "Theoretical Gap",
      name: "干扰机制的理论解释框架不足",
      description: "现有研究多关注效应估计，对干扰通过何种社会机制传播（信息扩散、同辈压力、资源竞争）的理论解释不足。",
      scores: { novelty: "High", significance: "High", feasibility: "Medium", evidence: "Strong" },
      papers: [
        ["Paper A", "Manski (2024)", "Identification of social effects", "经典理论 · 实证对接不足"],
        ["Paper B", "Jackson & Rogers (2023)", "Network economics of spillovers", "理论模型为主"],
        ["Paper C", "Banerjee et al. (2025)", "Mechanisms of peer influence", "机制检验 · 单一场景"],
      ],
      findings: [
        "干扰效应分解（direct vs. spillover）缺少与具体社会机制的对照验证。",
        "信息型干扰与行为型干扰在多数研究中未被区分。",
        "网络位置（中心性、聚类系数）与干扰强度关系的研究结论不一致。",
      ],
      limitations: [
        "机制变量（如信息暴露量、社会压力）难以精确测量。",
        "不同机制可能同时作用，单一实验设计难以分离。",
      ],
      contradictions: [
        "高中心性节点有时放大干扰效应，有时因信息冗余而减弱 spillover。",
      ],
    },
  ],
};

const DEFAULT_TOPIC = "大模型在教育中的应用";

function resolveTopicKey(topic) {
  const input = (topic || "").trim();
  if (!input) return DEFAULT_TOPIC;
  const normalized = input.replace(/\s+/g, "");
  for (const key of Object.keys(topicToGapData)) {
    if (key.replace(/\s+/g, "") === normalized) return key;
  }
  if (/医学影像|AI偏差|算法公平|影像.*偏差/.test(normalized)) return "医学影像中的AI偏差";
  if (/因果推断|网络干扰|spillover|干扰效应/.test(normalized)) return "因果推断中的网络干扰";
  if (/大模型|教育|学习|GenAI|ChatGPT/.test(normalized)) return DEFAULT_TOPIC;
  return DEFAULT_TOPIC;
}

function getCurrentTopic() {
  return localStorage.getItem("currentResearchTopic") || DEFAULT_TOPIC;
}

const topicKey = resolveTopicKey(getCurrentTopic());
const gaps = topicToGapData[topicKey];

const accordionLabels = {
  papers: ["Supporting Papers", "关联文献"],
  findings: ["Key Findings", "主要发现"],
  limitations: ["Limitations", "研究局限"],
  contradictions: ["Contradictions", "冲突结论"],
};

let selectedGap = 0;
const candidates = new Set();
const gapList = document.querySelector("#gap-list");
const accordions = document.querySelector("#evidence-accordions");
const topCandidates = document.querySelector("#top-candidates");
const summaryList = document.querySelector("#gap-summary-list");
const candidateSort = document.querySelector("#candidate-sort");

const scoreWeights = { High: 3, Strong: 3, Medium: 2, Low: 1 };

function renderProjectTopic() {
  const topicEl = document.querySelector("#project-topic");
  if (topicEl) topicEl.textContent = getCurrentTopic();
  const gapCountEl = document.querySelector(".gap-count");
  if (gapCountEl) gapCountEl.textContent = `${gaps.length} Candidates`;
}

function priorityFor(gap) {
  const combined = scoreWeights[gap.scores.novelty] + scoreWeights[gap.scores.significance];
  if (combined >= 6) return "High";
  if (combined >= 4) return "Medium";
  return "Low";
}

function sortedCandidateIndexes() {
  const sortKey = candidateSort.value;
  return [...candidates].sort((firstIndex, secondIndex) => {
    const first = gaps[firstIndex];
    const second = gaps[secondIndex];
    const firstValue = sortKey === "priority"
      ? scoreWeights[priorityFor(first)]
      : scoreWeights[first.scores[sortKey]];
    const secondValue = sortKey === "priority"
      ? scoreWeights[priorityFor(second)]
      : scoreWeights[second.scores[sortKey]];
    return secondValue - firstValue || firstIndex - secondIndex;
  });
}

function scoreClass(value) {
  return value.toLowerCase();
}

function renderGaps() {
  gapList.innerHTML = gaps.map((gap, index) => `
    <article class="gap-card ${index === selectedGap ? "selected" : ""}" data-gap="${index}">
      <div class="gap-card-top">
        <span class="gap-type">${gap.type}</span>
        <span class="gap-index">0${index + 1}</span>
      </div>
      <h3>${gap.name}</h3>
      <p>${gap.description}</p>
      <div class="score-grid">
        <div><small>Novelty</small><strong class="${scoreClass(gap.scores.novelty)}"><i></i>${gap.scores.novelty}</strong></div>
        <div><small>Significance</small><strong class="${scoreClass(gap.scores.significance)}"><i></i>${gap.scores.significance}</strong></div>
        <div><small>Feasibility</small><strong class="${scoreClass(gap.scores.feasibility)}"><i></i>${gap.scores.feasibility}</strong></div>
        <div><small>Evidence</small><strong class="${scoreClass(gap.scores.evidence)}"><i></i>${gap.scores.evidence}</strong></div>
      </div>
      <div class="gap-card-actions">
        <button class="evidence-button" type="button" data-action="evidence" data-gap="${index}">查看证据</button>
        <button class="candidate-button ${candidates.has(index) ? "added" : ""}" type="button" data-action="candidate" data-gap="${index}">
          ${candidates.has(index) ? "✓ 已加入" : "＋ 加入候选"}
        </button>
      </div>
    </article>
  `).join("");
}

function renderEvidence() {
  const gap = gaps[selectedGap];
  document.querySelector("#evidence-type").textContent = gap.type;
  document.querySelector("#evidence-title").textContent = gap.name;
  document.querySelector("#evidence-strength").textContent = gap.scores.evidence;

  const sections = [
    ["papers", gap.papers],
    ["findings", gap.findings],
    ["limitations", gap.limitations],
    ["contradictions", gap.contradictions],
  ];

  accordions.innerHTML = sections.map(([key, items], sectionIndex) => `
    <section class="evidence-accordion ${sectionIndex < 2 ? "open" : ""}">
      <button class="accordion-trigger" type="button">
        <span><i>${String(sectionIndex + 1).padStart(2, "0")}</i><strong>${accordionLabels[key][0]}</strong><small>${accordionLabels[key][1]}</small></span>
        <b>⌄</b>
      </button>
      <div class="accordion-content">
        ${key === "papers"
          ? items.map((paper) => `<article class="paper-source"><span>${paper[0]}</span><div><strong>${paper[1]}</strong><p>${paper[2]}</p><small>${paper[3]}</small></div></article>`).join("")
          : `<ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul>`}
      </div>
    </section>
  `).join("");
}

function renderPrioritization() {
  const indexes = sortedCandidateIndexes();
  document.querySelector("#candidate-count").textContent = candidates.size;
  document.querySelector("#selected-gap-count").textContent = candidates.size;

  if (!indexes.length) {
    topCandidates.innerHTML = `
      <div class="candidate-empty">
        <span>＋</span>
        <strong>还没有候选 Gap</strong>
        <p>在上方 Gap Card 中点击「加入候选」，系统将帮助你比较并确定最值得推进的研究机会。</p>
      </div>
    `;
    summaryList.innerHTML = '<div class="summary-empty">Selected Gap 1 / 2 / 3 将显示在这里</div>';
    return;
  }

  topCandidates.innerHTML = indexes.map((index, rank) => {
    const gap = gaps[index];
    const priority = priorityFor(gap);
    return `
      <article class="top-candidate-card" data-gap="${index}">
        <div class="candidate-rank">0${rank + 1}</div>
        <div class="candidate-card-main">
          <span class="gap-type">${gap.type}</span>
          <h3>${gap.name}</h3>
          <div class="candidate-scores">
            <span><small>Novelty</small><b>${gap.scores.novelty}</b></span>
            <span><small>Significance</small><b>${gap.scores.significance}</b></span>
            <span><small>Feasibility</small><b>${gap.scores.feasibility}</b></span>
            <span><small>Evidence</small><b>${gap.scores.evidence}</b></span>
          </div>
        </div>
        <div class="candidate-priority">
          <small>Priority</small>
          <strong class="priority-${priority.toLowerCase()}">${priority}</strong>
        </div>
        <button class="remove-candidate" type="button" data-remove="${index}" aria-label="移出候选">×</button>
      </article>
    `;
  }).join("");

  summaryList.innerHTML = indexes.map((index, rank) => {
    const gap = gaps[index];
    const priority = priorityFor(gap);
    return `
      <article class="summary-item">
        <span class="summary-number">${rank + 1}</span>
        <div>
          <small>Selected Gap ${rank + 1} · ${gap.type}</small>
          <strong>${gap.name}</strong>
          <p>${gap.description}</p>
        </div>
        <span class="summary-priority priority-${priority.toLowerCase()}">${priority} Priority</span>
      </article>
    `;
  }).join("");
}

function selectGap(index) {
  selectedGap = index;
  renderGaps();
  renderEvidence();
}

gapList.addEventListener("click", (event) => {
  const actionButton = event.target.closest("[data-action]");
  const card = event.target.closest(".gap-card");
  if (!card) return;

  const index = Number(card.dataset.gap);
  if (actionButton?.dataset.action === "candidate") {
    if (candidates.has(index)) candidates.delete(index);
    else if (candidates.size >= 3) {
      window.alert("Please select up to 3 candidate gaps.");
      return;
    } else candidates.add(index);
    renderGaps();
    renderPrioritization();
    return;
  }

  selectGap(index);
});

accordions.addEventListener("click", (event) => {
  const trigger = event.target.closest(".accordion-trigger");
  if (trigger) trigger.closest(".evidence-accordion").classList.toggle("open");
});

topCandidates.addEventListener("click", (event) => {
  const removeButton = event.target.closest("[data-remove]");
  const card = event.target.closest(".top-candidate-card");
  if (removeButton) {
    candidates.delete(Number(removeButton.dataset.remove));
    renderGaps();
    renderPrioritization();
    return;
  }
  if (card) selectGap(Number(card.dataset.gap));
});

candidateSort.addEventListener("change", renderPrioritization);

document.querySelector("#regenerate-gaps").addEventListener("click", (event) => {
  const button = event.currentTarget;
  button.classList.add("regenerating");
  button.lastChild.textContent = " 正在重新分析...";
  setTimeout(() => {
    button.classList.remove("regenerating");
    button.lastChild.textContent = " 重新生成 Gap";
    selectGap(0);
  }, 1200);
});

document.querySelector("#go-rq").addEventListener("click", () => {
  const selectedGaps = sortedCandidateIndexes().map((index) => ({
    ...gaps[index],
    priority: priorityFor(gaps[index]),
  }));
  localStorage.setItem("selectedGaps", JSON.stringify(selectedGaps));
  localStorage.setItem("currentResearchTopic", getCurrentTopic());
  window.location.href = "rq-generation.html";
});

renderProjectTopic();
renderGaps();
renderEvidence();
renderPrioritization();
