#include <climits>
#include <string>
#include <unordered_map>
#include <vector>

using namespace std;

class Solution {
public:
    vector<int> smallestSufficientTeam(vector<string>& req_skills,
                                       vector<vector<string>>& people) {
        int m = static_cast<int>(req_skills.size());
        unordered_map<string, int> skillToBit;
        skillToBit.reserve(m * 2);
        for (int i = 0; i < m; ++i) {
            skillToBit[req_skills[i]] = i;
        }

        int p = static_cast<int>(people.size());
        vector<int> personMask(p, 0);
        for (int i = 0; i < p; ++i) {
            int mask = 0;
            for (const string& skill : people[i]) {
                auto it = skillToBit.find(skill);
                if (it != skillToBit.end()) {
                    mask |= (1 << it->second);
                }
            }
            personMask[i] = mask;
        }

        int totalMasks = 1 << m;
        vector<int> dp(totalMasks, INT_MAX);
        vector<int> parentMask(totalMasks, -1);
        vector<int> parentPerson(totalMasks, -1);
        dp[0] = 0;

        for (int i = 0; i < p; ++i) {
            int pm = personMask[i];
            if (pm == 0) {
                continue;
            }
            for (int mask = totalMasks - 1; mask >= 0; --mask) {
                if (dp[mask] == INT_MAX) {
                    continue;
                }
                int nextMask = mask | pm;
                if (dp[mask] + 1 < dp[nextMask]) {
                    dp[nextMask] = dp[mask] + 1;
                    parentMask[nextMask] = mask;
                    parentPerson[nextMask] = i;
                }
            }
        }

        vector<int> team;
        int curr = totalMasks - 1;
        while (curr > 0) {
            team.push_back(parentPerson[curr]);
            curr = parentMask[curr];
        }
        return team;
    }
};
