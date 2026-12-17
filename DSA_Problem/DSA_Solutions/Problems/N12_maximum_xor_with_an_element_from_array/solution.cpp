#include <algorithm>
#include <array>
#include <vector>

using namespace std;

class Solution {
    struct BinaryTrie {
        static constexpr int MAX_BIT = 29; // 10^9 < 2^30
        vector<array<int, 2>> nodes;

        BinaryTrie() {
            nodes.reserve(1 << 16);
            nodes.push_back({-1, -1});
        }

        void insert(int num) {
            int curr = 0;
            for (int b = MAX_BIT; b >= 0; --b) {
                int bit = (num >> b) & 1;
                if (nodes[curr][bit] == -1) {
                    nodes[curr][bit] = static_cast<int>(nodes.size());
                    nodes.push_back({-1, -1});
                }
                curr = nodes[curr][bit];
            }
        }

        int maxXor(int x) const {
            int curr = 0;
            int ans = 0;
            for (int b = MAX_BIT; b >= 0; --b) {
                int bit = (x >> b) & 1;
                int desired = bit ^ 1;
                if (nodes[curr][desired] != -1) {
                    ans |= (1 << b);
                    curr = nodes[curr][desired];
                } else {
                    curr = nodes[curr][bit];
                }
            }
            return ans;
        }
    };

public:
    vector<int> maximizeXor(vector<int>& nums, vector<vector<int>>& queries) {
        sort(nums.begin(), nums.end());

        int q = static_cast<int>(queries.size());
        struct Query {
            int m;
            int x;
            int idx;
        };
        vector<Query> sortedQueries;
        sortedQueries.reserve(q);
        for (int i = 0; i < q; ++i) {
            sortedQueries.push_back({queries[i][1], queries[i][0], i});
        }
        sort(sortedQueries.begin(), sortedQueries.end(),
             [](const Query& a, const Query& b) { return a.m < b.m; });

        vector<int> ans(q, -1);
        BinaryTrie trie;
        int ptr = 0;
        int n = static_cast<int>(nums.size());

        for (const auto& query : sortedQueries) {
            while (ptr < n && nums[ptr] <= query.m) {
                trie.insert(nums[ptr]);
                ++ptr;
            }
            if (ptr > 0) {
                ans[query.idx] = trie.maxXor(query.x);
            }
        }

        return ans;
    }
};
