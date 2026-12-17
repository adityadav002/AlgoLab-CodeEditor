# Greatest Common Divisor of Strings

## A. Problem Information
- **ID:** O04
- **Title:** Greatest Common Divisor of Strings
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/greatest-common-divisor-of-strings/
- **Topic(s):** O Math and Number Theory
- **Pattern:** P180 · GCD / LCM
- **Difficulty:** Easy (Level: Foundation)

## B. Original Information from Excel
- **Approach:** Euclid: gcd(a,b)=gcd(b,a%b); lcm = a/gcd*b (divide first to avoid overflow).
- **What You Learn (Hint/Learning):** Euclid on lengths
- **Complexity:** O(log min)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
For two strings `s` and `t`, we say "`t` divides `s`" if and only if `s = t + t + ... + t` (`t` concatenated with itself one or more times). Given two strings `str1` and `str2`, return the **largest** string `x` such that `x` divides both `str1` and `str2`. If no such string exists, return `""`.

**Constraints:**
- $1 \le \text{str1.length}, \text{str2.length} \le 1000$
- `str1` and `str2` consist of uppercase English letters.

## D. Intuition
Suppose `str1` and `str2` share a common divisor string `x`. Then `str1` is `a` copies of `x` and `str2` is `b` copies of `x`. Consequently:
- `str1 + str2` is `a + b` copies of `x`.
- `str2 + str1` is `b + a` copies of `x`.
Therefore, `str1 + str2 == str2 + str1` is a **necessary** condition!

Remarkably, it is also **sufficient**: if `str1 + str2 == str2 + str1`, then both strings are repetitions of the same primitive period whose length divides $\gcd(|str1|, |str2|)$, so the prefix of length $\gcd(|str1|, |str2|)$ is the longest common divisor string.

## E. Optimal Approach
1. Check if `str1 + str2 != str2 + str1`. If they differ, return `""`.
2. Compute `g = std::gcd(str1.size(), str2.size())` (from `<numeric>` in C++17).
3. Return `str1.substr(0, g)`.

## F. C++ Solution
Checks concatenation commutativity (`str1 + str2 == str2 + str1`) and returns the prefix of length `std::gcd(str1.size(), str2.size())`.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/O04_greatest_common_divisor_of_strings/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(N + M)$, where $N = |str1|$ and $M = |str2|$. Concatenating and comparing `str1 + str2` and `str2 + str1` takes $O(N + M)$, and `std::gcd` takes $O(\log(\min(N, M)))$.
- **Auxiliary Space Complexity:** $O(N + M)$ to construct `str1 + str2` and `str2 + str1`. (This can be reduced to $O(1)$ by comparing characters virtually using index arithmetic.)
- **Total Space Complexity:** $O(N + M)$.

## H. Dry Run
`str1 = "ABABAB"`, `str2 = "ABAB"`
1. `str1 + str2 = "ABABABABAB"`, `str2 + str1 = "ABABABABAB"`. They are equal!
2. `g = gcd(6, 4) = 2`.
3. `str1.substr(0, 2) = "AB"`. Return `"AB"`.

`str1 = "LEET"`, `str2 = "CODE"`
1. `str1 + str2 = "LEETCODE"`, `str2 + str1 = "CODELEET"`. Not equal!
2. Return `""`.

## I. Edge Cases
- `str1 == str2`: `gcd(n, n) = n`, returns `str1`.
- One string is a prefix/divisor of the other (e.g., `"ABCABC"` and `"ABC"`): `gcd(6, 3) = 3`, returns `"ABC"`.
- Coprime lengths with same character (e.g., `"AAA"` and `"AA"`): `gcd(3, 2) = 1`, returns `"A"`.
- No common pattern (e.g., `"AB"` and `"BA"`): `str1 + str2 != str2 + str1`, returns `""`.

## J. Correctness Explanation
By Fine and Wilf's theorem (or basic periodicity), if two strings $S_1, S_2$ satisfy $S_1 + S_2 = S_2 + S_1$, then both $S_1$ and $S_2$ are powers of a single common string $P$. Let $|P|$ be the minimal such period; then $|S_1| = k_1 |P|$ and $|S_2| = k_2 |P|$ for positive integers $k_1, k_2$. Any common divisor string $X$ must have length dividing both $|S_1|$ and $|S_2|$, so $|X| \mid \gcd(|S_1|, |S_2|)$. Conversely, $|P| \mid \gcd(|S_1|, |S_2|)$, so the prefix of length $\gcd(|S_1|, |S_2|)$ is itself a power of $P$ and divides both $S_1$ and $S_2$, making it the unique longest common divisor.

## K. Additional Learning Information
- **Key Takeaway:** String divisibility reduces to `str1 + str2 == str2 + str1` combined with `gcd` on string lengths.
- **Pattern:** GCD / String Periodicity.
- **Common Mistakes:** Only checking `gcd(len1, len2)` without verifying `str1 + str2 == str2 + str1`.
- **Interview Tips:** Mention that `str1 + str2 == str2 + str1` can be checked in $O(1)$ extra space if desired, and `std::gcd` is built into `<numeric>` since C++17.
- **Related Concepts:** Repeated Substring Pattern (LC 459), KMP failure function, Fine and Wilf's theorem.
