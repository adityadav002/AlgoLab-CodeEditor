#include <vector>

using namespace std;

class Solution {
private:
    bool hasCycle(int u, const vector<vector<int>>& adj, vector<int>& state) {
        state[u] = 1;  // Visiting (in current recursion stack)
        for (int v : adj[u]) {
            if (state[v] == 1) {
                return true;
            }
            if (state[v] == 0 && hasCycle(v, adj, state)) {
                return true;
            }
        }
        state[u] = 2;  // Visited (completely explored)
        return false;
    }

public:
    bool canFinish(int numCourses, vector<vector<int>>& prerequisites) {
        vector<vector<int>> adj(numCourses);
        for (const auto& pre : prerequisites) {
            // pre = [course, prereq]: prereq -> course
            adj[pre[1]].push_back(pre[0]);
        }

        // 0 = unvisited, 1 = visiting (in stack), 2 = visited
        vector<int> state(numCourses, 0);
        for (int i = 0; i < numCourses; ++i) {
            if (state[i] == 0 && hasCycle(i, adj, state)) {
                return false;
            }
        }

        return true;
    }
};
