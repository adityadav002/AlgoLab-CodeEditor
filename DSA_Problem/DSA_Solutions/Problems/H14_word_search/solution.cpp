#include <algorithm>
#include <array>
#include <string>
#include <vector>

using namespace std;

class Solution {
private:
    bool dfs(vector<vector<char>>& board, const string& word, int r, int c, int idx) {
        if (idx == static_cast<int>(word.size())) {
            return true;
        }
        int rows = static_cast<int>(board.size());
        int cols = static_cast<int>(board[0].size());
        if (r < 0 || r >= rows || c < 0 || c >= cols || board[r][c] != word[idx]) {
            return false;
        }

        char saved = board[r][c];
        board[r][c] = '#'; // Mark visited in-place

        static constexpr int dr[4] = {-1, 1, 0, 0};
        static constexpr int dc[4] = {0, 0, -1, 1};
        for (int d = 0; d < 4; ++d) {
            if (dfs(board, word, r + dr[d], c + dc[d], idx + 1)) {
                board[r][c] = saved;
                return true;
            }
        }

        board[r][c] = saved; // Restore cell
        return false;
    }

public:
    bool exist(vector<vector<char>>& board, string word) {
        int rows = static_cast<int>(board.size());
        int cols = static_cast<int>(board[0].size());
        if (static_cast<int>(word.size()) > rows * cols) {
            return false;
        }

        // Frequency pruning: ensure board has enough characters for word
        array<int, 128> count{};
        for (const auto& row : board) {
            for (char ch : row) {
                ++count[static_cast<unsigned char>(ch)];
            }
        }
        for (char ch : word) {
            if (--count[static_cast<unsigned char>(ch)] < 0) {
                return false;
            }
        }

        // Reverse word if starting from the rarer end reduces branching
        int frontCount = 0;
        int backCount = 0;
        for (const auto& row : board) {
            for (char ch : row) {
                if (ch == word.front()) ++frontCount;
                if (ch == word.back()) ++backCount;
            }
        }
        if (backCount < frontCount) {
            reverse(word.begin(), word.end());
        }

        for (int r = 0; r < rows; ++r) {
            for (int c = 0; c < cols; ++c) {
                if (board[r][c] == word[0] && dfs(board, word, r, c, 0)) {
                    return true;
                }
            }
        }
        return false;
    }
};
