#include <utility>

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
    void recoverTree(TreeNode* root) {
        TreeNode* first = nullptr;
        TreeNode* second = nullptr;
        TreeNode* prev = nullptr;
        TreeNode* curr = root;

        auto visit = [&](TreeNode* node) {
            if (prev != nullptr && prev->val > node->val) {
                if (first == nullptr) {
                    first = prev;
                }
                second = node;
            }
            prev = node;
        };

        // Morris Inorder Traversal: O(n) time, O(1) space
        while (curr != nullptr) {
            if (curr->left == nullptr) {
                visit(curr);
                curr = curr->right;
            } else {
                TreeNode* pred = curr->left;
                while (pred->right != nullptr && pred->right != curr) {
                    pred = pred->right;
                }

                if (pred->right == nullptr) {
                    pred->right = curr; // Create temporary thread
                    curr = curr->left;
                } else {
                    pred->right = nullptr; // Restore tree structure
                    visit(curr);
                    curr = curr->right;
                }
            }
        }

        if (first != nullptr && second != nullptr) {
            std::swap(first->val, second->val);
        }
    }
};
