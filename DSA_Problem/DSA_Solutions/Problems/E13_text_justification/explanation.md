# E13 · Text Justification

## A. Problem Information
- **ID:** E13
- **Title:** Text Justification
- **Platform:** LeetCode (Problem 68)
- **URL:** https://leetcode.com/problems/text-justification/
- **Topic(s):** Strings, Simulation, Greedy
- **Pattern:** P59 · String Simulation
- **Difficulty:** Hard (Level: Advanced)

## B. Original Information from Excel
- **Approach:** Careful index bookkeeping (rows, widths, padding). Test with tiny inputs.
- **Hint / What You Learn:** Careful bookkeeping
- **Complexity:** `O(n)`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Given an array of strings `words` and an integer `maxWidth`, format the text so that each line has exactly `maxWidth` characters and is fully (left and right) justified:
- Greedily pack as many words per line as fit (with at least 1 space between adjacent words).
- Extra spaces on a line are distributed as evenly as possible; if the number of spaces does not divide evenly, leftmost slots receive 1 extra space.
- The **last line** and any **single-word line** must be **left-justified** (1 space between words, remaining spaces padded on the right).

- **Constraints:** $1 \le \text{words.length} \le 300$, $1 \le |\text{words}[i]| \le 20$, $|\text{words}[i]| \le \text{maxWidth} \le 100$.

## D. Intuition
This is a pure greedy line-packing + formatting simulation. For each line starting at word `i`, we greedily extend `j` as far as possible while `sum(lengths) + (j - i - 1) <= maxWidth`. Once the range `[i, j)` is fixed, formatting is determined solely by `numWords = j - i`, `totalSpaces = maxWidth - wordChars`, and whether `j == n` (last line).

## E. Optimal Approach
1. **Greedy Line Grouping:** Start at `i = 0`. Initialize `lineChars = words[i].size()` and `j = i + 1`. While `j < n` and `lineChars + 1 + words[j].size() <= maxWidth`, add `1 + words[j].size()` to `lineChars` and increment `j`.
2. **Compute Space Budget:**
   - `numWords = j - i`
   - `wordChars = lineChars - (numWords - 1)` (total non-space characters)
   - `totalSpaces = maxWidth - wordChars`
3. **Format Line:**
   - **Left-justified (`numWords == 1 || j == n`):** Append `words[i]`, then `' '` + `words[k]` for `k = i+1..j-1`, then append `maxWidth - line.size()` trailing spaces.
   - **Fully justified:** With `gaps = numWords - 1`, `baseSpace = totalSpaces / gaps`, and `extraSpace = totalSpaces % gaps`, append `words[k]` followed by `baseSpace + ((k - i) < extraSpace ? 1 : 0)` spaces for each gap.
4. Advance `i = j` and repeat until `i == n`.

## F. C++ Solution
Greedy two-pointer line grouping with exact integer division/modulo space distribution and `reserve(maxWidth)` per line.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/E13_text_justification/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(n)$, where $n = \sum_i |\text{words}[i]|$ is the total number of characters across all words (or $O(L \cdot \text{maxWidth})$ where $L$ is the number of output lines). Each word is processed once and each output character is written once.
- **Auxiliary Space Complexity:** $O(\text{maxWidth})$ for building each line.
- **Total Space Complexity:** $O(L \cdot \text{maxWidth})$ for the returned `vector<string>`.

## H. Dry Run
Input: `words = ["What","must","be","acknowledgment","shall","be"]`, `maxWidth = 16`
1. `i = 0`: `"What"` (4), `"must"` (+1+4=9), `"be"` (+1+2=12). Next `"acknowledgment"` (14) doesn't fit. `j = 3`, `numWords = 3`, `wordChars = 10`, `totalSpaces = 6`, `gaps = 2`, `baseSpace = 3`, `extraSpace = 0` -> `"What   must   be"`.
2. `i = 3`: `"acknowledgment"` (14). `"shall"` doesn't fit. `j = 4`, `numWords = 1` -> left-justified: `"acknowledgment  "`.
3. `i = 4`: `"shall"` (5), `"be"` (+1+2=8). `j = 6 == n` -> last line, left-justified: `"shall be        "`.

## I. Edge Cases
- Single word filling `maxWidth` exactly: `numWords == 1`, `maxWidth - line.size() == 0`, appends 0 spaces.
- Last line with multiple words: `j == n` triggers left-justification even though `numWords > 1`.
- Remainder spaces not divisible by `gaps`: `extraSpace = totalSpaces % gaps` gives 1 extra space to the first `extraSpace` gaps.

## J. Correctness Explanation
Greedy packing is mandated by the problem ("pack as many words as you can in each line"). For any packed range `[i, j)` with `numWords >= 2` and `j < n`, `baseSpace * gaps + extraSpace = totalSpaces`, so the total character count is `wordChars + totalSpaces = maxWidth`, and the leftmost `extraSpace` gaps have `baseSpace + 1` spaces while the rest have `baseSpace` spaces, satisfying the even-distribution rule.

## K. Additional Learning Information
- **Key Takeaway:** Separate *line-break selection* from *line formatting*—this eliminates almost all indexing bugs.
- **Pattern:** P59 · String Simulation.
- **Common Mistakes:**
  - Dividing by `gaps = 0` when `numWords == 1` (prevented by checking `numWords == 1 || j == n` first).
  - Fully justifying the last line instead of left-justifying it.
- **Interview Tips:** Walk through a 3-word line with `totalSpaces = 5` (`3` and `2` spaces) and a last line to show you handle both cases cleanly.
