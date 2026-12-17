#include <algorithm>
#include <functional>
#include <queue>
#include <utility>
#include <vector>

class Solution {
public:
    std::vector<int> fullBloomFlowers(std::vector<std::vector<int>>& flowers,
                                      std::vector<int>& people) {
        std::sort(flowers.begin(), flowers.end());

        int q = static_cast<int>(people.size());
        std::vector<std::pair<int, int>> queries(q);
        for (int i = 0; i < q; ++i) {
            queries[i] = {people[i], i};
        }
        std::sort(queries.begin(), queries.end());

        std::priority_queue<int, std::vector<int>, std::greater<int>> activeEnds;
        std::vector<int> ans(q, 0);

        int fIdx = 0;
        int n = static_cast<int>(flowers.size());

        for (const auto& query : queries) {
            int t = query.first;
            int qIdx = query.second;
            while (fIdx < n && flowers[fIdx][0] <= t) {
                activeEnds.push(flowers[fIdx][1]);
                ++fIdx;
            }
            while (!activeEnds.empty() && activeEnds.top() < t) {
                activeEnds.pop();
            }
            ans[qIdx] = static_cast<int>(activeEnds.size());
        }

        return ans;
    }
};
