#include <queue>
#include <string>
#include <utility>
#include <vector>

using namespace std;

class Solution {
public:
    vector<string> findRelativeRanks(vector<int>& score) {
        int n = static_cast<int>(score.size());
        vector<string> answer(n);

        priority_queue<pair<int, int>> maxHeap;
        for (int i = 0; i < n; ++i) {
            maxHeap.emplace(score[i], i);
        }

        for (int rank = 1; rank <= n; ++rank) {
            int idx = maxHeap.top().second;
            maxHeap.pop();

            if (rank == 1) {
                answer[idx] = "Gold Medal";
            } else if (rank == 2) {
                answer[idx] = "Silver Medal";
            } else if (rank == 3) {
                answer[idx] = "Bronze Medal";
            } else {
                answer[idx] = to_string(rank);
            }
        }

        return answer;
    }
};
