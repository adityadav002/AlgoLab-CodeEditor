# A. Problem Information
- **Problem ID:** J06
- **Title:** Top K Frequent Words
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/top-k-frequent-words/
- **Topic(s):** J Heap Priority Queue, Hash Table, String, Sorting
- **Pattern:** P116 · Frequency-Based Heap
- **Difficulty:** Medium

---

# B. Original Information from Excel
- **Approach:** Count with a map, then heap on (count, tie-breaker).
- **What You Learn:** Tie-break ordering
- **Complexity:** O(n log k)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

# C. Problem Understanding
Given an array of strings `words` and an integer `k`, return the `k` most frequent strings.
Return the answer **sorted by frequency from highest to lowest**. Sort the words with the same frequency by their **lexicographical order** (alphabetically smallest first).

**Constraints:**
- `1 <= words.length <= 500`
- `1 <= words[i].length <= 10`
- `words[i]` consists of lowercase English letters.
- `k` is in the range `[1, The number of unique words[i]]`.

**Follow-up:** Can you solve it in `O(n log k)` time and `O(n)` extra space?

---

# D. Intuition
To achieve `O(n log k)` time (instead of `O(n log n)` full sorting), we count word frequencies in a hash map and then maintain a **size-`k` min-heap** of the best `k` words.
The key subtlety is the **tie-breaker**:
- We want **higher frequency** and **lexicographically smaller** words in the final answer.
- Therefore, the **worst** word (to be evicted at `minHeap.top()`) is the one with the **lowest frequency**, or on a tie, the **lexicographically largest** word.

In C++ `std::priority_queue`, `cmp(a, b) == true` means `a` has *lower* priority than `b` (`b` rises toward `top()`). So `a` is better than `b` (pushed deeper) when `a.freq > b.freq || (a.freq == b.freq && a.word < b.word)`.

---

# E. Optimal Approach
1. Count occurrences of each word in `unordered_map<string, int> freq`.
2. Define a min-heap comparator `cmp(a, b)` that returns `true` when `a` is strictly better than `b`:
   - `a.first > b.first` (higher frequency is better), or
   - `a.first == b.first && a.second < b.second` (smaller string is better).
3. Iterate over `(word, count)` in `freq`:
   - Push `(count, word)` into `minHeap`.
   - If `minHeap.size() > k`, pop `minHeap`.
4. Extract all `k` elements from `minHeap` into `result` from index `k - 1` down to `0` (since `minHeap.top()` pops from worst to best).
5. Return `result`.

---

# F. C++ Solution
Uses `unordered_map` and a custom-comparator size-`k` min-heap.
See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/J06_top_k_frequent_words/solution.cpp).

---

# G. Complexity Analysis
- **Time Complexity:** `O(n log k)` (more precisely `O(n * L + U * L * log k)` where `L <= 10` is max word length and `U <= n` is unique words) — Hash map counting is `O(n * L)`, and each of the `U` unique words takes `O(L log k)` in the heap.
- **Auxiliary Space Complexity:** `O(n)` (or `O(U * L)` for the map and `O(k * L)` for the heap).
- **Total Space Complexity:** `O(n)`.

---

# H. Dry Run
`words = ["i", "love", "leetcode", "i", "love", "coding"]`, `k = 2`
1. `freq`: `{"i": 2, "love": 2, "leetcode": 1, "coding": 1}`
2. Process entries in `minHeap` (size `<= 2`):
   - Push `(2, "i")` → `[(2, "i")]`
   - Push `(2, "love")` → top is `(2, "love")` (worse than `"i"`)
   - Push `(1, "leetcode")` → top is `(1, "leetcode")`, size > 2 → pop `(1, "leetcode")`
   - Push `(1, "coding")` → top is `(1, "coding")`, size > 2 → pop `(1, "coding")`
3. Remaining in heap: `(2, "love")` at top, `(2, "i")` below.
4. Pop into `result[1] = "love"`, `result[0] = "i"`.
Return `["i", "love"]`.

---

# I. Edge Cases
- **All words have the same frequency:** Tie-breaker orders them lexicographically (`"a" < "b" < "c"`).
- **`k = 1`:** Heap keeps only the single best word.
- **`k` equals number of unique words:** All unique words are returned in `(freq desc, word asc)` order.

---

# J. Correctness Explanation
By the heap comparator, `a` is evicted before `b` iff `a` has smaller frequency or equal frequency with a lexicographically larger string. Thus after all `U` unique words are processed, `minHeap` holds the exact `k` highest-ranked words. Popping from `minHeap` yields them in reverse rank order, so filling `result` from `k - 1` down to `0` produces the exact required descending frequency, ascending lexicographical order.

---

# K. Additional Learning Information
- **Key Takeaway:** When using a size-`k` min-heap with tie-breaking, **both** the primary criterion and the tie-breaker must be inverted relative to the final output order.
- **Pattern:** Frequency-Based Heap (`P116`).
- **Common Mistakes:**
  - Inverting frequency (`a.freq > b.freq`) but forgetting to also invert the tie-breaker (`a.word < b.word`), which evicts `"i"` instead of `"love"`.
  - Pushing into `result` in pop order without reversing.
- **Interview Tips:** Explicitly state why `cmp` uses `>` for frequency and `<` for word, and mention that `O(n)` Trie + Bucket Sort is also possible if `L` is small.
- **Related Concepts:** Top K Frequent Elements (LC 347), Sort Characters By Frequency (LC 451).
