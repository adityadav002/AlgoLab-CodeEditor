#include <algorithm>
#include <queue>
#include <utility>
#include <vector>

using namespace std;

class Solution {
public:
    vector<int> jobSequencing(vector<int>& deadline, vector<int>& profit) {
        int n = static_cast<int>(deadline.size());
        vector<pair<int, int>> jobs(n);
        for (int i = 0; i < n; ++i) {
            jobs[i] = {deadline[i], profit[i]};
        }

        // Sort jobs by deadline ascending so we process tighter deadlines first.
        sort(jobs.begin(), jobs.end());

        // Min-heap stores profits of currently selected jobs.
        // Its size equals the number of time slots occupied so far.
        priority_queue<int, vector<int>, greater<int>> minHeap;

        for (const auto& job : jobs) {
            int d = job.first;
            int p = job.second;
            if (static_cast<int>(minHeap.size()) < d) {
                minHeap.push(p);
            } else if (!minHeap.empty() && minHeap.top() < p) {
                minHeap.pop();
                minHeap.push(p);
            }
        }

        int countJobs = static_cast<int>(minHeap.size());
        long long totalProfit = 0;
        while (!minHeap.empty()) {
            totalProfit += minHeap.top();
            minHeap.pop();
        }

        return {countJobs, static_cast<int>(totalProfit)};
    }
};
