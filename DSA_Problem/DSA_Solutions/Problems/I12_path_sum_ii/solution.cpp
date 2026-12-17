#include <vector>

using namespace std;

// Definition provided by LeetCode
struct TreeNode {
    int val;
    TreeNode *left;
    TreeNode *right;
    TreeNode() : val(0), left(nullptr), right(nullptr) {}
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
    TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}
};

class Solution {
public:
    vector<vector<int>> pathSum(TreeNode* root, int targetSum) {
        vector<vector<int>> result;
        vector<int> currentPath;
        dfs(root, static_cast<long long>(targetSum), currentPath, result);
        return result;
    }

private:
    void dfs(TreeNode* node, long long remaining, vector<int>& currentPath,
             vector<vector<int>>& result) {
        if (node == nullptr) {
            return;
        }

        currentPath.push_back(node->val);
        remaining -= node->val;

        if (node->left == nullptr && node->right == nullptr && remaining == 0) {
            result.push_back(currentPath);
        } else {
            dfs(node->left, remaining, currentPath, result);
            dfs(node->right, remaining, currentPath, result);
        }

        currentPath.pop_back();
    }
};
