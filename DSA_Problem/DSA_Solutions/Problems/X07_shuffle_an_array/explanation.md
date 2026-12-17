# Shuffle an Array

## A. Problem Information
- **ID:** X07
- **Title:** Shuffle an Array
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/shuffle-an-array/
- **Topic(s):** Array, Math, Randomized
- **Pattern:** P204 · Randomised Algorithms
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** Random pivots, Fisher-Yates shuffle, random sampling.
- **What You Learn (Hint/Learning):** Fisher-Yates
- **Complexity:** O(n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given an integer array `nums`, design an algorithm to randomly shuffle the array so that all permutations of `nums` are equally likely to be returned:
- `Solution(vector<int>& nums)`: Initializes the object with `nums`.
- `vector<int> reset()`: Resets the array to its original configuration and returns it.
- `vector<int> shuffle()`: Returns a random shuffling of the array.

- **Constraints:** $1 \le \text{nums.length} \le 50$, $-10^6 \le \text{nums}[i] \le 10^6$, all elements are unique, at most $10^4$ calls to `reset` and `shuffle`.
- **Key Observations:**
  - Every permutation of $n$ elements must occur with uniform probability $\frac{1}{n!}$.
  - Naive swapping of each index `i` with a random index in `[0, n - 1]` produces $n^n$ equally likely execution paths; since $n!$ does not divide $n^n$ for $n \ge 3$, that naive method is **biased**.
  - The Fisher-Yates (Knuth) shuffle produces exactly $n!$ equally likely execution paths, one per permutation.

## D. Intuition
To generate a uniformly random permutation in-place, build it from the end (`i = n - 1` down to `1`): at step `i`, pick a random index `j` uniformly from `[0, i]` and swap `current[i]` with `current[j]`. There are `n` choices for the last position, `n - 1` for the next, and so on—yielding $n \cdot (n-1) \cdots 1 = n!$ equally likely outcomes.

## E. Optimal Approach
1. Store `original = nums`, `current = nums`, and a Mersenne Twister PRNG `mt19937 rng`.
2. **`reset()`:** Restore `current = original` and return `current`.
3. **`shuffle()`:**
   - Loop `i` from `n - 1` down to `1`:
     - Sample `j` uniformly from `[0, i]` using `uniform_int_distribution<int>(0, i)`.
     - Swap `current[i]` and `current[j]`.
   - Return `current`.

## F. C++ Solution
- Implements the unbiased Fisher-Yates shuffle using `std::mt19937` and `std::uniform_int_distribution`.
- See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/X07_shuffle_an_array/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n)$ for constructor, `reset()`, and `shuffle()`.
- **Auxiliary Space Complexity:** $O(n)$ to store `original` and `current`.
- **Total Space Complexity:** $O(n)$.

## H. Dry Run
Input: `nums = [1, 2, 3]`
- `shuffle()`:
  - `i = 2`: `dist(0, 2)` picks `j = 0` -> swap `current[2]` and `current[0]` -> `[3, 2, 1]`.
  - `i = 1`: `dist(0, 1)` picks `j = 1` -> swap `current[1]` and `current[1]` -> `[3, 2, 1]`.
  - Returns `[3, 2, 1]`.
- `reset()`: restores `current = [1, 2, 3]`, returns `[1, 2, 3]`.

## I. Edge Cases
- **Single element (`n = 1`):** Loop `i = 0; i > 0` does not execute; returns `[nums[0]]`.
- **Self-swap (`j == i`):** `std::swap(current[i], current[i])` is safe and necessary so that leaving an element in place is included in the $n!$ outcomes.

## J. Correctness Explanation
By induction on the suffix length `k = n - i`:
- Before iteration `i`, every choice of the last `k` elements has probability $\frac{1}{n(n-1)\cdots(n-k+1)}$.
- At step `i`, each of the remaining `i + 1` elements is chosen for position `i` with probability $\frac{1}{i + 1}$.
- Thus, every complete permutation of `n` elements has probability $\prod_{k=1}^{n} \frac{1}{k} = \frac{1}{n!}$.

## K. Additional Learning Information
- **Key Takeaway:** Always use `[0, i]` (or `[i, n - 1]`) for Fisher-Yates—never `[0, n - 1]`, which introduces bias.
- **Pattern:** Randomized Algorithms (Fisher-Yates Shuffle).
- **Common Mistakes:**
  - Sampling `j` from `[0, n - 1]` instead of `[0, i]`.
  - Using `rand() % (i + 1)`, which suffers from modulo bias.
- **Interview Tips:** Be ready to prove why `[0, n - 1]` is biased for $n = 3$ ($3^3 = 27$ outcomes cannot be evenly divided among $3! = 6$ permutations).
- **Related Concepts:** Reservoir Sampling, `std::shuffle`, Uniform Random Number Generation.
