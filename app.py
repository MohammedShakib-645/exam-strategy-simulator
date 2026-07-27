from flask import Flask, render_template, request

app = Flask(__name__)

# ── Home page ────────────────────────────────────────────────────────
@app.route("/")
def index():
    return render_template("index.html")

# ── Calculate result ─────────────────────────────────────────────────
@app.route("/calculate", methods=["POST"])
def calculate():
    try:
        total      = int(request.form["total"])
        correct    = int(request.form["correct"])
        incorrect  = int(request.form["incorrect"])
        skipped    = int(request.form["skipped"])
        marks_right= float(request.form["marks_right"])
        marks_wrong= float(request.form["marks_wrong"])

        # Validation
        if correct + incorrect + skipped > total:
            error = "Correct + Incorrect + Skipped cannot exceed Total Questions."
            return render_template("index.html", error=error)

        # Score calculation
        score     = (correct * marks_right) - (incorrect * marks_wrong)
        max_score = total * marks_right
        accuracy  = round((correct / total) * 100, 1) if total > 0 else 0
        percentage= round((score / max_score) * 100, 1) if max_score > 0 else 0

        # Grade
        if percentage >= 90:
            grade = "A+"
        elif percentage >= 75:
            grade = "A"
        elif percentage >= 60:
            grade = "B"
        elif percentage >= 45:
            grade = "C"
        elif percentage >= 33:
            grade = "D"
        else:
            grade = "F"

        # Strategy tips based on result
        tips = []
        if incorrect > correct * 0.3:
            tips.append("Too many wrong answers — avoid random guessing.")
        if skipped > total * 0.2:
            tips.append("Too many skipped — attempt more confidently.")
        if accuracy > 80:
            tips.append("Great accuracy! Maintain this strategy.")
        if marks_wrong > 0 and incorrect > 5:
            tips.append(f"Negative marking is hurting you by {round(incorrect * marks_wrong, 1)} marks.")
        if not tips:
            tips.append("Solid performance! Keep it up.")

        result = {
            "score"      : round(score, 2),
            "max_score"  : round(max_score, 2),
            "percentage" : percentage,
            "accuracy"   : accuracy,
            "grade"      : grade,
            "correct"    : correct,
            "incorrect"  : incorrect,
            "skipped"    : skipped,
            "total"      : total,
            "tips"       : tips,
        }
        return render_template("index.html", result=result)

    except (ValueError, ZeroDivisionError):
        return render_template("index.html", error="Please fill all fields correctly.")

# ── Run ──────────────────────────────────────────────────────────────
if __name__ == "__main__":
    app.run(debug=True)
