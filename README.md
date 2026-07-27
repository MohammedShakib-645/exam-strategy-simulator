<div align="center">

# 🎓 Exam Strategy Simulator

### A smart study planner that builds your personalized exam strategy using Python + Flask

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Site-8b5cf6?style=for-the-badge&logo=github)](https://mohammedshakib-645.github.io/exam-strategy-simulator/)
[![Source Code](https://img.shields.io/badge/Source%20Code-GitHub-181717?style=for-the-badge&logo=github)](https://github.com/MohammedShakib-645/exam-strategy-simulator)
[![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://python.org)
[![Flask](https://img.shields.io/badge/Flask-000000?style=for-the-badge&logo=flask&logoColor=white)](https://flask.palletsprojects.com)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)

</div>

---

## 🌐 Live Demo

👉 **[mohammedshakib-645.github.io/exam-strategy-simulator/](https://mohammedshakib-645.github.io/exam-strategy-simulator/)**

> Enter your chapters, difficulty & available time → Get a complete personalized study strategy instantly!

---

## 📌 About

The **Exam Strategy Simulator** is a web application that takes your exam details — number of chapters, difficulty levels, available time, and days left — and generates a complete, data-driven study strategy.

The backend is built using **Python + Flask** with Jinja2 templates. A static HTML/CSS/JS version is also included for the GitHub Pages live demo.

This project demonstrates:
- **Python Flask** web framework and routing
- **Jinja2** templating for dynamic HTML
- **Weighted algorithm** for intelligent time allocation
- **Bar chart rendering** using pure CSS/JS animations
- **Subject-aware YouTube channel recommendations**

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 📚 **Chapter Input** | Enter any number of chapters (up to 20) |
| 🎯 **Difficulty Rating** | Rate each chapter as Easy 🟢 / Medium 🟡 / Hard 🔴 |
| ⏱️ **Smart Time Allocation** | Hours distributed by weighted difficulty algorithm |
| 🎲 **Exam Chances** | Factor in how many attempts you have |
| 📊 **Animated Bar Chart** | Visual time allocation per chapter |
| 🏆 **Priority Order** | Chapters ranked hardest-first with 🥇🥈🥉 medals |
| 📅 **Daily Study Plan** | Auto-generated day-by-day study schedule |
| 💡 **6 Strategy Tips** | Personalized tips based on your data |
| 🎓 **Chapter Learning Guide** | 6 specific preparation tips per chapter based on difficulty |
| 📺 **YouTube Recommendations** | Curated channels matched to your subject (Physics, Maths, DSA, etc.) |
| 📈 **Success Rate** | Estimated probability of exam success |

---

## 🛠️ Tech Stack

| Technology | Role |
|-----------|------|
| **Python 3** | Backend language |
| **Flask** | Web server framework |
| **Jinja2** | HTML template engine |
| **HTML5** | Page structure |
| **CSS3** | Dark premium styling, animations |
| **JavaScript (ES6+)** | Bar chart, interactivity (static version) |

---

## 🧠 How the Algorithm Works

```
Time per Chapter = (Difficulty Weight / Total Weight) × Total Hours Available

Difficulty Weights:
  Easy   → 1.0x
  Medium → 1.8x
  Hard   → 3.0x

Success Rate is calculated based on:
  + Hours per day (more = better)
  + Number of chances (more = buffer)
  + Days remaining (more = better)
  − Proportion of hard chapters (more = harder)
```

---

## 📁 Project Structure

```
exam-strategy-simulator/
├── app.py                # Python Flask backend + routing
├── requirements.txt      # Python dependencies (flask)
├── templates/
│   └── index.html        # Jinja2 HTML template (Flask version)
├── static/
│   └── style.css         # CSS for Flask version
├── index.html            # Static version — served by GitHub Pages
├── style.css             # CSS for static version
├── script.js             # JS logic for static version
└── README.md             # Project documentation
```

---

## 🚀 How to Run

### Option 1 — Live Demo (No Setup)
Visit: **[mohammedshakib-645.github.io/exam-strategy-simulator/](https://mohammedshakib-645.github.io/exam-strategy-simulator/)**

### Option 2 — Run Flask App Locally (Python)
```bash
# Clone the repository
git clone https://github.com/MohammedShakib-645/exam-strategy-simulator.git
cd exam-strategy-simulator

# Install Python dependencies
pip install -r requirements.txt

# Start the Flask server
python app.py
```
Then open: **http://localhost:5000**

---

## 📺 YouTube Recommendations — Subject-wise

The app automatically recommends YouTube channels based on your exam subject:

| Subject | Recommended Channels |
|---------|---------------------|
| **Physics** | Physics Wallah, Vedantu, Khan Academy |
| **Maths** | 3Blue1Brown, Khan Academy, Cuemath |
| **Chemistry** | Physics Wallah, Vedantu NEET, Khan Academy |
| **DSA / Algorithms** | Abdul Bari, Striver, Apna College |
| **Python** | CodeWithHarry, Tech With Tim, Corey Schafer |
| **AI / ML** | 3Blue1Brown, Andrej Karpathy, StatQuest |
| **Programming** | CS50, Traversy Media, Fireship |
| **Any Other** | Khan Academy, CrashCourse, Unacademy |

---

## 📊 Dashboard Stats Explained

| Stat | What It Means |
|------|---------------|
| **Chapters** | Total chapters you need to study |
| **Total Hours** | Total study time available |
| **Hours / Day** | Daily commitment needed |
| **Success Rate** | Estimated exam success probability |

---

## 🎨 Design Highlights

- **Hero section** with radial gradient glow
- **Animated bar chart** with cubic-bezier spring animation
- **Color-coded difficulty badges** across all sections
- **Dark premium UI** with CSS custom properties
- Fully **mobile responsive**

---

## 👨‍💻 Author

**Mohammed Shakib**
- 🌐 Portfolio: [mohammedshakib-645.github.io/portfolio/](https://mohammedshakib-645.github.io/portfolio/)
- 💼 GitHub: [@MohammedShakib-645](https://github.com/MohammedShakib-645)
- 📧 Email: 5645mohammedshakib@gmail.com

---

<div align="center">
⭐ Star this repo if you found it useful!
</div>
