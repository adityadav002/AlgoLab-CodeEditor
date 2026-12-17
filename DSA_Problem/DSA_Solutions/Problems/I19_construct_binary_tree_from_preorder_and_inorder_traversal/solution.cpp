#include <unordered_map>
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
    TreeNode* build(const std::vector<int>& preorder,
                    int preLeft,
                    int preRight,
                    int inLeft,
                    const std::unordered_map<int, int>& inIndex) {
        if (preLeft > preRight) {
            return nullptr;
        }

        int rootVal = preorder[preLeft];
        TreeNode* root = new TreeNode(rootVal);

        int rootInIdx = inIndex.at(rootVal);
        int leftSize = rootInIdx - inLeft;

        root->left = build(preorder, preLeft + 1, preLeft + leftSize, inLeft, inIndex);
        root->right = build(preorder, preLeft + leftSize + 1, preRight, rootInIdx + 1, inIndex);

        return root;
    }

public:
    TreeNode* buildTree(std::vector<int>& preorder, std::vector<int>& inorder) {
        int n = static_cast<int>(preorder.size());
        std::unordered_map<int, int> inIndex;
        inIndex.reserve(n);
        for (int i = 0; i < n; ++i) {
            inIndex[inorder[i]] = i;
        }
        return build(preorder, 0, n - 1, 0, inIndex);
    }
};
