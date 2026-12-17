# D14 · Time Based Key-Value Store

## A. Problem Information
- **ID:** D14
- **Title:** Time Based Key-Value Store
- **Platform:** LeetCode (Problem 981)
- **URL:** https://leetcode.com/problems/time-based-key-value-store/
- **Topic(s):** Hash Table, Binary Search, Design
- **Pattern:** P41 · Lower / Upper Bound (Secondary: P197 · Design Data Structures)
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** First index with a[i] >= x (lower) or > x (upper) using the predicate template.
- **What You Learn (Hint / Learning):** Search timestamps
- **Complexity:** O(log n)
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
- **Task:** Design a time-based key-value data structure `TimeMap` supporting:
  - `set(key, value, timestamp)`: Stores `key` with `value` at the given `timestamp`.
  - `get(key, timestamp)`: Returns a `value` such that `set` was called previously with `timestamp_prev <= timestamp`, with the largest `timestamp_prev`. If there are no such values, return `""`.
- **Constraints:**
  - $1 \le \text{key.length}, \text{value.length} \le 100$
  - $1 \le \text{timestamp} \le 10^7$
  - All `timestamp`s of `set` are **strictly increasing**.
  - At most $2 \cdot 10^5$ calls to `set` and `get`.
- **Key Observations:**
  - Because `set` timestamps are strictly increasing, appending `(timestamp, value)` to a per-key `vector` keeps the timestamps sorted automatically without needing a balanced BST (`std::map`).

## D. Intuition
Map each `key` to a `vector<pair<int, string>>`.
- `set` simply appends `(timestamp, value)` to the end of `store[key]` in $O(1)$ amortized time.
- `get` needs the largest `timestamp_prev <= timestamp`. That is immediately to the left of the **upper bound** (the first index where `entries[i].first > timestamp`). If the upper bound is `0`, no timestamp $\le \text{timestamp}$ exists, so return `""`; otherwise return `entries[lo - 1].second`.

## E. Optimal Approach
1. Maintain `unordered_map<string, vector<pair<int, string>>> store`.
2. `set(key, value, timestamp)`: `store[key].emplace_back(timestamp, std::move(value))`.
3. `get(key, timestamp)`:
   - Look up `key` in `store`. If missing, return `""`.
   - Binary search `[0, entries.size())` for the first index `lo` where `entries[lo].first > timestamp`.
   - If `lo == 0`, return `""`; else return `entries[lo - 1].second`.

**Alternatives / Trade-offs:**
- Using `unordered_map<string, map<int, string>>` handles out-of-order `set` timestamps, but has higher memory overhead and $O(\log n)$ `set` time. Since `set` timestamps are guaranteed strictly increasing, `vector` + binary search is faster and more cache-friendly.

## F. C++ Solution
The solution implements `TimeMap` using `<unordered_map>`, `<vector>`, `<string>`, and `<utility>`.
See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/D14_time_based_key_value_store/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:**
  - `set`: $O(1)$ amortized (plus $O(|key|)$ hashing).
  - `get`: $O(\log n)$ where $n$ is the number of `set` calls for that `key`.
- **Auxiliary Space Complexity:** $O(1)$ per `get` call.
- **Total Space Complexity:** $O(N \cdot L)$ where $N$ is the total number of `set` calls and $L$ is average string length.

## H. Dry Run
1. `set("foo", "bar", 1)` $\implies$ `store["foo"] = [(1, "bar")]`.
2. `get("foo", 1)` $\implies$ upper bound of `1` is `1` $\implies$ returns `entries[0].second = "bar"`.
3. `get("foo", 3)` $\implies$ upper bound of `3` is `1` $\implies$ returns `"bar"`.
4. `set("foo", "bar2", 4)` $\implies$ `store["foo"] = [(1, "bar"), (4, "bar2")]`.
5. `get("foo", 4)` $\implies$ upper bound of `4` is `2` $\implies$ returns `entries[1].second = "bar2"`.
6. `get("foo", 0)` $\implies$ upper bound of `0` is `0` $\implies$ returns `""`.

## I. Edge Cases
- **`key` never inserted:** `store.find(key) == store.end()` returns `""`.
- **`timestamp` smaller than all stored timestamps for `key`:** `lo == 0` returns `""`.
- **`timestamp` larger than all stored timestamps for `key`:** `lo == entries.size()` returns `entries.back().second`.

## J. Correctness Explanation
Since `set` timestamps are strictly increasing, `entries[i].first` is strictly increasing for each `key`. The binary search maintains the invariant that all indices `< lo` have `timestamp <= target` and all indices `>= hi` have `timestamp > target`. Upon termination (`lo == hi`), `lo` is the exact count of entries with `timestamp <= target`, so `lo - 1` (if `lo > 0`) is the largest timestamp $\le \text{target}$.

## K. Additional Learning Information
- **Key Takeaway:** Exploiting the strictly increasing timestamp guarantee lets you replace a `std::map` with a `std::vector` + upper-bound binary search.
- **Pattern:** `P41 · Lower / Upper Bound` + `P197 · Design Data Structures`.
- **Common Mistakes:** Searching for `>= timestamp` (lower bound) instead of `> timestamp` (upper bound) and returning `lo` instead of `lo - 1`.
- **Interview Tips:** Mention what you would change if `set` timestamps could arrive out of order (use `std::map<int, string>` per key).
- **Related Concepts:** Snapshot Array, Upper Bound, Hash Map + Sorted Array.
