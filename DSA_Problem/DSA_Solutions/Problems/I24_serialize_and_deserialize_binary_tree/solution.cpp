#include <sstream>
#include <string>

// Definition provided by LeetCode
struct TreeNode {
    int val;
    TreeNode *left;
    TreeNode *right;
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
};

class Codec {
private:
    void serializeHelper(TreeNode* node, std::ostringstream& out) {
        if (node == nullptr) {
            out << "# ";
            return;
        }
        out << node->val << ' ';
        serializeHelper(node->left, out);
        serializeHelper(node->right, out);
    }

    TreeNode* deserializeHelper(std::istringstream& in) {
        std::string token;
        if (!(in >> token) || token == "#") {
            return nullptr;
        }
        TreeNode* node = new TreeNode(std::stoi(token));
        node->left = deserializeHelper(in);
        node->right = deserializeHelper(in);
        return node;
    }

public:
    // Encodes a tree to a single string.
    std::string serialize(TreeNode* root) {
        std::ostringstream out;
        serializeHelper(root, out);
        return out.str();
    }

    // Decodes your encoded data to tree.
    TreeNode* deserialize(std::string data) {
        std::istringstream in(data);
        return deserializeHelper(in);
    }
};
