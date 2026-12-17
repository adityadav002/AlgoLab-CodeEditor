#include <algorithm>
#include <queue>
#include <vector>

using namespace std;

class Solution {
public:
    int scheduleCourse(vector<vector<int>>& courses) {
        // Sort courses by deadline (lastDay) ascending.
        sort(courses.begin(), courses.end(),
             [](const vector<int>& a, const vector<int>& b) {
                 return a[1] < b[1];
             });

        priority_queue<int> maxDurationHeap;
        int totalTime = 0;

        for (const auto& course : courses) {
            int duration = course[0];
            int lastDay = course[1];

            if (totalTime + duration <= lastDay) {
                totalTime += duration;
                maxDurationHeap.push(duration);
            } else if (!maxDurationHeap.empty() && maxDurationHeap.top() > duration) {
                // Evict the longest taken course to free up time without reducing count.
                totalTime += duration - maxDurationHeap.top();
                maxDurationHeap.pop();
                maxDurationHeap.push(duration);
            }
        }

        return static_cast<int>(maxDurationHeap.size());
    }
};
