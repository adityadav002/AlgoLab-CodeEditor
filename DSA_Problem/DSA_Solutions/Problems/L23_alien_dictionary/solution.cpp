#include <algorithm>
#include <array>
#include <queue>
#include <string>
#include <vector>

using namespace std;

class Solution {
public:
    string alienOrder(vector<string>& words) {
        array<bool, 26> present{};
        array<int, 26> indegree{};
        array<array<bool, 26>, 26> adj{};

        int uniqueChars = 0;
        for (const string& w : words) {
            for (char c : w) {
                int idx = c - 'a';
                if (!present[idx]) {
                    present[idx] = true;
                    ++uniqueChars;
                }
            }
        }

        // Build directed edges from adjacent word pairs.
        int n = static_cast<int>(words.size());
        for (int i = 0; i + 1 < n; ++i) {
            const string& w1 = words[i];
            const string& w2 = words[i + 1];
            int minLen = static_cast<int>(min(w1.size(), w2.size()));
            bool foundDiff = false;

            for (int j = 0; j < minLen; ++j) {
                if (w1[j] != w2[j]) {
                    int u = w1[j] - 'a';
                    int v = w2[j] - 'a';
                    if (!adj[u][v]) {
                        adj[u][v] = true;
                        ++indegree[v];
                    }
                    foundDiff = true;
                    break;
                }
            }

            // Invalid prefix ordering: e.g., "abc" appearing before "ab".
            if (!foundDiff && w1.size() > w2.size()) {
                return "";
            }
        }

        // Kahn's algorithm for topological sort.
        queue<int> q;
        for (int i = 0; i < 26; ++i) {
            if (present[i] && indegree[i] == 0) {
                q.push(i);
            }
        }

        string order;
        order.reserve(uniqueChars);
        while (!q.empty()) {
            int u = q.front();
            q.pop();
            order.push_back(static_cast<char>('a' + u));

            for (int v = 0; v < 26; ++v) {
                if (adj[u][v]) {
                    if (--indegree[v] == 0) {
                        q.push(v);
                    }
                }
            }
        }

        return static_cast<int>(order.size()) == uniqueChars ? order : "";
    }
};
