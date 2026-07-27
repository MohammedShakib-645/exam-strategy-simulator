// Same logic as app.py — but in JavaScript for GitHub Pages

function simulate() {
  const total      = parseInt(document.getElementById("total").value);
  const correct    = parseInt(document.getElementById("correct").value);
  const incorrect  = parseInt(document.getElementById("incorrect").value);
  const skipped    = parseInt(document.getElementById("skipped").value);
  const marksRight = parseFloat(document.getElementById("marksRight").value);
  const marksWrong = parseFloat(document.getElementById("marksWrong").value);

  const alertBox = document.getElementById("alertBox");

  // Validate
  if (isNaN(total) || isNaN(correct) || isNaN(incorrect) || isNaN(skipped) || isNaN(marksRight) || isNaN(marksWrong)) {
    alertBox.textContent = "Please fill in all fields correctly.";
    alertBox.style.display = "flex";
    return;
  }
  if (correct + incorrect + skipped > total) {
    alertBox.textContent = "Correct + Incorrect + Skipped cannot exceed Total Questions.";
    alertBox.style.display = "flex";
    return;
  }

  alertBox.style.display = "none";

  // Calculate
  const score      = (correct * marksRight) - (incorrect * marksWrong);
  const maxScore   = total * marksRight;
  const accuracy   = total > 0 ? ((correct / total) * 100).toFixed(1) : 0;
  const percentage = maxScore > 0 ? ((score / maxScore) * 100).toFixed(1) : 0;

  // Grade
  let grade;
  if      (percentage >= 90) grade = "A+";
  else if (percentage >= 75) grade = "A";
  else if (percentage >= 60) grade = "B";
  else if (percentage >= 45) grade = "C";
  else if (percentage >= 33) grade = "D";
  else                       grade = "F";

  // Tips
  const tips = [];
  if (incorrect > correct * 0.3)
    tips.push("Too many wrong answers — avoid random guessing.");
  if (skipped > total * 0.2)
    tips.push("Too many skipped — attempt more confidently.");
  if (accuracy > 80)
    tips.push("Great accuracy! Maintain this strategy.");
  if (marksWrong > 0 && incorrect > 5)
    tips.push(`Negative marking is hurting you by ${(incorrect * marksWrong).toFixed(1)} marks.`);
  if (tips.length === 0)
    tips.push("Solid performance! Keep it up.");

  // Fill result card
  document.getElementById("resScore").textContent    = score.toFixed(2);
  document.getElementById("resMax").textContent      = "/ " + maxScore.toFixed(2);
  document.getElementById("resGrade").textContent    = grade;
  document.getElementById("resCorrect").textContent  = correct;
  document.getElementById("resIncorrect").textContent= incorrect;
  document.getElementById("resSkipped").textContent  = skipped;
  document.getElementById("resAccuracy").textContent = accuracy + "%";
  document.getElementById("resPercent").textContent  = percentage + "%";
  document.getElementById("progressBar").style.width = Math.min(percentage, 100) + "%";

  const tipsList = document.getElementById("tipsList");
  tipsList.innerHTML = "";
  tips.forEach(tip => {
    const li = document.createElement("li");
    li.innerHTML = `<i class="fas fa-arrow-right"></i> ${tip}`;
    tipsList.appendChild(li);
  });

  // Show result
  document.getElementById("resultCard").style.display = "block";
  document.getElementById("resultCard").scrollIntoView({ behavior: "smooth" });
}

function resetForm() {
  ["total","correct","incorrect","skipped","marksRight","marksWrong"].forEach(id => {
    document.getElementById(id).value = "";
  });
  document.getElementById("resultCard").style.display = "none";
  document.getElementById("alertBox").style.display = "none";
  window.scrollTo({ top: 0, behavior: "smooth" });
}
