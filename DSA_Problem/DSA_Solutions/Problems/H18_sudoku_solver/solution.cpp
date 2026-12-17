#include <utility>
#include <vector>

using namespace std;

class Solution {
private:
    int rowMask[9]{};
    int colMask[9]{};
    int boxMask[9]{};
    vector<pair<int, int>> empties;

    inline int getBox(int r, int c) const {
        return (r / 3) * 3 + (c / 3);
    }

    static int popcount9(int mask) {
        int count = 0;
        while (mask != 0) {
            mask &= (mask - 1);
            ++count;
        }
        return count;
    }

    static int lowestBitIndex(int bit) {
        int idx = 0;
        while ((bit >> idx) != 1) {
            ++idx;
        }
        return idx;
    }

    bool backtrack(vector<vector<char>>& board, int idx) {
        if (idx == static_cast<int>(empties.size())) {
            return true;
        }

        // MRV (Minimum Remaining Values): pick the remaining empty cell with fewest candidates
        int bestIdx = idx;
        int minCandidates = 10;
        int bestAvailable = 0;

        for (int i = idx; i < static_cast<int>(empties.size()); ++i) {
            int r = empties[i].first;
            int c = empties[i].second;
            int used = rowMask[r] | colMask[c] | boxMask[getBox(r, c)];
            int available = (~used) & 0x1FF;
            int count = popcount9(available);
            if (count == 0) {
                return false;
            }
            if (count < minCandidates) {
                minCandidates = count;
                bestIdx = i;
                bestAvailable = available;
                if (count == 1) {
                    break;
                }
            }
        }

        swap(empties[idx], empties[bestIdx]);
        int r = empties[idx].first;
        int c = empties[idx].second;
        int b = getBox(r, c);

        int available = bestAvailable;
        while (available != 0) {
            int bit = available & -available;
            int digit = lowestBitIndex(bit); // 0..8 corresponding to '1'..'9'
            available ^= bit;

            board[r][c] = static_cast<char>('1' + digit);
            rowMask[r] |= bit;
            colMask[c] |= bit;
            boxMask[b] |= bit;

            if (backtrack(board, idx + 1)) {
                return true;
            }

            board[r][c] = '.';
            rowMask[r] ^= bit;
            colMask[c] ^= bit;
            boxMask[b] ^= bit;
        }

        swap(empties[idx], empties[bestIdx]);
        return false;
    }

public:
    void solveSudoku(vector<vector<char>>& board) {
        empties.clear();
        for (int i = 0; i < 9; ++i) {
            rowMask[i] = colMask[i] = boxMask[i] = 0;
        }

        for (int r = 0; r < 9; ++r) {
            for (int c = 0; c < 9; ++c) {
                if (board[r][c] == '.') {
                    empties.emplace_back(r, c);
                } else {
                    int bit = 1 << (board[r][c] - '1');
                    rowMask[r] |= bit;
                    colMask[c] |= bit;
                    boxMask[getBox(r, c)] |= bit;
                }
            }
        }

        backtrack(board, 0);
    }
};
