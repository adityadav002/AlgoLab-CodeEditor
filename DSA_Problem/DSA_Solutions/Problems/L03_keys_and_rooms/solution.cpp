#include <vector>

using namespace std;

class Solution {
private:
    int dfs(int room, const vector<vector<int>>& rooms, vector<bool>& visited) {
        visited[room] = true;
        int count = 1;
        for (int key : rooms[room]) {
            if (!visited[key]) {
                count += dfs(key, rooms, visited);
            }
        }
        return count;
    }

public:
    bool canVisitAllRooms(vector<vector<int>>& rooms) {
        int n = static_cast<int>(rooms.size());
        vector<bool> visited(n, false);
        return dfs(0, rooms, visited) == n;
    }
};
