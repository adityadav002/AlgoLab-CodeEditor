# E18 · Distinct Substrings (CSES 2105)

## A. Problem Information
- **ID:** E18
- **Title:** Distinct Substrings (CSES 2105)
- **Platform:** CSES
- **URL:** https://cses.fi/problemset/task/2105
- **Topic(s):** Strings, Suffix Array, LCP Array
- **Pattern:** P57 · Suffix Array
- **Difficulty:** n/a (Level: Advanced)

## B. Original Information from Excel
- **Approach:** Sort all suffixes (with LCP) to answer substring queries. Know the use cases.
- **Hint / What You Learn:** Suffix array use case
- **Complexity:** `O(n log n)`
- **Link Note:** CSES link written from memory - verify it opens
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given a string `s` of length $n$ ($1 \le n \le 10^5$) consisting of lowercase English letters `'a'`–`'z'`, count the number of distinct non-empty substrings of `s`.

- **Input:** A single line containing string `s`.
- **Output:** A single integer: the number of distinct substrings.
- **Key Observation:** Every substring of `s` is a prefix of at least one suffix of `s`. In sorted suffix order (`sa[0], sa[1], ..., sa[n-1]`), suffix `sa[i]` has length `n - sa[i]`, and `LCP(sa[i-1], sa[i])` of its prefixes already appeared as prefixes of `sa[i-1]`.

## D. Intuition
There are $\frac{n(n+1)}{2}$ total (non-empty) substrings in `s`. When we sort all $n$ suffixes lexicographically into a Suffix Array `sa`, any duplicate substring appears as a shared prefix of adjacent suffixes in `sa`. Summing `lcp[i] = LCP(sa[i], sa[i+1])` over all $i \in [0, n-2]$ counts the exact number of repeated prefixes, so:
$$\text{Distinct Substrings} = \frac{n(n+1)}{2} - \sum_{i=0}^{n-2} \text{lcp}[i].$$

## E. Optimal Approach
1. **Build Suffix Array in $O(n \log n)$:**
   - Append a unique sentinel `'\0'` (smaller than `'a'`) to `s` to form `t` of length $m = n + 1$.
   - Perform prefix-doubling with counting sort (`h = 0, 1, 2, ...` for lengths $2^h < m$), maintaining cyclic-shift order `p` and equivalence classes `c`. Stop early if `classes == m`.
   - Drop `p[0]` (which is the sentinel suffix at index `n`) to obtain `sa` of length `n`.
2. **Compute LCP Sum via Kasai's Algorithm in $O(n)$:**
   - Build `rank[sa[i]] = i`.
   - Iterate `i = 0 .. n - 1` in text order, maintaining `k = LCP(s[i..], s[sa[rank[i]+1]..])`. Because `LCP` decreases by at most 1 when advancing `i` to `i + 1`, `k` is amortized $O(1)$ per step.
   - Accumulate `lcpSum += k`.
3. **Output Result:** Print `1LL * n * (n + 1) / 2 - lcpSum`.

## F. C++ Solution
Standalone C++17 program using prefix-doubling Suffix Array ($O(n \log n)$) and Kasai's LCP algorithm ($O(n)$) with 64-bit `long long` arithmetic.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/E18_distinct_substrings_cses_2105/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n \log n)$ for building the Suffix Array + $O(n)$ for Kasai's LCP algorithm = $O(n \log n)$ total.
- **Auxiliary Space Complexity:** $O(n)$ for `p`, `c`, `pn`, `cn`, `cnt`, `sa`, and `rank`.
- **Total Space Complexity:** $O(n)$.

## H. Dry Run
Input: `s = "abab"` ($n = 4$)
- Sorted suffixes `sa`:
  - `sa[0] = 2` (`"ab"`)
  - `sa[1] = 0` (`"abab"`)
  - `sa[2] = 3` (`"b"`)
  - `sa[3] = 1` (`"bab"`)
- Adjacent LCPs:
  - `LCP("ab", "abab") = 2`
  - `LCP("abab", "b") = 0`
  - `LCP("b", "bab") = 1`
- `lcpSum = 2 + 0 + 1 = 3`.
- `totalSubstrings = 4 * 5 / 2 = 10`.
- Answer: `10 - 3 = 7` (`"a"`, `"b"`, `"ab"`, `"ba"`, `"aba"`, `"bab"`, `"abab"`).

## I. Edge Cases
- `n = 1` (e.g. `"a"`): `lcpSum = 0`, `totalSubstrings = 1`, outputs `1`.
- All identical characters (`"aaaa"`): `lcpSum = 1 + 2 + 3 = 6`, `totalSubstrings = 10`, outputs `4`.
- Large `n = 10^5`: `n * (n + 1) / 2 ≈ 5 × 10^9` overflows 32-bit `int`; `long long` handles it safely.

## J. Correctness Explanation
In lexicographically sorted order, if a substring $w$ appears at suffix $sa[i]$ and also at an earlier suffix $sa[j]$ ($j < i$), then $w$ must also be a prefix of every suffix between $sa[j]$ and $sa[i]$, in particular $sa[i-1]$. Therefore, a prefix of $sa[i]$ is *new* (not seen in any earlier suffix $sa[0..i-1]$) if and only if its length exceeds $\text{LCP}(sa[i-1], sa[i])$. Summing $(n - sa[i]) - \text{LCP}(sa[i-1], sa[i])$ over all $i$ equals $\frac{n(n+1)}{2} - \sum_{i=0}^{n-2} \text{lcp}[i]$.

## K. Additional Learning Information
- **Key Takeaway:** Suffix Array + Kasai's LCP array is the standard $O(n \log n)$ Swiss-army knife for distinct-substring counting and longest-repeated-substring queries.
- **Pattern:** P57 · Suffix Array.
- **Common Mistakes:**
  - Using 32-bit `int` for `n * (n + 1) / 2` or `lcpSum`.
  - Forgetting to append a sentinel character `'\0'` smaller than `'a'` when using cyclic-shift doubling.
- **Interview Tips:** Also mention Suffix Automaton (SAM) as an $O(n)$ alternative that computes $\sum (\text{len}[v] - \text{len}[\text{link}[v]])$.
