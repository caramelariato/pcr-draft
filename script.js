
const stages = [
  {
    name: "Denaturation",
    temperature: 95,
    description:
      "The DNA is heated, causing the hydrogen bonds between complementary bases to break. The double-stranded DNA separates into two strands.",
    label: "double-stranded DNA separates",
    visual: "separated"
  },
  {
    name: "Annealing",
    temperature: 55,
    description:
      "The temperature is lowered so that primers can bind to their complementary sequences on the separated DNA strands.",
    label: "primers bind to DNA",
    visual: "annealed"
  },
  {
    name: "Extension",
    temperature: 72,
    description:
      "Taq polymerase adds complementary nucleotides to the primers, building new DNA strands and producing DNA copies.",
    label: "new DNA strands are synthesized",
    visual: "annealed"
  }
];

let currentStage = 0;
let completedCycles = 0;
const totalCycles = 5;

const temperature = document.getElementById("temperature");
const tempProgress = document.getElementById("temp-progress");
const stageStatus = document.getElementById("stage-status");
const stageTitle = document.getElementById("stage-title");
const stageDescription = document.getElementById("stage-description");
const stageTemp = document.getElementById("stage-temp");
const stepNumber = document.getElementById("step-number");
const dnaVisual = document.getElementById("dna-visual");
const dnaLabel = document.getElementById("dna-label");

const copyCount = document.getElementById("copy-count");
const copyCaption = document.getElementById("copy-caption");
const cycleDisplay = document.getElementById("cycle-display");
const progressText = document.getElementById("progress-text");
const progressBar = document.getElementById("progress-bar");

const previousButton = document.getElementById("previous-button");
const nextButton = document.getElementById("next-button");
const completeButton = document.getElementById("complete-button");
const resetButton = document.getElementById("reset-button");

function updateSimulator() {
  const stage = stages[currentStage];

  // Update temperature
  temperature.textContent = stage.temperature;
  tempProgress.style.width = stage.temperature + "%";

  // Update stage information
  stageTitle.textContent = stage.name;
  stageDescription.textContent = stage.description;
  stageTemp.textContent =
    "Approximately " + stage.temperature + "°C";

  stageStatus.textContent = stage.name.toUpperCase();
  stepNumber.textContent =
    "STAGE 0" + (currentStage + 1);

  // Update DNA illustration
  dnaVisual.className = "dna-visual " + stage.visual;
  dnaLabel.textContent = stage.label;

  // Update stage buttons
  document.querySelectorAll(".stage-button").forEach((button, index) => {
    button.classList.toggle("active", index === currentStage);
  });

  // Update navigation
  previousButton.disabled = currentStage === 0;
  nextButton.disabled = currentStage === 2;

  // Update cycle information
  cycleDisplay.textContent =
    `CYCLE ${String(completedCycles + 1).padStart(2, "0")} / 05`;

  // Update progress
  progressText.textContent =
    `${completedCycles} / ${totalCycles} cycles`;

  progressBar.style.width =
    (completedCycles / totalCycles * 100) + "%";

  // Idealized DNA amplification
  const copies = Math.pow(2, completedCycles);
  copyCount.textContent = copies.toLocaleString();

  if (completedCycles === 0) {
    copyCaption.textContent =
      "Ready to begin your experiment!";
  } else {
    copyCaption.textContent =
      `After ${completedCycles} completed cycle(s) · idealized estimate`;
  }

  // Complete cycle button
  completeButton.disabled =
    currentStage !== 2 || completedCycles === totalCycles;

  if (completedCycles === totalCycles) {
    cycleDisplay.textContent = "EXPERIMENT COMPLETE ♡";
    completeButton.textContent = "experiment complete!";
    copyCaption.textContent =
      "You've completed all five cycles. Wonderful work!";
  } else {
    completeButton.textContent = "complete cycle ♡";
  }
}

// Stage selection
document.querySelectorAll(".stage-button").forEach(button => {
  button.addEventListener("click", () => {
    currentStage = Number(button.dataset.stage);
    updateSimulator();
  });
});

// Next stage
nextButton.addEventListener("click", () => {
  if (currentStage < 2) {
    currentStage++;
    updateSimulator();
  }
});

// Previous stage
previousButton.addEventListener("click", () => {
  if (currentStage > 0) {
    currentStage--;
    updateSimulator();
  }
});

// Complete a cycle
completeButton.addEventListener("click", () => {
  if (currentStage === 2 && completedCycles < totalCycles) {
    completedCycles++;
    currentStage = 0;
    updateSimulator();
  }
});

// Reset experiment
resetButton.addEventListener("click", () => {
  currentStage = 0;
  completedCycles = 0;
  updateSimulator();
});

// Initialize
updateSimulator();
