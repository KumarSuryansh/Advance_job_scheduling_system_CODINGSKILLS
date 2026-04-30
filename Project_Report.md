# Project Report
## Advanced Job Scheduling System using Greedy Algorithm

---

### 👥 Team Members

**Institution:** SRM University AP

| Name | Registration Number | Role |
| :--- | :--- | :--- |
| **Om Awasthi** | AP24110010284 | Full Stack Developer |
| **Om Mittal** | AP24110010404 | Full Stack Developer |
| **Piyush Raj** | AP24110010439 | Full Stack Developer |
| **Suryansh Kumar** | AP24110010446 | Full Stack Developer |

---

### 1. Executive Summary

The **Advanced Job Scheduling System** is a production-style mini-project developed for college evaluation. It provides an interactive and visual approach to solving the classic "Job Sequencing with Deadlines" problem using a Greedy approach. The project features a robust C++ backend for fast computational logic and an engaging, animated frontend that explains algorithmic decisions in real-time.

### 2. Problem Statement

In the Job Sequencing with Deadlines problem, we are given a set of $n$ jobs. Each job has:
- A unique Job ID.
- A Deadline (a positive integer representing a time slot).
- A Profit (earned only if the job is completed by its deadline).

**Constraints:**
- Only one job can be executed in a single time slot.
- Each job takes exactly one time unit to complete.

**Objective:**
The goal is to select a subset of jobs and schedule them such that every chosen job finishes on or before its deadline, while maximizing the total profit earned.

### 3. Algorithmic Approach: The Greedy Method

The system utilizes a Greedy Algorithm to ensure optimal profit extraction. The core logic relies on the principle that choosing higher-profit jobs first yields the best local gain, and placing them as late as possible preserves early slots for other jobs.

**Algorithm Steps:**
1. **Sort** all given jobs by profit in descending order.
2. **Initialize** an array to represent available time slots from 1 to the maximum deadline across all jobs.
3. **Iterate** through the sorted jobs. For each job, search for the latest free time slot that is less than or equal to its deadline.
4. **Assign** the job to that slot (if available) and add its profit to the total profit.
5. **Repeat** until all jobs are processed or all slots are filled.

#### Complexity Analysis
Let $n$ be the total number of jobs.
- **Time Complexity:** 
  - Sorting the jobs takes $O(n \log n)$.
  - Finding a free slot takes $O(n)$ in the worst case for each job, leading to $O(n^2)$ overall slot search time.
  - **Total Time Complexity:** $O(n \log n + n^2)$ which simplifies to $O(n^2)$.
- **Space Complexity:** $O(n)$ for maintaining the time slot arrays and storing the selected jobs.

### 4. System Architecture

The project is structured into two main components to separate computational logic from user presentation.

#### 4.1 Backend (C++)
- **File:** `JobScheduler.cpp`
- **Functionality:** Reads the number of jobs, their IDs, deadlines, and profits. Executes the greedy algorithm efficiently and outputs the optimal sequence of jobs along with the maximum profit.

#### 4.2 Frontend Visualization
- **Technologies:** HTML, CSS, JavaScript.
- **Features:**
  - **Dynamic Input:** Users can add and remove jobs interactively.
  - **Step-by-Step Animation:** When the "Run Algorithm" button is clicked, the system visually demonstrates the slot-by-slot assignment.
  - **Explanation Panel:** A real-time plain-language explanation of the greedy decisions being made at each step.
  - **Chart Integration:** Utilizes Chart.js via CDN to render a dynamic bar chart. It plots Job IDs on the X-axis and Profits on the Y-axis, highlighting selected jobs while muting unselected ones.
  - **Dark Mode:** A sleek dark mode toggle designed for high-contrast presentation demos.

### 5. Sample Execution

**Sample Input:**
- Job 1: Deadline 2, Profit 100
- Job 2: Deadline 1, Profit 50
- Job 3: Deadline 2, Profit 10
- Job 4: Deadline 1, Profit 20
- Job 5: Deadline 3, Profit 30

**Sample Output Execution:**
1. **Sort by Profit:** Job 1 (100) > Job 2 (50) > Job 5 (30) > Job 4 (20) > Job 3 (10)
2. **Process Job 1:** Latest free slot <= 2 is Slot 2. *Assigned to Slot 2.*
3. **Process Job 2:** Latest free slot <= 1 is Slot 1. *Assigned to Slot 1.*
4. **Process Job 5:** Latest free slot <= 3 is Slot 3. *Assigned to Slot 3.*
5. **Process Job 4:** Free slots <= 1? None (Slot 1 is taken). *Discarded.*
6. **Process Job 3:** Free slots <= 2? None (Slots 1 and 2 are taken). *Discarded.*

**Final Result:** 
- **Sequence:** Job 2 -> Job 1 -> Job 5
- **Total Optimal Profit:** 180

### 6. Conclusion

The Advanced Job Scheduling System effectively bridges the gap between theoretical algorithm design and practical application. By utilizing a highly optimized C++ backend paired with a dynamic, educational UI, the project not only solves the Greedy Scheduling problem optimally but also serves as an excellent pedagogical tool to demonstrate algorithmic decision-making in real-time.

---
*Report generated for the Advanced Job Scheduling System (ccc project).*
