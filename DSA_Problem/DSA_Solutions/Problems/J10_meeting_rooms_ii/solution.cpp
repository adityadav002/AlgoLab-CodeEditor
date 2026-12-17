#include <algorithm>
#include <functional>
#include <queue>
#include <vector>

using namespace std;

class Solution {
public:
    int minMeetingRooms(vector<vector<int>>& intervals) {
        if (intervals.empty()) {
            return 0;
        }

        sort(intervals.begin(), intervals.end(),
             [](const vector<int>& a, const vector<int>& b) {
                 return a[0] < b[0];
             });

        // Min-heap storing end times of meetings currently occupying rooms.
        priority_queue<int, vector<int>, greater<int>> minEndHeap;

        for (const auto& interval : intervals) {
            int start = interval[0];
            int end = interval[1];

            // If the earliest-ending room is free by `start`, reuse it.
            if (!minEndHeap.empty() && minEndHeap.top() <= start) {
                minEndHeap.pop();
            }
            minEndHeap.push(end);
        }

        return static_cast<int>(minEndHeap.size());
    }
};
