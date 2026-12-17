# I19 · Construct Binary Tree from Preorder and Inorder Traversal

## A. Problem Information
- **ID:** I19 (Num ID: 184)
- **Title:** Construct Binary Tree from Preorder and Inorder Traversal
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/
- **Topic(s):** Trees, Divide and Conquer, Hash Table
- **Pattern:** P98 · Tree Construction
- **Difficulty:** Medium (Level: Medium)

---

## B. Original Information from Excel
- **Approach:** `Preorder gives the root; split inorder using an index map; recurse on sizes.`
- **Hint / What You Learn:** `Index map`
- **Complexity:** `O(n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
Given two integer arrays `preorder` and `inorder` where `preorder` is the preorder traversal of a binary tree and `inorder` is the inorder traversal of the same tree, construct and return the binary tree.

- **Input:** `vector<int>& preorder`, `vector<int>& inorder`
- **Output:** `TreeNode*`
- **Constraints:**
  - `1 <= preorder.length <= 3000`
  - `inorder.length == preorder.length`
  - `-3000 <= preorder[i], inorder[i] <= 3000`
  - `preorder` and `inorder` consist of **unique** values.
  - Each value of `inorder` also appears in `preorder`.
  - `preorder` and `inorder` are guaranteed to represent a valid binary tree.

---

## D. Intuition
- In **preorder** (`Root, Left, Right`), the first element of any range is always the root of that subtree.
- In **inorder** (`Left, Root, Right`), finding that root's index splits the array into the left subtree (everything to the left of `rootInIdx`) and the right subtree (everything to the right of `rootInIdx`).
- Knowing `leftSize = rootInIdx - inLeft`, we know the exact slice of `preorder` belonging to the left subtree (`[preLeft + 1, preLeft + leftSize]`) and the right subtree (`[preLeft + leftSize + 1, preRight]`).
- Precomputing an `unordered_map<int, int>` from value to its index in `inorder` makes each split $O(1)$ instead of $O(n)$.

---

## E. Optimal Approach
1. Build `inIndex` mapping each `inorder[i]` to `i`.
2. Call `build(preorder, 0, n - 1, 0, inIndex)`:
   - If `preLeft > preRight`, return `nullptr`.
   - Create `root = new TreeNode(preorder[preLeft])`.
   - Look up `rootInIdx = inIndex[root->val]`.
   - Compute `leftSize = rootInIdx - inLeft`.
   - `root->left = build(preorder, preLeft + 1, preLeft + leftSize, inLeft, inIndex)`.
   - `root->right = build(preorder, preLeft + leftSize + 1, preRight, rootInIdx + 1, inIndex)`.
   - Return `root`.

---

## F. C++ Solution
The solution implements `Solution::buildTree(vector<int>& preorder, vector<int>& inorder)` using an `unordered_map` for $O(1)$ root index lookup and index-range recursion without copying subarrays.

See [solution.cpp](solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(n)$, where $n$ is the number of nodes. Building the hash map takes $O(n)$ expected time, and each of the $n$ recursive calls performs $O(1)$ work.
- **Auxiliary Space Complexity:** $O(n)$ for the hash map `inIndex` plus $O(h)$ for the recursion stack ($O(n)$ overall).
- **Total Space Complexity:** $O(n)$ including the constructed tree.

---

## H. Dry Run
`preorder = [3, 9, 20, 15, 7]`, `inorder = [9, 3, 15, 20, 7]`
1. `inIndex = {9:0, 3:1, 15:2, 20:3, 7:4}`.
2. `build(0, 4, inLeft=0)`: root = `3`, `rootInIdx = 1`, `leftSize = 1`.
   - Left: `build(1, 1, inLeft=0)` → root = `9`, `rootInIdx = 0`, `leftSize = 0` → `9` with `nullptr` children.
   - Right: `build(2, 4, inLeft=2)` → root = `20`, `rootInIdx = 3`, `leftSize = 1`.
     - Left: `build(3, 3, inLeft=2)` → `15`.
     - Right: `build(4, 4, inLeft=4)` → `7`.
3. Constructed tree matches `[3, 9, 20, null, null, 15, 7]`.

---

## I. Edge Cases
- Single node (`n = 1`): `preLeft == preRight == 0`, returns single `TreeNode`.
- Left-skewed or right-skewed tree: `leftSize` is either `preRight - preLeft` or `0`; empty side hits `preLeft > preRight` and returns `nullptr`.

---

## J. Correctness Explanation
Because all node values are unique, each value in `preorder` uniquely identifies its position in `inorder`. By induction on subtree size, `preorder[preLeft]` is the root, `inorder[inLeft .. rootInIdx - 1]` contains the exact `leftSize` nodes of the left subtree, and `preorder[preLeft + 1 .. preLeft + leftSize]` is its preorder traversal. The remaining `preorder` and `inorder` elements form the right subtree.

---

## K. Additional Learning Information
- **Key Takeaway:** Combine an `inorder` value-to-index map with `preorder` (or `postorder`) range bounds to reconstruct any unique-value binary tree in $O(n)$ time.
- **Pattern:** P98 · Tree Construction.
- **Common Mistakes:**
  - Slicing vectors recursively, which degrades time and space to $O(n^2)$.
  - Miscomputing `leftSize` (using `rootInIdx` directly instead of `rootInIdx - inLeft`).
- **Interview Tips:** Note that unique values are required; with duplicates, `preorder + inorder` cannot uniquely determine a tree.
