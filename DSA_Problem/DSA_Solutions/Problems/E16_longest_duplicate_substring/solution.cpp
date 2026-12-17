#include <cstdint>
#include <string>
#include <unordered_map>
#include <vector>

using namespace std;

class Solution {
public:
    string longestDupSubstring(string s) {
        int n = static_cast<int>(s.size());
        constexpr uint64_t MOD1 = 1000000007ULL;
        constexpr uint64_t MOD2 = 1000000009ULL;
        constexpr uint64_t BASE1 = 131ULL;
        constexpr uint64_t BASE2 = 137ULL;

        auto findDuplicate = [&](int len) -> int {
            if (len == 0) {
                return 0;
            }
            uint64_t h1 = 0, h2 = 0;
            uint64_t pow1 = 1, pow2 = 1;
            for (int i = 0; i < len; ++i) {
                uint64_t c = static_cast<uint64_t>(s[i] - 'a' + 1);
                h1 = (h1 * BASE1 + c) % MOD1;
                h2 = (h2 * BASE2 + c) % MOD2;
                if (i > 0) {
                    pow1 = (pow1 * BASE1) % MOD1;
                    pow2 = (pow2 * BASE2) % MOD2;
                }
            }

            unordered_map<uint64_t, vector<int>> seen;
            seen.reserve(n - len + 1);
            uint64_t key = (h1 << 32) | h2;
            seen[key].push_back(0);

            for (int i = len; i < n; ++i) {
                uint64_t outC = static_cast<uint64_t>(s[i - len] - 'a' + 1);
                uint64_t inC = static_cast<uint64_t>(s[i] - 'a' + 1);

                h1 = (h1 + MOD1 - (outC * pow1) % MOD1) % MOD1;
                h1 = (h1 * BASE1 + inC) % MOD1;

                h2 = (h2 + MOD2 - (outC * pow2) % MOD2) % MOD2;
                h2 = (h2 * BASE2 + inC) % MOD2;

                uint64_t curKey = (h1 << 32) | h2;
                int start = i - len + 1;
                auto it = seen.find(curKey);
                if (it != seen.end()) {
                    for (int prevStart : it->second) {
                        if (s.compare(prevStart, len, s, start, len) == 0) {
                            return start;
                        }
                    }
                    it->second.push_back(start);
                } else {
                    seen[curKey].push_back(start);
                }
            }
            return -1;
        };

        int low = 1;
        int high = n - 1;
        int bestStart = -1;
        int bestLen = 0;

        while (low <= high) {
            int mid = low + (high - low) / 2;
            int idx = findDuplicate(mid);
            if (idx != -1) {
                bestStart = idx;
                bestLen = mid;
                low = mid + 1;
            } else {
                high = mid - 1;
            }
        }

        return bestStart == -1 ? "" : s.substr(bestStart, bestLen);
    }
};
