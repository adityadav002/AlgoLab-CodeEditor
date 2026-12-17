# A11 · Group Anagrams

## A. Problem Information
- **ID:** A11
- **Title:** Group Anagrams
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/group-anagrams/
- **Topic(s):** Arrays and Hashing, Strings
- **Pattern:** P02 · Frequency Counting (Secondary: P01 · Hash Map / Set)
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** `Count characters/values in a map or fixed array; compare counts or use a canonical key (sorted string / count tuple).`
- **Hint / What You Learn:** `Canonical hash keys`
- **Complexity (Excel):** `O(n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given an array of strings `strs`, group all anagrams together into sublists and return them in any order. Two strings are anagrams if and only if they contain the exact same characters with the exact same frequencies.

- **Input:** `vector<string>& strs` (`1 <= strs.length <= 10^4`, `0 <= strs[i].length <= 100`, lowercase English letters `'a'`–`'z'`).
- **Output:** `vector<vector<string>>` containing the grouped anagrams.
- **Key Observation:** Anagrams share an identical character-frequency signature of length 26, which can be serialized into a canonical hash key in $O(k)$ time per string of length $k$—avoiding the $O(k \log k)$ sorting cost.

## D. Intuition
If we map every string to a *canonical representation* that is identical for all anagrams and distinct for non-anagrams, grouping reduces to inserting each string into a hash map keyed by its canonical representation. Two standard canonical keys exist:
1. The sorted string (e.g., `"eat"`, `"tea"`, `"ate"` $\rightarrow$ `"aet"`).
2. A delimited frequency-count string (e.g., `"#1#0#0#0#1..."`).

Because the alphabet size is fixed ($\Sigma = 26$), building the frequency-count key takes linear time $O(k)$ per string rather than $O(k \log k)$.

## E. Optimal Approach
1. Initialize an `unordered_map<string, vector<string>> groups`.
2. For each string `s` in `strs`:
   - Count occurrences of `'a'` through `'z'` in a fixed `array<int, 26> freq{}`.
   - Serialize `freq` into a unique delimited key (e.g., `#c0#c1...#c25`) so counts like `1` and `11` cannot collide.
   - Move `s` into `groups[key]`.
3. Collect all value vectors from `groups` into the result vector and return it.

**Trade-off (Frequency Key vs. Sorted Key):**
- *Frequency key:* $O(n \cdot k)$ time, slightly higher constant factor for `to_string` / allocations when $k$ is tiny.
- *Sorted key:* $O(n \cdot k \log k)$ time, very cache-friendly and low constant factor for short strings ($k \le 100$). Both are accepted; frequency counting is asymptotically optimal for larger $k$.

## F. C++ Solution
Uses `array<int, 26>` frequency counting, a `#`-delimited canonical key, `groups.reserve(strs.size())`, and `std::move` to avoid unnecessary string copies.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/A11_group_anagrams/solution.cpp).

## G. Complexity Analysis
Let $n = \text{strs.size()}$ and $k$ be the maximum string length ($\Sigma = 26$).
- **Time Complexity:** $O(n \cdot (k + \Sigma)) = O(n \cdot k)$ average. Counting characters takes $O(k)$, building the 26-part key takes $O(\Sigma)$ (constant), and hash map insertion takes $O(\Sigma)$ expected time.
- **Auxiliary Space Complexity:** $O(n \cdot \Sigma)$ for storing the canonical keys in the hash map (excluding the output).
- **Total Space Complexity:** $O(n \cdot (k + \Sigma))$ including the output groups.

## H. Dry Run
Input: `strs = ["eat", "tea", "tan", "ate", "nat", "bat"]`
1. `"eat"` $\rightarrow$ `a:1, e:1, t:1` $\rightarrow$ `groups[key(a1e1t1)] = ["eat"]`
2. `"tea"` $\rightarrow$ `a:1, e:1, t:1` $\rightarrow$ `groups[key(a1e1t1)] = ["eat", "tea"]`
3. `"tan"` $\rightarrow$ `a:1, n:1, t:1` $\rightarrow$ `groups[key(a1n1t1)] = ["tan"]`
4. `"ate"` $\rightarrow$ `a:1, e:1, t:1` $\rightarrow$ `groups[key(a1e1t1)] = ["eat", "tea", "ate"]`
5. `"nat"` $\rightarrow$ `a:1, n:1, t:1` $\rightarrow$ `groups[key(a1n1t1)] = ["tan", "nat"]`
6. `"bat"` $\rightarrow$ `a:1, b:1, t:1` $\rightarrow$ `groups[key(a1b1t1)] = ["bat"]`

Output: `[["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]` (order may vary).

## I. Edge Cases
- **Empty string `""`:** All 26 counts are 0; multiple `""` group together cleanly.
- **Single string `["a"]`:** Returns `[["a"]]`.
- **All unique non-anagrams:** Returns $n$ singleton groups.
- **Multi-digit character counts (e.g., 10 `'a'`s vs 1 `'a'` + 0 `'b'`):** The `#` delimiter prevents `"10"` and `"1" + "0"` from colliding.

## J. Correctness Explanation
Two strings $s_1, s_2 \in \Sigma^*$ are anagrams iff they have identical character multisets, which holds iff their frequency vectors $f(s_1), f(s_2) \in \mathbb{N}^{26}$ are equal. Since the delimited serialization `#f[0]#f[1]...#f[25]` is an injective mapping from $\mathbb{N}^{26}$ to strings, two strings map to the same hash key iff they are anagrams.

## K. Additional Learning Information
- **Key Takeaway:** When grouping objects by equivalence, design a canonical key that is invariant under the equivalence relation.
- **Common Mistakes:**
  - Concatenating counts without delimiters (e.g., `[1, 11]` vs `[11, 1]` both become `"111"`).
  - Using character-sum or XOR as a hash (many non-anagrams collide, e.g., `"ac"` and `"bb"`).
- **Interview Tips:** Mention both the sorting approach ($O(nk \log k)$) and the frequency-key approach ($O(nk)$), and note why delimiters or fixed-width encoding are needed.
- **Related Concepts:** Valid Anagram (A04), Find All Anagrams in a String, Minimum Window Substring.
