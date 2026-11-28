# 🎓 Student Grading System

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-brightgreen?style=for-the-badge&logo=github)](https://vijaysriv05.github.io/Student-grading-system-/)

> 🌐 **Live Web Application:** [https://vijaysriv05.github.io/Student-grading-system-/](https://vijaysriv05.github.io/Student-grading-system-/)

An interactive, responsive Student Grading System web application that calculates total marks, percentage, and letter grade report based on student performance in 5 subjects.

This repository contains both:
1. **The Web Application (`index.html`, `style.css`, `app.js`)** — An interactive, modern, client-side web application running live on GitHub Pages.
2. **The Java Console Application (`StudentGradingSystem.java`)** — The original CLI implementation.

---

## 🚀 Live Demo

You can try the web application directly in your browser without installing anything:

👉 **[Launch Student Grading System Online](https://vijaysriv05.github.io/Student-grading-system-/)**

```text
URL: https://vijaysriv05.github.io/Student-grading-system-/
```

---

## 🌟 Features

- **Student Details Input:** Full student name & roll number entry.
- **5 Subjects Evaluation:** Enter marks (0 – 100) for 5 core subjects (out of 500 total).
- **Instant Grade Calculation:**
  - **Total Marks** (out of 500)
  - **Average Percentage** calculated to 2 decimal places (`total / 5.0`)
  - **Letter Grade Assignment** with performance badge:
    - **Grade A**: $\ge$ 90% (Outstanding)
    - **Grade B**: $\ge$ 80% (Very Good)
    - **Grade C**: $\ge$ 70% (Good)
    - **Grade D**: $\ge$ 60% (Satisfactory)
    - **Grade E**: $\ge$ 40% (Pass)
    - **Grade F**: $<$ 40% (Fail)
- **Detailed Report Card:** Includes student metadata, score breakdown table with progress bars, and pass/fail status pill.
- **Print / PDF Export:** Styled print view (`window.print()`) that neatly prints only the official grade report card.
- **Local History & Records:** Save multiple student reports in browser `localStorage`.
- **CSV Export:** Download all saved grade records into an Excel-friendly CSV spreadsheet.
- **Sample Data Button:** One-click prefill to test and demo the system immediately.

---

## 💻 Local Setup & Running

### Option 1: Open Directly in Browser
Simply double-click `index.html` in your file explorer, or open it in any web browser (Chrome, Edge, Firefox, Safari).

### Option 2: Run via Local HTTP Server (Python / Node / VS Code)
If you prefer running a local server:
```bash
# Using Python
python -m http.server 8080
# Then open http://localhost:8080 in your browser
```

---

## ☕ Running the Java Console Version

To compile and run the Java console version:

```bash
# Compile
javac StudentGradingSystem.java

# Run
java StudentGradingSystem
```

### Sample Java Console Interaction:
```text
Enter student name: Vijay Sri
Enter roll number: 101
Enter marks for 5 subjects (out of 100):
Subject 1: 92
Subject 2: 88
Subject 3: 95
Subject 4: 84
Subject 5: 90

----- Student Grade Report -----
Name       : Vijay Sri
Roll No.   : 101
Total Marks: 449/500
Average    : 89.80%
Grade      : B
```

---

## 📁 Project Structure

```text
Student-grading-system-/
├── index.html               # Main Web Page structure & UI
├── style.css                # Modern responsive styling & print layout
├── app.js                   # Application logic, grading rules & storage
├── StudentGradingSystem.java# Original Java console source code
└── README.md                # Documentation & instructions
```

---

## 📝 License
This project is open source and available under the [MIT License](LICENSE).
