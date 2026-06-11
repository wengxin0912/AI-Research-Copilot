const researchInput = document.querySelector("#research-input");
const charCount = document.querySelector("#char-count");
const startButton = document.querySelector("#start-analysis");
const buttonText = startButton.querySelector(".button-text");
const taskProgress = document.querySelector("#task-progress");
const taskTitle = document.querySelector("#task-title");
const progressBar = document.querySelector("#progress-bar");
const progressValue = document.querySelector("#progress-value");
const taskReady = document.querySelector("#task-ready");
const progressSteps = [...document.querySelectorAll(".progress-steps li")];

let taskTimers = [];
let taskComplete = false;

researchInput.addEventListener("input", () => {
  charCount.textContent = researchInput.value.length;
});

document.querySelectorAll(".example-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    researchInput.value = chip.textContent.trim();
    charCount.textContent = researchInput.value.length;
    researchInput.focus();
  });
});

document.querySelectorAll(".preference-group").forEach((group) => {
  group.querySelectorAll(".option").forEach((option) => {
    option.addEventListener("click", () => {
      group.querySelectorAll(".option").forEach((item) => item.classList.remove("active"));
      option.classList.add("active");
    });
  });
});

function resetTask() {
  taskTimers.forEach(clearTimeout);
  taskTimers = [];
  taskComplete = false;
  progressSteps.forEach((step) => step.classList.remove("active", "complete"));
  taskReady.classList.remove("visible");
  progressBar.style.width = "0%";
  progressValue.textContent = "0%";
}

function setTaskStage(index, percentage, title) {
  progressSteps.forEach((step, stepIndex) => {
    step.classList.toggle("complete", stepIndex < index);
    step.classList.toggle("active", stepIndex === index);
  });
  taskTitle.textContent = title;
  progressBar.style.width = `${percentage}%`;
  progressValue.textContent = `${percentage}%`;
}

function getActivePreference(groupIndex) {
  const group = document.querySelectorAll(".preference-group")[groupIndex];
  return group?.querySelector(".option.active")?.textContent.trim() || "";
}

function saveResearchSession(topic) {
  localStorage.setItem("currentResearchTopic", topic);
  localStorage.setItem("researchType", getActivePreference(0));
  localStorage.setItem("researchPeriod", getActivePreference(1));
  localStorage.setItem("dataCondition", getActivePreference(2));
  localStorage.removeItem("selectedGaps");
  localStorage.removeItem("selectedResearchQuestions");
}

startButton.addEventListener("click", () => {
  if (taskComplete) {
    window.location.href = "gap-analysis.html";
    return;
  }

  const topic = researchInput.value.trim();
  if (!topic) {
    researchInput.focus();
    researchInput.classList.add("input-error");
    researchInput.placeholder = "请先输入一个研究方向，例如：生成式 AI 与学习效果";
    setTimeout(() => researchInput.classList.remove("input-error"), 500);
    return;
  }

  saveResearchSession(topic);
  resetTask();
  taskProgress.classList.add("visible");
  startButton.classList.add("loading");
  buttonText.textContent = "正在创建分析任务...";
  setTaskStage(0, 12, `正在检索“${topic}”相关文献`);

  taskTimers.push(setTimeout(() => setTaskStage(1, 42, "正在构建领域地图"), 900));
  taskTimers.push(setTimeout(() => setTaskStage(2, 74, "正在分析潜在 Research Gap"), 1900));
  taskTimers.push(setTimeout(() => {
    progressSteps.forEach((step) => {
      step.classList.remove("active");
      step.classList.add("complete");
    });
    taskTitle.textContent = "Gap Analysis 工作区已准备";
    progressBar.style.width = "100%";
    progressValue.textContent = "100%";
    taskReady.classList.add("visible");
    startButton.classList.remove("loading");
    buttonText.textContent = "进入 Gap Analysis";
    taskComplete = true;
  }, 3100));

  taskProgress.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

document.querySelector("#enter-workspace").addEventListener("click", () => {
  const topic = researchInput.value.trim();
  if (topic) saveResearchSession(topic);
  window.location.href = "gap-analysis.html";
});

document.querySelectorAll(".project-action").forEach((button) => {
  button.addEventListener("click", () => {
    const original = button.innerHTML;
    button.innerHTML = "正在打开项目...";
    button.classList.add("opening");
    setTimeout(() => {
      button.innerHTML = original;
      button.classList.remove("opening");
    }, 900);
  });
});
