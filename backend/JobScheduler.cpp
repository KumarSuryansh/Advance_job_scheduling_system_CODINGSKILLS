#include <algorithm>
#include <iostream>
#include <string>
#include <vector>

using namespace std;

// Represents one job with ID, deadline, and profit.
struct Job {
    string jobId;
    int deadline;
    int profit;
};

// Holds the final scheduling output.
struct ScheduleResult {
    vector<Job> scheduledJobs;
    vector<string> timeline;
    int totalProfit;
};

vector<Job> sortJobs(const vector<Job>& jobs) {
    vector<Job> sortedJobs = jobs;
    sort(sortedJobs.begin(), sortedJobs.end(), [](const Job& a, const Job& b) {
        return a.profit > b.profit;
    });
    return sortedJobs;
}

ScheduleResult scheduleJobs(const vector<Job>& jobs) {
    if (jobs.empty()) {
        return {{}, {}, 0};
    }

    const vector<Job> sortedJobs = sortJobs(jobs);
    int maxDeadline = 0;
    for (const Job& job : sortedJobs) {
        maxDeadline = max(maxDeadline, job.deadline);
    }

    vector<int> slots(maxDeadline, -1);
    int totalProfit = 0;

    for (int i = 0; i < static_cast<int>(sortedJobs.size()); i++) {
        const Job& job = sortedJobs[i];
        int latestPossibleSlot = min(job.deadline, maxDeadline) - 1;

        // Try to place this job in the latest free slot before its deadline.
        for (int slot = latestPossibleSlot; slot >= 0; slot--) {
            if (slots[slot] == -1) {
                slots[slot] = i;
                totalProfit += job.profit;
                break;
            }
        }
    }

    vector<Job> scheduledJobs;
    vector<string> timeline;

    for (int slotIndex : slots) {
        if (slotIndex == -1) {
            timeline.push_back("Empty");
        } else {
            timeline.push_back(sortedJobs[slotIndex].jobId);
            scheduledJobs.push_back(sortedJobs[slotIndex]);
        }
    }

    return {scheduledJobs, timeline, totalProfit};
}

void printResult(const ScheduleResult& result) {
    cout << "\n--- Scheduling Result ---\n";

    if (result.scheduledJobs.empty()) {
        cout << "No jobs could be scheduled.\n";
        cout << "Total Profit: 0\n";
        return;
    }

    cout << "Scheduled Jobs (time order): ";
    for (size_t i = 0; i < result.scheduledJobs.size(); i++) {
        cout << result.scheduledJobs[i].jobId;
        if (i + 1 < result.scheduledJobs.size()) {
            cout << " -> ";
        }
    }
    cout << "\n";

    cout << "Timeline Slots:\n";
    for (size_t i = 0; i < result.timeline.size(); i++) {
        cout << "Slot " << i + 1 << ": " << result.timeline[i] << "\n";
    }

    cout << "Total Profit: " << result.totalProfit << "\n";
}

void printInputGuide() {
    cout << "Input format:\n";
    cout << "<number_of_jobs>\n";
    cout << "<job_id> <deadline> <profit>\n";
    cout << "Example: 1 2 100\n\n";
}

int main() {
    vector<Job> jobs;

    cout << "Job Scheduling System using Greedy Algorithm\n";
    printInputGuide();
    cout << "Enter number of jobs: ";

    int numberOfJobs;
    if (!(cin >> numberOfJobs)) {
        cout << "Invalid input. Number of jobs must be an integer.\n";
        return 0;
    }

    for (int i = 1; i <= numberOfJobs; i++) {
        cout << "Enter job " << i << " as: job_id deadline profit: ";

        Job job;
        if (!(cin >> job.jobId >> job.deadline >> job.profit)) {
            cout << "Invalid input while reading job data. Exiting.\n";
            return 0;
        }

        if (job.deadline <= 0) {
            cout << "Deadline must be positive. Skipping job " << job.jobId << ".\n";
            continue;
        }

        if (job.profit < 0) {
            cout << "Profit cannot be negative. Skipping job " << job.jobId << ".\n";
            continue;
        }

        jobs.push_back(job);
    }

    ScheduleResult result = scheduleJobs(jobs);
    printResult(result);

    return 0;
}
