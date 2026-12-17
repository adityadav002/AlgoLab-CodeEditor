# Number of Ways to Reorder Array to Get Same BST

## A. Problem Information
- **ID:** O18
- **Title:** Number of Ways to Reorder Array to Get Same BST
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/number-of-ways-to-reorder-array-to-get-same-bst/
- **Topic(s):** Math and Number Theory, Combinatorics, Binary Search Tree, Monotonic Stack
- **Pattern:** P185 · Combinatorics / nCr, P183 · Modular Arithmetic
- **Difficulty:** Hard

## B. Original Information from Excel
- **Approach:** Pascal's triangle for small n; factorials + modular inverse for large n.
- **What You Learn (Hint/Learning):** nCr mod p
- **Complexity:** O(n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given a permutation `nums` of integers from `1` to `n`, inserting the elements from left to right builds a Binary Search Tree (BST). Return the number of *other* permutations of `nums` that yield the exact same BST, modulo $10^9 + 7$.

- **Input:** `vector<int>& nums` ($1 \le n \le 1000$, distinct integers from $1$ to $n$).
- **Output:** Integer count of reorderings (excluding the original `nums`) modulo $10^9 + 7$.
- **Key Observations:**
  - The first element `nums[0]` must remain the root of the BST.
  - All elements smaller than `nums[0]` go into the left subtree, and all elements larger than `nums[0]` go into the right subtree.
  - Elements in the left subtree do not interact with elements in the right subtree during insertion; only their **relative order** within their respective subtrees matters.
  - If the left subtree has size $L$ with $W_L$ valid orderings, and the right subtree has size $R$ with $W_R$ valid orderings, we can interleave them in $\binom{L + R}{L}$ ways, giving $\binom{L + R}{L} \cdot W_L \cdot W_R$ total orderings for the subtree.

## D. Intuition
A naive recursive partitioning takes $O(n^2)$ time on a skewed BST and $O(n^2)$ space if using Pascal's triangle. However, we can achieve **$O(n)$ time and $O(n)$ space** by noticing that the BST formed by inserting `nums[0..n-1]` is identical to the **min-Cartesian tree** built over the values `1..n` keyed by their insertion index `pos[v]`! Using a monotonic stack, we construct this BST in $O(n)$ time, precompute factorials and modular inverses in $O(n)$ time, and evaluate the DP bottom-up in $O(n)$ time.

## E. Optimal Approach
1. **Precompute Factorials & Inverse Factorials:** Compute `fact[0..n]` modulo $10^9 + 7$, compute `invFact[n] = fact[n]^(MOD-2) mod MOD` via Fermat's Little Theorem, and fill `invFact[n-1..1]` backwards in $O(n)$ time. This gives $O(1)$ queries for $\binom{n}{r} \bmod (10^9 + 7)$.
2. **Build BST via Cartesian Tree ($O(n)$):**
   - Record `pos[nums[i]] = i` for all $i$.
   - Iterate $v = 1 \dots n$ with a monotonic increasing stack (ordered by `pos[v]`):
     - Pop nodes with `pos[st.back()] > pos[v]`; the last popped node becomes `leftChild[v]`.
     - If the stack is non-empty, `v` becomes `rightChild[st.back()]`.
     - Push `v`.
3. **Bottom-up DP:** Compute an iterative pre-order traversal starting at `root = nums[0]` and iterate in reverse to process children before parents. For each node $u$:
   - `subSize[u] = 1 + lSize + rSize`
   - `ways[u] = nCr(lSize + rSize, lSize) * ways[l] % MOD * ways[r] % MOD`
4. Return `(ways[root] - 1 + MOD) % MOD`.

**Alternative / Trade-off:**
- Recursive partitioning + Pascal's triangle is simpler to code ($O(n^2)$ time and space) and also passes for $n \le 1000$, but the Cartesian tree + modular inverse approach scales to $n = 10^5+$ in $O(n)$ time and space.

## F. C++ Solution
- Precomputes factorials/inverse factorials, builds the BST in $O(n)$ using a monotonic stack, and evaluates subtree combinations iteratively.
- See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/O18_number_of_ways_to_reorder_array_to_get_same_bst/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n)$. Factorials and inverse factorials take $O(n + \log \text{MOD})$. Cartesian tree construction and iterative post-order DP each visit every node $O(1)$ times.
- **Auxiliary Space Complexity:** $O(n)$ for `fact`, `invFact`, `pos`, tree child arrays, and traversal stacks.
- **Total Space Complexity:** $O(n)$.

## H. Dry Run
Input: `nums = [3, 4, 5, 1, 2]` ($n = 5$)
1. `pos`: `pos[1]=3, pos[2]=4, pos[3]=0, pos[4]=1, pos[5]=2`.
2. Cartesian tree:
   - Root = `3` (`pos[3]=0`).
   - Left subtree of `3`: `1` (`pos=3`) with right child `2` (`pos=4`). Size $L = 2$, $W_L = \binom{1}{0} \cdot 1 \cdot 1 = 1$.
   - Right subtree of `3`: `4` (`pos=1`) with right child `5` (`pos=2`). Size $R = 2$, $W_R = \binom{1}{0} \cdot 1 \cdot 1 = 1$.
3. At root `3`:
   - `ways[3] = nCr(2 + 2, 2) * 1 * 1 = 6`.
4. Subtract 1 for the original array: `6 - 1 = 5`. Output: `5`.

## I. Edge Cases
- **$n \le 2$:** Only 1 valid permutation exists (the original array), so return `0`.
- **Sorted or reverse-sorted `nums`:** Skewed BST of height $n$. Iterative post-order traversal avoids call-stack overflow, and every node has $\binom{L+R}{L} = 1$, returning `0`.
- **Large counts:** Intermediate products of three `long long` values modulo $10^9 + 7$ fit in signed 64-bit integers (`(10^9+6)^2 < 10^{18} < 9.22 \times 10^{18}`), so taking `% MOD` after each multiplication prevents overflow.

## J. Correctness Explanation
In a BST, a value $v$ becomes an ancestor of $u$ if and only if $v$ is inserted before all values between $v$ and $u$ (inclusive). Thus, the root of any contiguous value range $[l, r]$ is the value in $[l, r]$ with the smallest insertion index `pos[v]`, which is the exact definition of a min-Cartesian tree over `pos[1..n]`. Because left and right subtree insertions are independent and each subtree's internal order is preserved, choosing which $L$ positions out of $L + R$ slots belong to the left subtree gives $\binom{L + R}{L}$ disjoint valid interleavings for every pair of valid left/right orderings.

## K. Additional Learning Information
- **Key Takeaway:** Recognizing that BST insertion order forms a Cartesian tree over `(value, index)` turns an $O(n^2)$ problem into $O(n)$, and Fermat's Little Theorem computes $\binom{n}{r} \bmod p$ in $O(1)$ per query after $O(n)$ preprocessing.
- **Pattern:** Combinatorics (`nCr mod p`), Modular Inverse, Cartesian Tree.
- **Common Mistakes:**
  - Forgetting to subtract `1` (the original array) at the end, or forgetting `+ MOD` before `% MOD` when `ways[root] == 0` mod `MOD`.
  - Integer overflow when multiplying 3 numbers without intermediate `% MOD`.
- **Interview Tips:** Mention both the Pascal's triangle $O(n^2)$ approach (good for small $n$ like $1000$) and the factorial + modular inverse + Cartesian tree $O(n)$ optimization.
- **Related Concepts:** Fermat's Little Theorem, Pascal's Triangle, Monotonic Stack, Cartesian Tree.
