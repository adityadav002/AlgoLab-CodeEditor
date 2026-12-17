# I24 · Serialize and Deserialize Binary Tree

## A. Problem Information
- **ID:** I24 (Num ID: 189)
- **Title:** Serialize and Deserialize Binary Tree
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/serialize-and-deserialize-binary-tree/
- **Topic(s):** Trees, Design, Depth-First Search, String
- **Pattern:** P99 · Serialize / Deserialize
- **Difficulty:** Hard (Level: Advanced)

---

## B. Original Information from Excel
- **Approach:** `Preorder with null markers (or level order) and an iterator/queue to rebuild.`
- **Hint / What You Learn:** `Null markers`
- **Complexity:** `O(n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Design an algorithm to serialize and deserialize a binary tree into a string and back to the identical tree structure.

- **Input/Output:**
  - `string serialize(TreeNode* root)`
  - `TreeNode* deserialize(string data)`
- **Constraints:**
  - The number of nodes in the tree is in `[0, 10^4]`.
  - `-1000 <= Node.val <= 1000`

---

## D. Intuition
A standard preorder traversal alone is ambiguous without knowing where `nullptr` children occur. By explicitly emitting a sentinel marker (`#`) whenever we encounter a `nullptr` child, the preorder token stream uniquely encodes the exact tree structure.

During deserialization, reading tokens left-to-right from an `istringstream` mirrors the exact preorder sequence:
- If the next token is `#`, return `nullptr`.
- Otherwise, construct `TreeNode(stoi(token))`, recursively deserialize `node->left`, then recursively deserialize `node->right`.

---

## E. Optimal Approach
1. **Serialize:**
   - Use a `std::ostringstream` and preorder DFS.
   - If `node == nullptr`, append `"# "`.
   - Else append `node->val` followed by `' '`, then recurse on `node->left` and `node->right`.
2. **Deserialize:**
   - Wrap `data` in a `std::istringstream`.
   - Read the next whitespace-delimited token:
     - If `token == "#"` (or stream ends), return `nullptr`.
     - Otherwise, create `new TreeNode(std::stoi(token))`, set `node->left = deserializeHelper(in)`, and `node->right = deserializeHelper(in)`.

---

## F. C++ Solution
The solution implements `Codec::serialize` and `Codec::deserialize` using preorder traversal with `#` null markers and string streams.

See [solution.cpp](solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$ for both `serialize` and `deserialize`, where $n$ is the number of nodes (a tree with $n$ nodes has $n + 1$ null pointers, so $2n + 1$ tokens are processed).
- **Auxiliary Space Complexity:** $O(n)$ for the serialized string / stream buffer and $O(h)$ for the recursion call stack.
- **Total Space Complexity:** $O(n)$.

---

## H. Dry Run
Tree: `[1, 2, 3, null, null, 4, 5]`
1. `serialize(1)` → `"1 2 # # 3 4 # # 5 # # "`.
2. `deserialize`:
   - Reads `"1"` → creates `1`.
     - Reads `"2"` → creates `2`.
       - Reads `"#"` → `nullptr`, reads `"#"` → `nullptr`.
     - Reads `"3"` → creates `3`.
       - Reads `"4"` → creates `4` (`#`, `#`).
       - Reads `"5"` → creates `5` (`#`, `#`).
3. Reconstructed tree is identical to `[1, 2, 3, null, null, 4, 5]`.

---

## I. Edge Cases
- Empty tree (`root == nullptr`): `serialize` produces `"# "`, `deserialize` returns `nullptr`.
- Negative node values (e.g., `-1000`): `std::stoi` parses negative numbers cleanly, and space-separation avoids ambiguity with `-`.
- Single node: `"1 # # "`.

---

## J. Correctness Explanation
A binary tree with $n$ nodes has $n$ internal/leaf nodes and $n + 1$ external `nullptr` leaves. Writing `#` for every `nullptr` produces a full extended binary tree representation in preorder. Because every non-null node has arity 2 and every `#` has arity 0, the prefix (preorder) expression is uniquely parsable without parentheses or an auxiliary inorder array.

---

## K. Additional Learning Information
- **Key Takeaway:** Adding explicit null markers (`#`) to a preorder traversal makes any binary tree uniquely reconstructible in $O(n)$ time.
- **Pattern:** P99 · Serialize / Deserialize.
- **Common Mistakes:**
  - Forgetting a delimiter between multi-digit or negative numbers.
  - Using `std::istringstream` without passing it by reference (`&`), which copies/resets the stream position on recursive calls.
- **Interview Tips:** Level-order (BFS) serialization with a queue is an equally valid $O(n)$ alternative and avoids deep recursion on skewed trees.
