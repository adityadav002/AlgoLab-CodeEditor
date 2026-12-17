# M39 · Hamiltonian Flights (CSES 1690)

## A. Problem Information
- **Problem ID:** M39 (Num ID: 291)
- **Title:** Hamiltonian Flights (CSES 1690)
- **Platform:** CSES
- **URL:** https://cses.fi/problemset/task/1690
- **Topic(s):** Dynamic Programming, Bitmask DP, Graphs
- **Pattern:** P164 · Bitmask DP
- **Difficulty:** Advanced (`n/a` on CSES)

---

## B. Original Information from Excel
- **Approach:** `dp[mask] over subsets when n <= ~20; iterate masks and transitions with bit operations.`
- **Hint / What You Learn:** `Classic bitmask DP`
- **Complexity:** `O(2^n * n)`
- **Link Note:** `CSES link written from memory - verify it opens`
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
- **Task:** Given a directed graph of $n$ cities ($1$ to $n$) and $m$ one-way flights, count the number of routes from city $1$ to city $n$ that visit **each city exactly once**. Return the count modulo $10^9 + 7$.
- **Input:**
  - First line: two integers $n$ and $m$ ($2 \le n \le 20$, $1 \le m \le n^2$).
  - Next $m$ lines: two integers $a, b$ ($1 \le a, b \le n$), denoting a one-way flight from city $a$ to city $b$. Note that self-loops and parallel (duplicate) flights may exist in the input.
- **Output:**
  - A single integer: the number of valid Hamiltonian paths from city $1$ to city $n$, modulo $10^9 + 7$.
- **Key Observations:**
  1. $n \le 20$ is the classic constraint signaling $O(2^n \cdot \text{poly}(n))$ Bitmask DP.
  2. Duplicate flights between the same pair $(a, b)$ are distinct flight connections, so each parallel edge multiplies the number of ways to transition from $a$ to $b$. Self-loops ($a = b$) can never be used because every city is visited at most once.
  3. Any valid path must start at city $1$ (0-indexed `0`) and end at city $n$ (0-indexed `n - 1`), so city `0` must always be in the visited set, and city `n - 1` must not be visited until it is the very last city added.

---

## D. Intuition
To count paths that visit a set of cities without repeating any city, we do not need to remember the *order* in which earlier cities were visited—only **which subset of cities** has been visited so far and **which city** we are currently at. Because $n \le 20$, a 20-bit integer `mask` can represent any subset of cities.

---

## E. Optimal Approach
1. **0-Index and Compress Parallel Edges:**
   - Convert cities $1 \dots n$ to $0 \dots n-1$.
   - Count the number of flights `edge_count[u][v]` for each pair $(u, v)$. Build an adjacency list `adj[u]` storing `(v, cnt)` for $u \neq v$ and `cnt > 0`. This ensures each distinct neighbor $v$ is processed at most once per `(mask, u)` state even if $m$ has many parallel edges.
2. **DP State Definition:**
   - Let `dp[mask][u]` be the number of valid routes starting at city `0`, visiting exactly the set of cities in `mask`, and ending at city `u`.
   - Base case: `dp[1 << 0][0] = 1` (at city `0`, only city `0` visited).
3. **Transitions & Pruning:**
   - Iterate `mask` from `1` to `(1 << n) - 2`.
   - Skip `mask` if bit `0` is not set (we must start at city `0`) or if bit `n - 1` is already set (we cannot visit the destination before visiting all other cities).
   - For each city `u` in `0 .. n - 2` where `dp[mask][u] > 0`, and each `(v, cnt)` in `adj[u]`:
     - If bit `v` is not set in `mask`, let `next_mask = mask | (1 << v)` and add `dp[mask][u] * cnt` (modulo $10^9 + 7$) to `dp[next_mask][v]`.
4. **Answer:**
   - Print `dp[(1 << n) - 1][n - 1]`.

---

## F. C++ Solution
The solution uses a flattened `std::vector<int>` of size `2^n * n` for cache-friendly memory access, compresses parallel edges into `(neighbor, multiplicity)` pairs, and prunes invalid masks where city `0` is absent or city `n - 1` is visited prematurely.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/M39_hamiltonian_flights_cses_1690/solution.cpp).

---

## G. Complexity Analysis
- **Time Complexity:** $O(2^n \cdot n^2)$ in the worst case (when the graph is complete), and with pruning of bit `0` and bit `n - 1` only $2^{n-2}$ masks are iterated, making at most $2^{n-2} \cdot m'$ transitions where $m' \le n(n-1)$ is the number of distinct directed edges. For $n = 20$, $2^{18} \approx 2.6 \times 10^5$, well within the 1-second CSES time limit. (If we instead pull transitions or use sparse adjacency, it is $O(2^{n-2} \cdot (n + m'))$.)
- **Auxiliary Space Complexity:** $O(2^n \cdot n)$ for the `dp` table (`2^20 * 20 * 4` bytes $\approx 80\text{ MB}$), plus $O(n^2)$ for `edge_count` and `adj`.
- **Total Space Complexity:** $O(2^n \cdot n)$.

---

## H. Dry Run
Suppose $n = 3, m = 3$ with edges $1 \to 2$, $2 \to 3$, $1 \to 3$ (0-indexed: $0 \to 1$, $1 \to 2$, $0 \to 2$).
- `full_mask = 7` (`111_2`).
- Base: `dp[001_2][0] = 1`.
- `mask = 1` (`001_2`):
  - `u = 0`, `ways = 1`:
    - Neighbor `v = 1`: `dp[011_2][1] += 1` -> `1`.
    - Neighbor `v = 2`: `dp[101_2][2] += 1` -> `1`.
- `mask = 2` (`010_2`): bit `0` not set -> skipped.
- `mask = 3` (`011_2`):
  - `u = 1`, `ways = 1`:
    - Neighbor `v = 2`: `dp[111_2][2] += 1` -> `1`.
- `mask = 4, 5, 6`: bit `2` (`n - 1`) is set while `mask != 7` -> skipped.
- Answer: `dp[111_2][2] = 1` (route $1 \to 2 \to 3$).

---

## I. Edge Cases
- **$n = 2$:** Direct flights from `1` to `2`. `full_mask = 3`, `dp[1][0] = 1` transitions directly to `dp[3][1]`.
- **Parallel flights:** Multiple flights `a -> b` are summed in `edge_count[a-1][b-1]`, so each distinct flight is counted.
- **Self-loops (`a == b`):** Ignored because a city cannot be visited twice.
- **No valid Hamiltonian path:** `dp[full_mask][n - 1]` remains `0`.
- **Large counts:** Modulo $10^9 + 7$ with `1LL * ways * cnt` prevents 32-bit signed integer overflow.

---

## J. Correctness Explanation
Every valid Hamiltonian path from `0` to `n - 1` visits each vertex in `{0, 1, ..., n - 1}` exactly once, meaning the sequence of visited subsets strictly grows by one new bit at each step: `mask` $\to$ `mask | (1 << v)` where `v` is not in `mask`. By induction on `popcount(mask)` (and noting `mask | (1 << v) > mask`, so processing `mask` in increasing order guarantees all dependencies of a mask are finalized before it is read), `dp[mask][u]` counts the exact number of simple paths from `0` to `u` covering `mask`.

---

## K. Additional Learning Information
- **Key Takeaway:** Bitmask DP turns exponential permutation search ($O(n!)$) into subset-and-endpoint DP ($O(2^n \cdot n^2)$) whenever $n \le 20$.
- **Pattern:** `P164 · Bitmask DP` (Held-Karp / Hamiltonian Path DP).
- **Common Mistakes:**
  - Forgetting parallel edges (using a boolean adjacency matrix instead of counting edges).
  - Allowing transitions out of city `n - 1` or visiting `n - 1` before `full_mask`.
  - Integer overflow when multiplying `ways * cnt` before taking `% MOD`.
- **Interview Tips:** Mention the $2^{n-2}$ pruning (fixing start `0` and end `n - 1`) and flattened 1D array layout for cache performance.
- **Related Concepts:** Traveling Salesperson Problem (TSP), Held-Karp algorithm, Sos DP (Sum over Subsets).
