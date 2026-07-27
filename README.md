# 🎓 Exam Strategy Simulator

A **Python + Flask** web app that helps students build a smart exam study strategy.
Enter your chapters, difficulty level, and available time — get a personalized study plan with bar graph, priority order, and daily schedule.

## ✨ Features

- 📚 **Chapter Planner** — Enter how many chapters you need to study
- 🎯 **Difficulty Rating** — Mark each chapter as Easy, Medium, or Hard
- ⏱️ **Time Allocation** — Set total hours and days available
- 🎲 **Exam Chances** — Enter how many attempts you have
- 📊 **Bar Chart** — Visual time allocation per chapter (color-coded)
- 🏆 **Priority Order** — Hardest chapters ranked first with medals (🥇🥈🥉)
- 📅 **Daily Study Plan** — Auto-generated day-by-day schedule
- 💡 **Strategy Tips** — 6 smart personalized tips
- 📈 **Success Rate** — Estimated based on time, difficulty and chances

## 🚀 How to Run (Python / Flask)

```bash
# Clone the repo
git clone https://github.com/MohammedShakib-645/exam-strategy-simulator.git
cd exam-strategy-simulator

# Install Python dependencies
pip install -r requirements.txt

# Run the Flask server
python app.py
```

Then open: **http://localhost:5000**

> **Or use the live demo directly** (no Python needed):
> 👉 [mohammedshakib-645.github.io/exam-strategy-simulator/](https://mohammedshakib-645.github.io/exam-strategy-simulator/)

## 📁 Project Structure

```
exam-strategy-simulator/
├── app.py                → Python Flask backend + routing logic
├── requirements.txt      → Python dependencies (flask)
├── templates/
│   └── index.html        → Jinja2 HTML template (Flask version)
├── static/
│   └── style.css         → Dark theme CSS (Flask version)
├── index.html            → Static version for GitHub Pages (live demo)
├── style.css             → Styles for static version
└── script.js             → JavaScript logic for static version
```

## 🛠️ Built With

| Technology | Role |
|-----------|------|
| **Python** | Core backend language |
| **Flask** | Web framework / server |
| **Jinja2** | HTML templating engine |
| **HTML** | Page structure |
| **CSS** | Dark premium styling |
| **JavaScript** | Interactive logic (static version) |

## 📸 How It Works

1. **Step 1** — Enter exam name, number of chapters, total hours, days left, and chances
2. **Step 2** — Enter each chapter name and rate its difficulty (Easy / Medium / Hard)
3. **Click Generate** — Get your full strategy instantly:
   - Bar chart showing time per chapter
   - Priority order (hardest first)
   - Day-by-day study plan
   - 6 personalized strategy tips

---

Made by [Mohammed Shakib](https://github.com/MohammedShakib-645)
