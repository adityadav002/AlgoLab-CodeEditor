#include <array>
#include <string>
#include <vector>

using namespace std;

class Solution {
private:
    struct Node {
        array<int, 26> next;
        int wordIdx = -1;
        int remWords = 0;
        Node() { next.fill(-1); }
    };

public:
    vector<string> findWords(vector<vector<char>>& board, vector<string>& words) {
        vector<Node> nodes(1);
        for (int idx = 0; idx < static_cast<int>(words.size()); ++idx) {
            int cur = 0;
            ++nodes[cur].remWords;
            for (char c : words[idx]) {
                int ch = c - 'a';
                if (nodes[cur].next[ch] == -1) {
                    nodes[cur].next[ch] = static_cast<int>(nodes.size());
                    nodes.emplace_back();
                }
                cur = nodes[cur].next[ch];
                ++nodes[cur].remWords;
            }
            nodes[cur].wordIdx = idx;
        }

        int rows = static_cast<int>(board.size());
        int cols = static_cast<int>(board[0].size());
        vector<string> result;
        constexpr int dr[4] = {-1, 1, 0, 0};
        constexpr int dc[4] = {0, 0, -1, 1};

        auto dfs = [&](auto& self, int r, int c, int nodeIdx) -> int {
            char ch = board[r][c];
            int nxt = nodes[nodeIdx].next[ch - 'a'];
            if (nxt == -1 || nodes[nxt].remWords == 0) {
                return 0;
            }

            int found = 0;
            if (nodes[nxt].wordIdx != -1) {
                result.push_back(words[nodes[nxt].wordIdx]);
                nodes[nxt].wordIdx = -1;
                ++found;
            }

            board[r][c] = '#';
            for (int d = 0; d < 4; ++d) {
                int nr = r + dr[d];
                int nc = c + dc[d];
                if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && board[nr][nc] != '#') {
                    found += self(self, nr, nc, nxt);
                    if (nodes[nxt].remWords - found == 0) {
                        break;
                    }
                }
            }
            board[r][c] = ch;

            nodes[nxt].remWords -= found;
            return found;
        };

        for (int r = 0; r < rows; ++r) {
            for (int c = 0; c < cols; ++c) {
                if (nodes[0].remWords == 0) {
                    return result;
                }
                dfs(dfs, r, c, 0);
            }
        }

        return result;
    }
};
