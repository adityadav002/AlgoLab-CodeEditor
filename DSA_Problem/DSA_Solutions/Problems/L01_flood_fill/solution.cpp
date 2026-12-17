#include <vector>

using namespace std;

class Solution {
private:
    void dfs(vector<vector<int>>& image, int r, int c, int origColor, int newColor) {
        int rows = static_cast<int>(image.size());
        int cols = static_cast<int>(image[0].size());

        if (r < 0 || r >= rows || c < 0 || c >= cols || image[r][c] != origColor) {
            return;
        }

        image[r][c] = newColor;

        dfs(image, r - 1, c, origColor, newColor);
        dfs(image, r + 1, c, origColor, newColor);
        dfs(image, r, c - 1, origColor, newColor);
        dfs(image, r, c + 1, origColor, newColor);
    }

public:
    vector<vector<int>> floodFill(vector<vector<int>>& image, int sr, int sc, int color) {
        int origColor = image[sr][sc];
        if (origColor == color) {
            return image;
        }

        dfs(image, sr, sc, origColor, color);
        return image;
    }
};
