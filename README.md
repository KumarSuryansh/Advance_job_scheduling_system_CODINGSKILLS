Advanced Job Scheduling System ⚙️
===============================

A Greedy Algorithm–based Visualization Engine for Job Sequencing with Deadlines.

---

🚀 Overview
-----------

The **Advanced Job Scheduling System** demonstrates the practical application of the Greedy Algorithm for solving the Job Sequencing with Deadlines problem.

Each job contains:
- Job ID  
- Deadline  
- Profit  

Goal:
- Maximize total profit  
- Ensure each job completes before its deadline  
- Only one job per time slot  

- Course: CSE 206 – Coding Skills  
- Institution: SRM University–AP  

---

📌 Problem Statement
-------------------

Schedule jobs such that:
- No overlap  
- Deadline constraint satisfied  
- Maximum profit achieved  

---

⚡ Greedy Algorithm
------------------

1. Sort jobs by profit (descending)  
2. Create slots from 1 → max deadline  
3. Place each job in latest free slot ≤ deadline  
4. Add profit if placed  

---

📊 Complexity
-------------

- Time → O(n log n + n²)  
- Space → O(n)  

---

🧱 Data Structures Used
-----------------------

- Array / List → Job storage  
- Boolean Array → Slot tracking  
- Greedy Strategy → Optimization  
- Timeline Array → Visualization  

---

🎯 Features
-----------

Frontend:
- Dynamic job input  
- Step-by-step animation  
- Timeline visualization  
- Profit chart (Chart.js)  
- Dark mode  

Backend:
- C++ Greedy implementation  
- CLI-based execution  

---

🛠️ Tech Stack
--------------

- HTML, CSS, JavaScript  
- Chart.js  
- C++  

---

📂 Project Structure
--------------------

```
job-scheduling-advanced/
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── package.json
│
├── backend/
│   └── JobScheduler.cpp
│
│
└── README.md
```

---

⚙️ Installation
---------------

Frontend:
cd frontend  
npm run dev  

Backend:
cd backend  
g++ -std=c++17 JobScheduler.cpp -o job_scheduler  
./job_scheduler  

---

## Screenshots

### 1. Main UI

![Main UI](screenshots/ui.png)

### 2. Step-by-Step Animation in Progress

![Animation Step](screenshots/animation.png)

### 3. Final Output and Profit Chart

![Final Output Chart](screenshots/output.png)

---

## Notes for Evaluation Demo

- Click Load Sample then Run Algorithm to show complete animated flow.
- Step panel explains each greedy decision in plain language.
- Timeline and chart update during execution, not only at the end.


📊 Sample Input
---------------

(1,2,100)  
(2,1,50)  
(3,2,10)  
(4,1,20)  
(5,3,30)  

---

📈 Sample Output
----------------

Jobs → 2 → 1 → 5  
Profit → 180  

---

👥 Team (SRM University AP)
---------------------------

| Name               | Role        | Registration No.  |
|--------------------|-------------|-------------------|
| Suryansh Kumar     | Developer   | AP24110010446     |
| Om Mittal          | Developer   | AP24110010404     |
| Piyush Raj         | Developer   | AP24110010439     |
| Om Awasthi         | Developer   | AP24110010284     |

---

📝 Conclusion
--------------

Greedy strategy efficiently solves scheduling problems by choosing locally optimal solutions.

"Greedy works when local optimal leads to global optimal."
