# E12 · Maximum XOR of Two Numbers in an Array

## A. Problem Information
- **ID:** E12
- **Title:** Maximum XOR of Two Numbers in an Array
- **Platform:** LeetCode (Problem 421)
- **URL:** https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/
- **Topic(s):** Bit Manipulation, Trie
- **Pattern:** P56 · Trie, P170 · AND / OR / XOR Basics
- **Difficulty:** Medium (Level: Medium)

## B. Original Information from Excel
- **Approach:** Nodes with children + end flag; insert/search/prefix in O(length); prune DFS with the trie.
- **Hint / What You Learn:** Binary trie
- **Complexity:** `O(L) per operation`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given an integer array `nums`, return the maximum value of `nums[i] ^ nums[j]` for any $0 \le i, j < n$.

- **Constraints:** $1 \le \text{nums.length} \le 2 \times 10^5$, $0 \le \text{nums}[i] \le 2^{31} - 1$.
- **Key Observation:** To maximize the XOR of two numbers, we greedily want their bits to differ (`0` vs `1`) starting from the most significant bit (MSB) down to the least significant bit (LSB), because $2^b > \sum_{k=0}^{b-1} 2^k$.

## D. Intuition
Represent each number as a fixed-length binary string from bit `maxBit` down to bit `0` and store previously seen numbers in a **Binary Trie** (each node has 2 children: `0` and `1`). For each new number `x`, we walk down the Trie from MSB to LSB: at bit `b`, we always try to take the opposite bit `want = ((x >> b) & 1) ^ 1`. If that branch exists, we gain $2^b$ in the XOR; otherwise we are forced to take the matching bit.

## E. Optimal Approach
1. **Determine Bit Width:** Find `maxVal = *max_element(nums)`. If `maxVal == 0`, return `0`. Otherwise find the highest set bit `maxBit` ($\le 30$).
2. **Binary Trie Setup:** Use an arena `vector<array<int, 2>> nodes` initialized with root `{-1, -1}`.
3. **Incremental Query & Insert:**
   - Insert `nums[0]` into the Trie.
   - Initialize `ans = 0`.
   - For $i = 1 \dots n - 1$:
     - Query `queryMaxXor(nums[i])` by greedily choosing `want = bit ^ 1` at each level from `maxBit` down to `0`.
     - Update `ans = max(ans, queryMaxXor(nums[i]))`.
     - Insert `nums[i]` into the Trie.
4. Return `ans`.

**Alternative:** Bit-by-bit prefix hashing with `unordered_set` from `maxBit` down to `0` also runs in $O(n \log M)$, using $O(n)$ space instead of $O(n \log M)$ Trie nodes, though hashing has higher constant factors than a flat binary Trie.

## F. C++ Solution
Uses a flat arena-allocated binary Trie (`vector<array<int, 2>>`) over bits `maxBit` down to `0`.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/E12_maximum_xor_of_two_numbers_in_an_array/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n \cdot B)$, where $B = \text{maxBit} + 1 \le 31$. Each number is queried and inserted in $O(B)$ time.
- **Auxiliary Space Complexity:** $O(n \cdot B)$ in the worst case for Trie nodes.
- **Total Space Complexity:** $O(n \cdot B)$.

## H. Dry Run
Input: `nums = [3, 10, 5, 25, 2, 8]`
- `maxVal = 25` (`11001` in binary), so `maxBit = 4`.
- Insert `3` (`00011`).
- Query `10` (`01010`): wants `10101`; matches `00011` at bit 3 (`1^0`), bit 0 (`0^1`) -> `10 ^ 3 = 9`. Insert `10`.
- Query `5` (`00101`): best match is `10` (`01010`) -> `5 ^ 10 = 15`. Insert `5`.
- Query `25` (`11001`): best match is `5` (`00101`) -> `25 ^ 5 = 28`. Insert `25`.
- Query `2` (`00010`): best match is `25` -> `2 ^ 25 = 27`. Insert `2`.
- Query `8` (`01000`): best match is `25` -> `8 ^ 25 = 17`. Insert `8`.
- Maximum XOR = `28`.

## I. Edge Cases
- `nums.size() == 1`: Loop `i = 1..n-1` doesn't run, returns `0` (`nums[0] ^ nums[0] = 0`).
- All zeros (`[0, 0]`): `maxVal == 0` early return gives `0`.
- Duplicate elements (`[4, 4]`): Query finds `4 ^ 4 = 0`, returns `0`.
- `nums[i] = 2^31 - 1`: Bit `30` is the highest bit; `1 << b` never overflows signed 32-bit `int` for `b <= 30`.

## J. Correctness Explanation
At bit $b$, suppose we have already matched a prefix of length $\text{maxBit} - b$ that maximizes the upper bits of `x ^ y`. Since $2^b > \sum_{k=0}^{b-1} 2^k$, any number $y$ in the Trie that differs from $x$ at bit $b$ strictly beats every number in the Trie that agrees with $x$ at bit $b$. Because the Trie contains all `nums[0..i-1]`, greedily taking `bit ^ 1` whenever it exists is guaranteed to find $\max_{0 \le j < i} (\text{nums}[i] \oplus \text{nums}[j])$.

## K. Additional Learning Information
- **Key Takeaway:** Binary Tries turn "maximum XOR with a set" into a greedy $O(\log M)$ bit-by-bit tree walk.
- **Pattern:** P56 · Trie + P170 · XOR Basics.
- **Common Mistakes:**
  - Shifting `1 << 31` on a signed `int` (undefined behavior); `maxBit <= 30` avoids this.
  - Querying an empty Trie before inserting any element.
- **Interview Tips:** Mention that if numbers can be negative or 64-bit, use `uint32_t`/`uint64_t` and `1ULL << b`.
