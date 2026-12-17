# I05 · Binary Tree Inorder Traversal

## A. Problem Information
- **ID:** I05
- **Title:** Binary Tree Inorder Traversal
- **Platform:** LeetCode (94)
- **URL:** https://leetcode.com/problems/binary-tree-inorder-traversal/
- **Topic(s):** Stack, Tree, Depth-First Search, Binary Tree
- **Pattern:** P93 · Iterative Traversals (Secondary: P90 · DFS Traversals)
- **Difficulty:** Easy

## B. Original Information from Excel
- **Approach:** Explicit stack; in-order: push left spine, pop, visit, go right.
- **What You Learn (Hint/Learning):** Recursive + iterative
- **Complexity:** O(n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
- **Goal:** Given the `root` of a binary tree, return the **inorder** traversal (`Left -> Node -> Right`) of its nodes' values.
- **Constraint Highlights:**
  - Number of nodes in `[0, 100]`
  - `-100 <= Node.val <= 100`
  - Follow-up: Recursive solution is trivial; could you do it iteratively?
- **Key Observations:**
  - An explicit `std::stack<TreeNode*>` simulates the call stack of recursive inorder traversal: descend all the way left while pushing nodes, then pop, record the value, and move to the right child.

## D. Intuition
To visit `Left -> Node -> Right` iteratively without modifying the tree:
1. Keep walking down `curr->left`, pushing every node onto the stack so we remember to come back to it.
2. When `curr` becomes `nullptr`, the top of the stack is the next unvisited node whose entire left subtree has been processed.
3. Pop it, record its value, and set `curr = curr->right` to process its right subtree.

## E. Optimal Approach
1. Initialize an empty `result` vector, an empty `stack<TreeNode*> st`, and `curr = root`.
2. Loop while `curr != nullptr || !st.empty()`:
   - While `curr != nullptr`: `st.push(curr); curr = curr->left;`
   - `curr = st.top(); st.pop();`
   - `result.push_back(curr->val);`
   - `curr = curr->right;`
3. Return `result`.

**Trade-offs:**
- **Iterative Stack:** $O(n)$ time, $O(h)$ space, no recursion stack overflow risk, does not mutate the tree.
- **Morris Traversal:** $O(n)$ time, $O(1)$ space, temporarily mutates `right` pointers of predecessors.

## F. C++ Solution
Uses the iterative explicit-stack approach (`push left spine, pop, visit, go right`).
See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/I05_binary_tree_inorder_traversal/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n)$, where $n$ is the number of nodes. Each node is pushed onto the stack once and popped once.
- **Auxiliary Space:** $O(h)$ for the explicit stack, where $h$ is the height of the tree ($O(\log n)$ balanced, $O(n)$ skewed), excluding the output vector.
- **Total Space:** $O(n)$ including the output vector.

## H. Dry Run
Tree: `[1, null, 2, 3]` (`1` has right child `2`, which has left child `3`):
1. `curr = 1`: push `1`, `curr = 1->left (null)`.
2. Pop `1`, visit `1` (`result = [1]`), `curr = 1->right (2)`.
3. `curr = 2`: push `2`, `curr = 3`, push `3`, `curr = null`.
4. Pop `3`, visit `3` (`result = [1, 3]`), `curr = 3->right (null)`.
5. Pop `2`, visit `2` (`result = [1, 3, 2]`), `curr = 2->right (null)`.
6. Loop ends -> `[1, 3, 2]`.

## I. Edge Cases
- Empty tree (`root == nullptr`): loop doesn't run, returns `[]`.
- Single node: returns `[root->val]`.
- Left-skewed tree: pushes all $n$ nodes onto the stack, then pops in reverse order.

## J. Correctness Explanation
Loop invariant: at the start of each outer iteration, every node already visited and its entire left subtree have been output; every node remaining on `st` has had its left subtree (or the path down to `curr`) queued, and its right subtree has not yet been entered. Popping a node only happens after `curr` reaches `nullptr` on its left branch, guaranteeing `Left -> Node -> Right` order.

## K. Additional Learning Information
- **Key Takeaway:** The "push left spine, pop, visit, go right" loop is the standard iterative template for inorder traversal and BST iterators.
- **Pattern:** Iterative Traversals (`P93`), DFS Traversals (`P90`).
- **Common Mistakes:** Pushing `curr->right` onto the stack inside the pop step instead of simply setting `curr = curr->right` (which causes duplicate visits or missed left spines of right subtrees).
- **Related Concepts:** Binary Search Tree Iterator, Kth Smallest Element in a BST, Validate Binary Search Tree, Morris Inorder Traversal.
