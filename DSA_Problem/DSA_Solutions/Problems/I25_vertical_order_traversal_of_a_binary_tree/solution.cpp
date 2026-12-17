#include <algorithm>
#include <map>
#include <utility>
#include <vector>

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
private:
    void dfs(TreeNode* node,
             int row,
             int col,
             std::map<int, std::vector<std::pair<int, int>>>& columns) {
        if (node == nullptr) {
            return;
        }
        columns[col].emplace_back(row, node->val);
        dfs(node->left, row + 1, col - 1, columns);
        dfs(node->right, row + 1, col + 1, columns);
    }

public:
    std::vector<std::vector<int>> verticalTraversal(TreeNode* root) {
        // col -> list of (row, val)
        std::map<int, std::vector<std::pair<int, int>>> columns;
        dfs(root, 0, 0, columns);

        std::vector<std::vector<int>> result;
        result.reserve(columns.size());

        for (auto& entry : columns) {
            std::vector<std::pair<int, int>>& nodes = entry.second;
            std::sort(nodes.begin(), nodes.end());
            std::vector<int> colVals;
            colVals.reserve(nodes.size());
            for (const auto& node : nodes) {
                colVals.push_back(node.second);
            }
            result.push_back(std::move(colVals));
        }

        return result;
    }
};
