#include <numeric>
#include <utility>
#include <vector>

using namespace std;

class Solution {
private:
    struct DSU {
        vector<int> parent;
        vector<int> size;

        explicit DSU(int n) : parent(n + 1), size(n + 1, 1) {
            iota(parent.begin(), parent.end(), 0);
        }

        int find(int x) {
            if (parent[x] != x) {
                parent[x] = find(parent[x]);
            }
            return parent[x];
        }

        bool unite(int a, int b) {
            int ra = find(a);
            int rb = find(b);
            if (ra == rb) {
                return false;
            }
            if (size[ra] < size[rb]) {
                swap(ra, rb);
            }
            parent[rb] = ra;
            size[ra] += size[rb];
            return true;
        }
    };

public:
    vector<int> findRedundantConnection(vector<vector<int>>& edges) {
        int n = static_cast<int>(edges.size());
        DSU dsu(n);

        for (const auto& edge : edges) {
            if (!dsu.unite(edge[0], edge[1])) {
                return edge;
            }
        }

        return {};
    }
};
