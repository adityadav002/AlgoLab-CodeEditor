#include <algorithm>
#include <utility>

using namespace std;

// Definition provided by LeetCode
struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
    TreeNode() : val(0), left(nullptr), right(nullptr) {}
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
    TreeNode(int x, TreeNode* left, TreeNode* right) : val(x), left(nullptr), right(right) {}
};

class Solution {
private:
    // States:
    // 0 -> Node is NOT covered (needs its parent to place a camera)
    // 1 -> Node HAS a camera
    // 2 -> Node IS covered (by a child or is null), no camera on itself
    int cameras = 0;

    int dfs(TreeNode* node) {
        if (!node) {
            return 2; // Null nodes are considered covered without needing a camera
        }

        int left = dfs(node->left);
        int right = dfs(node->right);

        // If either child is uncovered, this node MUST place a camera
        if (left == 0 || right == 0) {
            ++cameras;
            return 1;
        }

        // If either child has a camera, this node is now covered
        if (left == 1 || right == 1) {
            return 2;
        }

        // Both children are covered (state 2) without cameras, so this node is uncovered
        return 0;
    }

public:
    int minCameraCover(TreeNode* root) {
        cameras = 0;
        if (dfs(root) == 0) {
            ++cameras;
        }
        return cameras;
    }
};
