#include <queue>
#include <utility>
#include <vector>

using namespace std;

class Solution {
public:
    vector<vector<int>> kClosest(vector<vector<int>>& points, int k) {
        // Max-heap of (squared_distance, index) keeping the k closest points
        priority_queue<pair<long long, int>> maxHeap;

        int n = static_cast<int>(points.size());
        for (int i = 0; i < n; ++i) {
            long long x = points[i][0];
            long long y = points[i][1];
            long long distSq = x * x + y * y;

            if (static_cast<int>(maxHeap.size()) < k) {
                maxHeap.emplace(distSq, i);
            } else if (distSq < maxHeap.top().first) {
                maxHeap.pop();
                maxHeap.emplace(distSq, i);
            }
        }

        vector<vector<int>> result;
        result.reserve(k);
        while (!maxHeap.empty()) {
            result.push_back(points[maxHeap.top().second]);
            maxHeap.pop();
        }

        return result;
    }
};
