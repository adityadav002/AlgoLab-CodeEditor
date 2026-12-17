#include <unordered_map>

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
    int pathSum(TreeNode* root, int targetSum) {
        unordered_map<long long, int> prefixCount;
        prefixCount[0] = 1;
        return dfs(root, 0LL, static_cast<long long>(targetSum), prefixCount);
    }

private:
    int dfs(TreeNode* node, long long currSum, long long targetSum,
            unordered_map<long long, int>& prefixCount) {
        if (node == nullptr) {
            return 0;
        }

        currSum += node->val;

        int count = 0;
        auto it = prefixCount.find(currSum - targetSum);
        if (it != prefixCount.end()) {
            count += it->second;
        }

        ++prefixCount[currSum];
        count += dfs(node->left, currSum, targetSum, prefixCount);
        count += dfs(node->right, currSum, targetSum, prefixCount);
        --prefixCount[currSum];

        return count;
    }
};
