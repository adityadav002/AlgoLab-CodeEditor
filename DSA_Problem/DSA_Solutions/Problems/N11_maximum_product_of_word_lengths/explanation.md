# Maximum Product of Word Lengths

## A. Problem Information
- **ID:** N11
- **Title:** Maximum Product of Word Lengths
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/maximum-product-of-word-lengths/
- **Topic(s):** N Bit Manipulation
- **Pattern:** P175 · Subsets Using Bitmasks
- **Difficulty:** Medium (Level: Medium)

## B. Original Information from Excel
- **Approach:** Loop mask 0..2^n-1; element i is in the subset if (mask>>i)&1; masks double as sets.
- **What You Learn (Hint/Learning):** Bitmask as a set
- **Complexity:** O(2^n * n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given a string array `words`, return the maximum value of `length(word[i]) * length(word[j])` where the two words do **not** share common letters. If no such two words exist, return `0`.

**Constraints:**
- $2 \le \text{words.length} \le 1000$
- $1 \le \text{words}[i]\text{.length} \le 1000$
- `words[i]` consists only of lowercase English letters (`'a'` to `'z'`).

## D. Intuition
Checking whether two words share a common character naively takes $O(L)$ time per pair (using a hash set or frequency array), leading to $O(N^2 \cdot L) \approx 10^9$ operations.

Since there are only 26 lowercase English letters, the set of distinct characters in a word fits into a single 32-bit integer bitmask! Bit `k` ($0 \le k < 26$) is `1` if and only if character `'a' + k` appears in the word. Two words share no common letters if and only if `(mask[i] & mask[j]) == 0`, which is a single $O(1)$ CPU instruction.

## E. Optimal Approach
1. Precompute `masks[i]` and `lengths[i]` for each word `words[i]`:
   - Initialize `mask = 0`.
   - For each character `c` in `words[i]`, set `mask |= (1 << (c - 'a'))`.
2. Iterate over all pairs `(i, j)` with `0 <= i < j < n`:
   - If `(masks[i] & masks[j]) == 0`, update `best = max(best, lengths[i] * lengths[j])`.
3. Return `best`.

*(Note: An optional optimization deduplicates identical bitmasks by keeping only the maximum length for each distinct mask using an `unordered_map<int, int>`, which helps if many words share the exact same character set, though $N \le 1000$ is already very fast with a flat array.)*

## F. C++ Solution
Each word's character set is compressed into a 26-bit integer bitmask, allowing $O(1)$ disjointness checks across all pairs.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/N11_maximum_product_of_word_lengths/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(N \cdot L + N^2)$, where $N = \text{words.length}$ and $L$ is the average word length. Building the bitmasks takes $O(N \cdot L)$ total, and comparing all $\binom{N}{2}$ pairs takes $O(N^2)$ with $O(1)$ per pair.
- **Auxiliary Space Complexity:** $O(N)$ for the `masks` and `lengths` arrays.
- **Total Space Complexity:** $O(N \cdot L)$ including the input `words`.

## H. Dry Run
`words = ["abcw", "baz", "foo", "bar", "xtfn", "abcdef"]`
- `"abcw"`: mask has bits `a,b,c,w`, length `4`
- `"baz"`: mask has bits `a,b,z`, length `3`
- `"foo"`: mask has bits `f,o`, length `3`
- `"bar"`: mask has bits `a,b,r`, length `3`
- `"xtfn"`: mask has bits `f,n,t,x`, length `4`
- `"abcdef"`: mask has bits `a,b,c,d,e,f`, length `6`

Checking pairs:
- `"abcw"` and `"xtfn"`: disjoint! Product = $4 \times 4 = 16$.
- `"abcw"` and `"foo"`: disjoint! Product = $4 \times 3 = 12$.
- `"baz"` and `"xtfn"`: disjoint! Product = $3 \times 4 = 12$.
- `"abcdef"` shares `'f'` with `"foo"` and `"xtfn"`, `'a','b'` with `"abcw"`, `"baz"`, `"bar"`.

Maximum product is `16`.

## I. Edge Cases
- All words share at least one common letter (e.g., `["a", "aa", "aaa"]`): `best` remains `0` and returns `0`.
- Duplicate characters within the same word (e.g., `"foo"`): `mask |= ...` is idempotent, so duplicates are handled naturally.
- Maximum length product: $1000 \times 1000 = 10^6$, which easily fits in a 32-bit signed `int`.

## J. Correctness Explanation
Bit `k` of `masks[i]` is `1` $\iff$ `'a' + k` appears in `words[i]`. Thus, bit `k` of `masks[i] & masks[j]` is `1` $\iff$ `'a' + k` appears in both `words[i]` and `words[j]`. Therefore, `(masks[i] & masks[j]) == 0` holds if and only if the two words are character-disjoint. Iterating over all $i < j$ guarantees finding the global maximum product.

## K. Additional Learning Information
- **Key Takeaway:** Small alphabets (like 26 lowercase letters) can be represented as bitmasks in a 32-bit integer, turning set intersection into $O(1)$ bitwise AND.
- **Pattern:** Bitmask as a set.
- **Common Mistakes:** Forgetting parentheses around `(masks[i] & masks[j]) == 0` (`==` has higher precedence than `&` in C++!).
- **Interview Tips:** Mention the hash-map deduplication optimization (`mask -> max_length`) if the interviewer asks what happens when $N$ is very large but the number of distinct character sets is small.
- **Related Concepts:** Bitwise set operations (union `|`, intersection `&`, difference `& ~`), Bloom filters.
