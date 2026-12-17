#include <vector>

using namespace std;

class Solution {
private:
    void dfs(int u, const vector<vector<int>>& isConnected, vector<bool>& visited) {
        visited[u] = true;
        int n = static_cast<int>(isConnected.size());
        for (int v = 0; v < n; ++v) {
            if (isConnected[u][v] == 1 && !visited[v]) {
                dfs(v, isConnected, visited);
            }
        }
    }

public:
    int findCircleNum(vector<vector<int>>& isConnected) {
        int n = static_cast<int>(isConnected.size());
        vector<bool> visited(n, false);
        int provinces = 0;

        for (int i = 0; i < n; ++i) {
            if (!visited[i]) {
                ++provinces;
                dfs(i, isConnected, visited);
            }
        }

        return provinces;
    }
};
