const steps = document.querySelectorAll(".step");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const errorMessage = document.getElementById("errorMessage");
const stepIndicator = document.getElementById("stepIndicator");
const summaryOutput = document.getElementById("summaryOutput");
const copyButton = document.getElementById("copyButton");

let currentStep = 0;

function showStep(index) {
  steps.forEach((step, i) => {
    step.classList.toggle("active", i === index);
  });

  // Update buttons
  prevBtn.style.visibility = index === 0 ? "hidden" : "visible";

  // Last step = summary
  if (index === steps.length - 1) {
    nextBtn.style.display = "none";
    buildSummary();
  } else {
    nextBtn.style.display = "inline-block";
  }

  // Update step indicator (last step is summary)
  const totalQuestions = steps.length;
  const displayIndex = index + 1;
  stepIndicator.textContent = `Step ${displayIndex} of ${totalQuestions}`;

  // Clear error
  errorMessage.textContent = "";
  errorMessage.classList.add("hidden");
}

function validateStep(index) {
  const step = steps[index];
  const requiredFields = step.querySelectorAll("[data-required='true']");
  let valid = true;

  requiredFields.forEach(field => {
    if (field.type === "radio") {
      const groupName = field.name;
      const group = step.querySelectorAll(`input[type="radio"][name="${groupName}"]`);
      const oneChecked = Array.from(group).some(r => r.checked);
      if (!oneChecked) {
        valid = false;
      }
    } else {
      if (!field.value || field.value.trim() === "") {
        valid = false;
      }
    }
  });

  if (!valid) {
    errorMessage.textContent = "Please answer this question before continuing.";
    errorMessage.classList.remove("hidden");
  }

  return valid;
}

function buildSummary() {
  const form = document.getElementById("intakeForm");
  const fields = form.querySelectorAll("input, textarea, select");
  const lines = [];

  fields.forEach(field => {
    const label = field.dataset.label;
    if (!label) return;

    if (field.type === "radio") {
      if (field.checked) {
        lines.push(`${label}: ${field.value}`);
      }
    } else {
      const value = field.value.trim();
      if (value !== "") {
        lines.push(`${label}: ${value}`);
      }
    }
  });

  const now = new Date();
  const dateTime = now.toLocaleString();

  lines.unshift(`Mobilization & Quantity Review Intake - Artistic Tile Installation`);
  lines.unshift(`Date and time completed: ${dateTime}`);
  lines.push(`--- End of intake ---`);

  summaryOutput.value = lines.join("\n");
}

prevBtn.addEventListener("click", () => {
  if (currentStep > 0) {
    currentStep -= 1;
    showStep(currentStep);
  }
});

nextBtn.addEventListener("click", () => {
  if (!validateStep(currentStep)) return;
  if (currentStep < steps.length - 1) {
    currentStep += 1;
    showStep(currentStep);
  }
});

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(summaryOutput.value);
    copyButton.textContent = "Copied!";
    setTimeout(() => {
      copyButton.textContent = "Copy to clipboard";
    }, 1500);
  } catch (err) {
    alert("Could not copy. Please select and copy manually.");
  }
});

// Start
showStep(currentStep);
