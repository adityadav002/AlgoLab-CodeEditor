# G08 · Online Stock Span

## A. Problem Information
- **ID:** G08
- **Title:** Online Stock Span
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/online-stock-span/
- **Topic(s):** Stack, Design, Monotonic Stack, Data Stream
- **Pattern:** P70 · Monotonic Stack
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** Keep a stack with monotone values; each element is pushed/popped once. Use a sentinel to flush leftovers.
- **What You Learn (Hint/Learning):** Streaming stack
- **Complexity:** O(n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Design an algorithm that collects daily price quotes for some stock and returns the **span** of that stock's price for the current day.
The **span** of the stock's price today is the maximum number of consecutive days (starting from today and going backward) for which the stock price was **less than or equal to** today's price.

- `StockSpanner()` initializes the object.
- `int next(int price)` returns the span of the stock's price given that today's price is `price`.

**Constraints:**
- `1 <= price <= 10^5`
- At most `10^4` calls will be made to `next`.

**Key Observations:**
- Prices arrive in a stream, so we cannot look ahead; we only query backward.
- If a previous day had price `<= today's price`, that day and its entire previously accumulated span are dominated by today and can never block any future day's span independently.

## D. Intuition
Suppose we store `{price, span}` pairs on a monotonic strictly decreasing stack. When a new `price` arrives, any top entry with `top.price <= price` belongs to today's consecutive `<=` streak. We can absorb its `span` into today's `span` and pop it, because any future day `>= price` will also be `>= top.price`, and any future day `< price` will stop at `price` before ever reaching `top.price`.

## E. Optimal Approach
1. Maintain a stack `st_` of `{price, span}` pairs with strictly decreasing `price` from bottom to top.
2. On `next(int price)`:
   - Initialize `span = 1` (for today).
   - While `st_` is non-empty and `st_.top().first <= price`:
     - `span += st_.top().second`
     - `st_.pop()`
   - Push `{price, span}` onto `st_`.
   - Return `span`.

**Alternatives & Trade-offs:**
- **Store `(index, price)` with a sentinel `{INT_MAX, -1}`:** Also `O(1)` amortized per call and `O(n)` space, returning `curIdx - st.top().idx`. Storing `{price, span}` directly avoids maintaining a day counter or sentinel.

## F. C++ Solution
Uses a streaming monotonic strictly decreasing stack of `{price, span}` pairs to aggregate dominated spans in `O(1)` amortized time per `next()` call.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/G08_online_stock_span/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** `O(1)` amortized per `next()` call; `O(n)` total across `n` calls because each `{price, span}` pair is pushed once and popped at most once.
- **Auxiliary Space:** `O(n)` in the worst case (strictly decreasing prices).
- **Total Space:** `O(n)`.

## H. Dry Run
Calls: `next(100)`, `next(80)`, `next(60)`, `next(70)`, `next(60)`, `next(75)`, `next(85)`

1. `next(100)`: `st` empty -> push `{100, 1}`, return `1`. `st = [(100,1)]`
2. `next(80)`: `100 > 80` -> push `{80, 1}`, return `1`. `st = [(100,1), (80,1)]`
3. `next(60)`: `80 > 60` -> push `{60, 1}`, return `1`. `st = [(100,1), (80,1), (60,1)]`
4. `next(70)`: `60 <= 70` -> `span = 1 + 1 = 2`, pop `(60,1)`. `80 > 70` -> stop. Push `{70, 2}`, return `2`. `st = [(100,1), (80,1), (70,2)]`
5. `next(60)`: `70 > 60` -> push `{60, 1}`, return `1`. `st = [(100,1), (80,1), (70,2), (60,1)]`
6. `next(75)`: pops `(60,1)` (`span=2`), pops `(70,2)` (`span=4`). `80 > 75` -> stop. Push `{75, 4}`, return `4`. `st = [(100,1), (80,1), (75,4)]`
7. `next(85)`: pops `(75,4)` (`span=5`), pops `(80,1)` (`span=6`). `100 > 85` -> stop. Push `{85, 6}`, return `6`. `st = [(100,1), (85,6)]`

## I. Edge Cases
- **Equal consecutive prices:** `next(50)`, `next(50)`, `next(50)` -> spans `1`, `2`, `3` because the condition is `<=`.
- **Strictly increasing prices:** Every call pops the single top element and returns `1, 2, 3, ...`, keeping stack size `1`.
- **Strictly decreasing prices:** No pops occur; every call returns `1` and stack grows to size `n`.

## J. Correctness Explanation
**Invariant:** At all times, `st_` contains `(p_1, s_1), (p_2, s_2), ..., (p_k, s_k)` with `p_1 > p_2 > ... > p_k`, and `s_i` is the exact number of consecutive days ending at `p_i`'s day whose prices were `<= p_i` (meaning all `s_i` days lie strictly after `p_{i-1}`'s day and up to `p_i`'s day).
- When `price` arrives and pops `(p_k, s_k)` because `p_k <= price`, all `s_k` days in that block had prices `<= p_k <= price`, so they all belong to `price`'s span.
- The loop stops at the most recent day with price `> price`, which is the exact boundary of `price`'s span.

## K. Additional Learning Information
- **Key Takeaway:** For streaming "previous greater element" problems, compressing popped elements into an accumulated `span` keeps the stack compact without storing the full history array.
- **Pattern:** Streaming Monotonic Stack (`P70 · Monotonic Stack`).
- **Common Mistakes:**
  - Using `<` instead of `<=` (fails when consecutive days have equal prices).
  - Storing the entire price history and scanning backward (`O(n^2)` worst case).
- **Interview Tips:** Clearly explain *why* popped elements never need to be revisited (they are strictly dominated by the current larger-or-equal element).
- **Related Concepts:** Daily Temperatures, Largest Rectangle in Histogram, Sum of Subarray Minimums.
