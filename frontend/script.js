const jobs = [];
const palette = ["#2056d9", "#6b3fd9", "#0f9b67", "#db2777", "#ea580c", "#2563eb", "#8b5cf6", "#16a34a"];
const stepDelayMs = 700;

let profitChart = null;
let isRunning = false;
let activeJobId = null;

const jobIdInput = document.getElementById("jobId");
const deadlineInput = document.getElementById("deadline");
const profitInput = document.getElementById("profit");
const addJobBtn = document.getElementById("addJobBtn");
const loadSampleBtn = document.getElementById("loadSampleBtn");
const runAlgorithmBtn = document.getElementById("runAlgorithmBtn");
const resetBtn = document.getElementById("resetBtn");
const themeToggleBtn = document.getElementById("themeToggleBtn");
const jobsTableBody = document.getElementById("jobsTableBody");
const stepsList = document.getElementById("stepsList");
const selectedJobsEl = document.getElementById("selectedJobs");
const totalProfitEl = document.getElementById("totalProfit");
const timelineEl = document.getElementById("timeline");
const messageEl = document.getElementById("message");

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function showMessage(text) {
  messageEl.textContent = text;
}

function clearInputs() {
  jobIdInput.value = "";
  deadlineInput.value = "";
  profitInput.value = "";
  jobIdInput.focus();
}

function setRunningState(running) {
  isRunning = running;
  addJobBtn.disabled = running;
  loadSampleBtn.disabled = running;
  runAlgorithmBtn.disabled = running;
}

function jobColor(jobId) {
  let hash = 0;
  for (let i = 0; i < jobId.length; i += 1) {
    hash = (hash * 31 + jobId.charCodeAt(i)) >>> 0;
  }
  return palette[hash % palette.length];
}

function renderJobsTable(rejectedJobIds = new Set()) {
  if (jobs.length === 0) {
    jobsTableBody.innerHTML = '<tr><td colspan="4" class="empty-row">No jobs added yet.</td></tr>';
    return;
  }

  jobsTableBody.innerHTML = "";
  jobs.forEach((job, index) => {
    const row = document.createElement("tr");
    row.classList.add("table-job");
    row.dataset.jobId = job.id;
    if (job.id === activeJobId) {
      row.classList.add("active");
    }
    if (rejectedJobIds.has(job.id)) {
      row.classList.add("rejected");
    }

    row.innerHTML =
      "<td title=\"Job " + job.id + "\">" + job.id + "</td>" +
      "<td>" + job.deadline + "</td>" +
      "<td>" + job.profit + "</td>" +
      "<td><button class=\"remove-btn\" data-index=\"" + index + "\"" + (isRunning ? " disabled" : "") + ">Remove</button></td>";

    jobsTableBody.appendChild(row);
  });
}

function renderSteps(steps, currentStep = -1) {
  stepsList.innerHTML = "";
  if (steps.length === 0) {
    const li = document.createElement("li");
    li.textContent = "Steps will appear here when you run the algorithm.";
    stepsList.appendChild(li);
    return;
  }

  steps.forEach((step, index) => {
    const li = document.createElement("li");
    li.textContent = step.message;
    if (index === currentStep) {
      li.classList.add("current-step");
    }
    stepsList.appendChild(li);
  });
}

function createSlotElement(slotNumber, slotItem, activeSearch, justPlaced) {
  const slot = document.createElement("div");
  slot.className = "slot";
  if (activeSearch === slotNumber) {
    slot.classList.add("searching");
  }
  if (justPlaced === slotNumber) {
    slot.classList.add("placed");
  }

  const label = document.createElement("div");
  label.className = "slot-label";
  label.textContent = "Slot " + slotNumber;

  const value = document.createElement("div");
  value.className = "slot-value";

  if (!slotItem) {
    value.textContent = "Empty";
  } else {
    value.textContent = "Job " + slotItem.id;
    value.classList.add("job-badge");
    value.style.background = jobColor(slotItem.id);
    value.title = "Job " + slotItem.id + " | Deadline " + slotItem.deadline + " | Profit " + slotItem.profit;
  }

  slot.appendChild(label);
  slot.appendChild(value);
  return slot;
}

// Required function: renders a horizontal timeline based on current slot allocation.
function renderTimeline(slotJobs, activeSearch = null, justPlaced = null) {
  timelineEl.innerHTML = "";

  if (!slotJobs || slotJobs.length === 0) {
    const empty = document.createElement("div");
    empty.className = "slot";
    empty.innerHTML = "<div class=\"slot-label\">Timeline</div><div class=\"slot-value\">No slots yet</div>";
    timelineEl.appendChild(empty);
    return;
  }

  for (let i = 0; i < slotJobs.length; i += 1) {
    const slotNumber = i + 1;
    timelineEl.appendChild(createSlotElement(slotNumber, slotJobs[i], activeSearch, justPlaced));
  }
}

// Required function: sorts jobs by profit in descending order.
function sortJobs(inputJobs) {
  return [...inputJobs].sort((a, b) => b.profit - a.profit);
}

// Required function: performs greedy scheduling and records intermediate steps.
function scheduleJobs(inputJobs) {
  if (inputJobs.length === 0) {
    return {
      sortedJobs: [],
      slotJobs: [],
      selectedJobs: [],
      selectedJobIds: new Set(),
      rejectedJobIds: new Set(),
      totalProfit: 0,
      steps: []
    };
  }

  const sorted = sortJobs(inputJobs);
  const maxDeadline = Math.max(...inputJobs.map((job) => job.deadline));
  const slotJobs = new Array(maxDeadline).fill(null);
  const steps = [];
  const selectedJobIds = new Set();
  const rejectedJobIds = new Set();
  let totalProfit = 0;

  sorted.forEach((job) => {
    steps.push({
      type: "select",
      jobId: job.id,
      message: "Pick Job " + job.id + " (profit " + job.profit + ") as current highest profit unscheduled job."
    });

    let placed = false;
    const startSlot = Math.min(job.deadline, maxDeadline) - 1;

    for (let slot = startSlot; slot >= 0; slot -= 1) {
      steps.push({
        type: "scan",
        jobId: job.id,
        slotIndex: slot,
        message: "Check Slot " + (slot + 1) + " for Job " + job.id + "."
      });

      if (slotJobs[slot] === null) {
        slotJobs[slot] = job;
        selectedJobIds.add(job.id);
        totalProfit += job.profit;
        placed = true;

        steps.push({
          type: "place",
          jobId: job.id,
          slotIndex: slot,
          message: "Place Job " + job.id + " into Slot " + (slot + 1) + "."
        });
        break;
      }
    }

    if (!placed) {
      rejectedJobIds.add(job.id);
      steps.push({
        type: "reject",
        jobId: job.id,
        message: "Reject Job " + job.id + " because all valid slots are occupied."
      });
    }
  });

  const selectedJobs = slotJobs.filter(Boolean);
  return { sortedJobs: sorted, slotJobs, selectedJobs, selectedJobIds, rejectedJobIds, totalProfit, steps };
}

// Required function: renders profit chart with selected jobs highlighted.
function renderChart(allJobs, selectedJobIds = new Set()) {
  const canvas = document.getElementById("profitChart");
  if (!canvas) {
    return;
  }

  const labels = allJobs.map((job) => "Job " + job.id);
  const profits = allJobs.map((job) => job.profit);
  const backgroundColors = allJobs.map((job) => {
    if (selectedJobIds.has(job.id)) {
      return jobColor(job.id);
    }
    return "rgba(120, 126, 150, 0.35)";
  });

  if (profitChart) {
    profitChart.destroy();
  }

  profitChart = new Chart(canvas, {
    type: "bar",
    data: {
      labels,
      datasets: [
        {
          label: "Profit by Job",
          data: profits,
          backgroundColor: backgroundColors,
          borderRadius: 8,
          borderSkipped: false
        }
      ]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          callbacks: {
            label(context) {
              return "Profit: " + context.parsed.y;
            }
          }
        }
      },
      scales: {
        x: {
          title: {
            display: true,
            text: "Job ID"
          }
        },
        y: {
          beginAtZero: true,
          title: {
            display: true,
            text: "Profit"
          }
        }
      }
    }
  });
}

function renderOutput(result) {
  selectedJobsEl.textContent =
    result.selectedJobs.length > 0
      ? result.selectedJobs.map((job) => job.id).join(" -> ")
      : "No jobs selected";

  totalProfitEl.textContent = String(result.totalProfit);
}

function addJob() {
  if (isRunning) {
    return;
  }

  const id = jobIdInput.value.trim();
  const deadline = Number(deadlineInput.value);
  const profit = Number(profitInput.value);

  if (!id) {
    showMessage("Please enter a Job ID.");
    return;
  }
  if (!Number.isInteger(deadline) || deadline < 1) {
    showMessage("Deadline must be a positive integer.");
    return;
  }
  if (!Number.isInteger(profit) || profit < 0) {
    showMessage("Profit must be a non-negative integer.");
    return;
  }
  if (jobs.some((job) => job.id === id)) {
    showMessage("Job ID must be unique.");
    return;
  }

  jobs.push({ id, deadline, profit });
  clearInputs();
  renderJobsTable();
  renderChart(jobs, new Set());
  showMessage("Added Job " + id + ".");
}

function loadSampleInput() {
  if (isRunning) {
    return;
  }

  jobs.length = 0;
  jobs.push(
    { id: "1", deadline: 2, profit: 100 },
    { id: "2", deadline: 1, profit: 50 },
    { id: "3", deadline: 2, profit: 10 },
    { id: "4", deadline: 1, profit: 20 },
    { id: "5", deadline: 3, profit: 30 }
  );

  activeJobId = null;
  renderJobsTable();
  renderSteps([]);
  renderTimeline(new Array(3).fill(null));
  renderOutput({ selectedJobs: [], totalProfit: 0 });
  renderChart(jobs, new Set());
  showMessage("Sample input loaded. Click Run Algorithm.");
}

function resetAll() {
  if (isRunning) {
    return;
  }

  jobs.length = 0;
  activeJobId = null;
  renderJobsTable();
  renderTimeline([]);
  renderSteps([]);
  renderOutput({ selectedJobs: [], totalProfit: 0 });
  renderChart([], new Set());
  showMessage("Reset complete. Add jobs to start again.");
}

async function runAlgorithmVisualization() {
  if (isRunning) {
    return;
  }
  if (jobs.length === 0) {
    showMessage("Add at least one job before running the algorithm.");
    return;
  }

  const result = scheduleJobs(jobs);
  const currentSlots = new Array(result.slotJobs.length).fill(null);

  setRunningState(true);
  activeJobId = null;
  renderSteps(result.steps, -1);
  renderTimeline(currentSlots);
  renderOutput({ selectedJobs: [], totalProfit: 0 });
  renderChart(jobs, new Set());
  showMessage("Running greedy scheduling animation...");

  for (let i = 0; i < result.steps.length; i += 1) {
    const step = result.steps[i];

    if (step.type === "select") {
      activeJobId = step.jobId;
      renderJobsTable(result.rejectedJobIds);
      renderTimeline(currentSlots);
    }

    if (step.type === "scan") {
      renderTimeline(currentSlots, step.slotIndex + 1);
    }

    if (step.type === "place") {
      const placedJob = jobs.find((job) => job.id === step.jobId);
      currentSlots[step.slotIndex] = placedJob;
      renderTimeline(currentSlots, null, step.slotIndex + 1);
      renderChart(jobs, new Set(currentSlots.filter(Boolean).map((job) => job.id)));
    }

    if (step.type === "reject") {
      renderJobsTable(result.rejectedJobIds);
    }

    renderSteps(result.steps, i);
    showMessage(step.message);
    await sleep(stepDelayMs);
  }

  activeJobId = null;
  renderJobsTable(result.rejectedJobIds);
  renderTimeline(result.slotJobs);
  renderOutput(result);
  renderChart(jobs, result.selectedJobIds);
  showMessage("Done. Total Profit = " + result.totalProfit + ".");
  setRunningState(false);
}

function applyTheme(theme) {
  document.body.classList.toggle("dark", theme === "dark");
}

function toggleTheme() {
  const current = document.body.classList.contains("dark") ? "dark" : "light";
  const next = current === "dark" ? "light" : "dark";
  localStorage.setItem("jobSchedulerTheme", next);
  applyTheme(next);
}

addJobBtn.addEventListener("click", addJob);
loadSampleBtn.addEventListener("click", loadSampleInput);
runAlgorithmBtn.addEventListener("click", runAlgorithmVisualization);
resetBtn.addEventListener("click", resetAll);
themeToggleBtn.addEventListener("click", toggleTheme);

jobsTableBody.addEventListener("click", (event) => {
  if (isRunning) {
    return;
  }
  const target = event.target;
  if (!target.classList.contains("remove-btn")) {
    return;
  }

  const index = Number(target.getAttribute("data-index"));
  jobs.splice(index, 1);
  activeJobId = null;
  renderJobsTable();
  renderChart(jobs, new Set());
  showMessage("Job removed.");
});

const savedTheme = localStorage.getItem("jobSchedulerTheme") || "light";
applyTheme(savedTheme);
renderJobsTable();
renderSteps([]);
renderTimeline([]);
renderChart([], new Set());
