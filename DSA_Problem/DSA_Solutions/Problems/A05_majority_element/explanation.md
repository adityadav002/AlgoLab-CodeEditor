# A05 · Majority Element

## A. Problem Information
- **ID**: A05
- **Title**: Majority Element
- **Platform**: LeetCode
- **URL**: https://leetcode.com/problems/majority-element/
- **Topic(s)**: A Arrays and Hashing
- **Primary Pattern**: P13 · Boyer-Moore Voting
- **Secondary Patterns**: P01 · Hash Map / Set
- **Level / Difficulty**: Foundation / Easy

## B. Original Information from Excel
- **Approach**: Keep candidate + count; pairs cancel. Verify with a second pass if a majority is not guaranteed.
- **What You Learn (Hint / Learning)**: Voting vs hash trade-off
- **Complexity**: O(n), O(1)
- **Link Note**: Not provided in Excel.
- **My Notes**: Not provided in Excel.

## C. Problem Understanding
- **What it asks**: Given an array `nums` of size `n`, return the majority element—the element that appears strictly more than `floor(n / 2)` times. You may assume the majority element always exists.
- **Input / Output**:
  - Input: `vector<int>& nums`.
  - Output: `int` (the majority element).
- **Constraints**:
  - `1 <= nums.length <= 5 * 10^4`
  - `-10^9 <= nums[i] <= 10^9`
- **Key Observations**:
  - If we pair off any two distinct elements and discard them, the majority element still remains the majority element of the remaining elements.

## D. Intuition
Imagine an election where every occurrence of the majority element casts a `+1` vote and any other element casts a `-1` vote against the current candidate. Whenever the net count hits `0`, the discarded prefix had at most half of its elements equal to the true majority, so the true majority must still be a majority in the suffix.

## E. Optimal Approach
1. Initialize `candidate = 0`, `count = 0`.
2. For each `x` in `nums`:
   - If `count == 0`, set `candidate = x`.
   - Increment `count` if `x == candidate`, otherwise decrement `count`.
3. Return `candidate` (no second verification pass needed because the problem guarantees a majority element exists).

- **Data Structures**: Two scalar `int` variables.
- **Alternatives & Trade-offs**:
  - *Hash Map (`O(n)` time, `O(n)` space)*: Count frequencies and return the element with count `> n / 2`. Simpler to generalize, but uses $O(n)$ extra memory.
  - *Sorting (`O(n log n)` time, `O(1)`/`O(log n)` space)*: Return `nums[n / 2]`. Mutates input and is slower.

## F. C++ Solution
Implements Boyer-Moore Majority Vote in a single linear pass with $O(1)$ space. See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/A05_majority_element/solution.cpp).

## G. Complexity Analysis
- **Time Complexity**: $O(n)$ — single pass over `nums`.
- **Auxiliary Space Complexity**: $O(1)$ — only `candidate` and `count`.
- **Total Space Complexity**: $O(n)$ — including the input array.

## H. Dry Run
Input: `nums = [2, 2, 1, 1, 1, 2, 2]`
- `x = 2`: `count == 0` → `candidate = 2`, `count = 1`
- `x = 2`: `count = 2`
- `x = 1`: `count = 1`
- `x = 1`: `count = 0`
- `x = 1`: `count == 0` → `candidate = 1`, `count = 1`
- `x = 2`: `count = 0`
- `x = 2`: `count == 0` → `candidate = 2`, `count = 1`
- Return `2`.

## I. Edge Cases
- **Single element** (`[42]`): `candidate = 42`, `count = 1`, returns `42`.
- **All elements equal** (`[5, 5, 5]`): `candidate = 5`, `count = 3`, returns `5`.
- **Negative values** (`[-1, -1, 2]`): Handled identically.

## J. Correctness Explanation
Let $M$ be the true majority element (appearing $> n/2$ times). Partition `nums` into segments where `count` starts at `0` and returns to `0`, plus the final suffix where `count > 0`.
In every closed segment of length $2k$, `candidate` appears $k$ times and non-`candidate` elements appear $k$ times. Thus $M$ appears at most $k$ times in that segment (at most half). Since $M$ appears strictly more than half the time overall, $M$ must appear strictly more than half the time in the final suffix as well—meaning $M$ cannot be cancelled out and must be the final `candidate`.

## K. Additional Learning Information
- **Key Takeaway**: Boyer-Moore Voting achieves $O(n)$ time and $O(1)$ space by cancelling pairs of distinct elements.
- **Pattern**: P13 · Boyer-Moore Voting.
- **Common Mistakes**: Forgetting a second verification pass when a majority element is *not* guaranteed by the problem statement.
- **Interview Tips**: Mention that if a majority is not guaranteed, you must add a second $O(n)$ pass to count occurrences of `candidate` and check `freq > n / 2`.
- **Related Concepts**: Majority Element II (`> n / 3` using 2 candidates and 2 counters).
