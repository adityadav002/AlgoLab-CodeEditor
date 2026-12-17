# A. Problem Information
- **Problem ID:** J01
- **Title:** Last Stone Weight
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/last-stone-weight/
- **Topic(s):** J Heap Priority Queue, Simulation
- **Pattern:** P110 · Top K Elements
- **Difficulty:** Easy

---

# B. Original Information from Excel
- **Approach:** Keep a size-K MIN-heap for the K largest; evict the root when a larger item arrives.
- **What You Learn:** Heap API basics
- **Complexity:** O(n log k)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

# C. Problem Understanding
You are given an array of integers `stones` where `stones[i]` is the weight of the `i`-th stone.
On each turn, we choose the **heaviest two stones** and smash them together. Suppose the heaviest two stones have weights `x` and `y` with `x <= y`:
- If `x == y`, both stones are destroyed.
- If `x != y`, the stone of weight `x` is destroyed, and the stone of weight `y` has new weight `y - x`.

At the end of the game, there is **at most one** stone left. Return the weight of the last remaining stone, or `0` if there are no stones left.

**Input / Output:**
- **Input:** `vector<int>& stones`
- **Output:** `int`

**Constraints:**
- `1 <= stones.length <= 30`
- `1 <= stones[i] <= 1000`

---

# D. Intuition
We repeatedly need to extract the two largest elements and possibly insert their difference back into the collection. A **max-heap** (`std::priority_queue<int>`) supports `top()` in `O(1)` and both `pop()` and `push()` in `O(log n)`, making it the natural data structure for simulating this process.

---

# E. Optimal Approach
1. Build a max-heap from `stones` in `O(n)` time using `priority_queue<int> maxHeap(stones.begin(), stones.end());`.
2. While `maxHeap.size() > 1`:
   - Pop the heaviest stone `y`.
   - Pop the second heaviest stone `x`.
   - If `y != x`, push `y - x` back into `maxHeap`.
3. If `maxHeap` is empty, return `0`; otherwise return `maxHeap.top()`.

**Alternative:**
Since `stones[i] <= 1000`, a bucket/counting array of size `1001` can solve this in `O(n + W)` time (`W = max(stones)`). However, the max-heap solution is more general (works for arbitrary weights) and directly teaches standard heap operations.

---

# F. C++ Solution
Uses `std::priority_queue<int>` initialized in `O(n)` via range constructor.
See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/J01_last_stone_weight/solution.cpp).

---

# G. Complexity Analysis
- **Time Complexity:** `O(n log n)` — Building the heap takes `O(n)`. Each iteration removes at least 1 stone (and pushes at most 1), so there are at most `n - 1` iterations, each doing `O(log n)` heap operations.
- **Auxiliary Space Complexity:** `O(n)` — To store up to `n` elements in `maxHeap`.
- **Total Space Complexity:** `O(n)`.

---

# H. Dry Run
`stones = [2, 7, 4, 1, 8, 1]`
1. `maxHeap` = `[8, 7, 4, 2, 1, 1]`
2. Pop `8` and `7` → `8 != 7` → push `1`. Heap: `[4, 2, 1, 1, 1]`
3. Pop `4` and `2` → `4 != 2` → push `2`. Heap: `[2, 1, 1, 1]`
4. Pop `2` and `1` → `2 != 1` → push `1`. Heap: `[1, 1, 1]`
5. Pop `1` and `1` → `1 == 1` → nothing pushed. Heap: `[1]`
6. Size is `1`, loop ends. Return `1`.

---

# I. Edge Cases
- **Single stone (`stones = [5]`):** Loop condition `size() > 1` is false; immediately returns `5`.
- **Two equal stones (`stones = [4, 4]`):** Both popped, nothing pushed, heap becomes empty, returns `0`.
- **All stones equal (`stones = [3, 3, 3, 3]`):** Pairs cancel out, returns `0`.

---

# J. Correctness Explanation
The algorithm directly simulates the problem specification. By the max-heap invariant, `maxHeap.top()` always yields the maximum remaining weight. Popping twice yields the two heaviest stones `y >= x`. Pushing `y - x` when `y != x` maintains the exact multiset of remaining stone weights until `<= 1` stone remains.

---

# K. Additional Learning Information
- **Key Takeaway:** `std::priority_queue<T>` in C++ is a max-heap by default and can be heapified in `O(n)` from a range `[begin, end)`.
- **Pattern:** Heap Simulation / Top K Elements (`P110`).
- **Common Mistakes:**
  - Forgetting the case where all stones are destroyed (`maxHeap.empty() ? 0 : maxHeap.top()`).
  - Re-sorting the vector in every iteration (`O(n^2 log n)`).
- **Interview Tips:** Mention both the `O(n log n)` heap approach and the `O(n + W)` bucket sort optimization when weights are bounded.
- **Related Concepts:** Last Stone Weight II (LC 1049, 0/1 Knapsack DP), Connect Ropes / Minimum Cost to Connect Sticks (LC 1167).
