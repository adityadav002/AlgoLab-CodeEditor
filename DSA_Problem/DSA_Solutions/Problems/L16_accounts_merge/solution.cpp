#include <algorithm>
#include <numeric>
#include <string>
#include <unordered_map>
#include <utility>
#include <vector>

using namespace std;

class Solution {
private:
    struct DSU {
        vector<int> parent;
        vector<int> size;

        explicit DSU(int n) : parent(n), size(n, 1) {
            iota(parent.begin(), parent.end(), 0);
        }

        int find(int x) {
            if (parent[x] != x) {
                parent[x] = find(parent[x]);
            }
            return parent[x];
        }

        void unite(int a, int b) {
            int ra = find(a);
            int rb = find(b);
            if (ra == rb) {
                return;
            }
            if (size[ra] < size[rb]) {
                swap(ra, rb);
            }
            parent[rb] = ra;
            size[ra] += size[rb];
        }
    };

public:
    vector<vector<string>> accountsMerge(vector<vector<string>>& accounts) {
        int n = static_cast<int>(accounts.size());
        DSU dsu(n);
        unordered_map<string, int> emailToAccount;

        for (int i = 0; i < n; ++i) {
            for (int j = 1; j < static_cast<int>(accounts[i].size()); ++j) {
                const string& email = accounts[i][j];
                auto it = emailToAccount.find(email);
                if (it == emailToAccount.end()) {
                    emailToAccount.emplace(email, i);
                } else {
                    dsu.unite(i, it->second);
                }
            }
        }

        unordered_map<int, vector<string>> merged;
        for (const auto& kv : emailToAccount) {
            const string& email = kv.first;
            int accIdx = kv.second;
            int root = dsu.find(accIdx);
            merged[root].push_back(email);
        }

        vector<vector<string>> result;
        result.reserve(merged.size());
        for (auto& kv : merged) {
            int root = kv.first;
            vector<string>& emails = kv.second;
            sort(emails.begin(), emails.end());
            vector<string> account;
            account.reserve(emails.size() + 1);
            account.push_back(accounts[root][0]);
            for (auto& email : emails) {
                account.push_back(move(email));
            }
            result.push_back(move(account));
        }

        return result;
    }
};
