# LRU Cache

## A. Problem Information
- **ID:** X04
- **Title:** LRU Cache
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/lru-cache/
- **Topic(s):** Hash Table, Linked List, Design
- **Pattern:** P196 · LRU / LFU Cache
- **Difficulty:** Medium

## B. Original Information from Excel
- **Approach:** Hash map + doubly linked list (LRU); frequency buckets + minFreq (LFU). Update both structures together.
- **What You Learn (Hint/Learning):** Map + doubly linked list
- **Complexity:** O(1) per op
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Design a data structure that follows the Least Recently Used (LRU) cache eviction policy:
- `LRUCache(int capacity)`: Initialize the cache with positive `capacity`.
- `int get(int key)`: Return the value of `key` if it exists in the cache, otherwise `-1`. Marks `key` as recently used.
- `void put(int key, int value)`: Update `value` if `key` exists, or insert `(key, value)` if it does not. If inserting exceeds `capacity`, evict the least recently used key first.

Both `get` and `put` must run in $O(1)$ average time complexity.

- **Constraints:** $1 \le \text{capacity} \le 3000$, $0 \le \text{key} \le 10^4$, $0 \le \text{value} \le 10^5$, at most $2 \times 10^5$ calls.
- **Key Observations:**
  - $O(1)$ lookup by key requires a hash map (`unordered_map`).
  - $O(1)$ promotion to most-recent and $O(1)$ eviction of least-recent requires a doubly linked list (`std::list`) where iterators remain valid across splices.

## D. Intuition
Pair an `unordered_map<int, list<pair<int, int>>::iterator>` with a `std::list<pair<int, int>>`. The list maintains usage order (front = most recently used, back = least recently used). `std::list::splice` moves any node to the front in $O(1)$ pointer operations without invalidating its iterator, and `pop_back()` evicts the LRU node in $O(1)$.

## E. Optimal Approach
1. Store `cap = capacity`, `list<pair<int, int>> order`, and `unordered_map<int, list<pair<int, int>>::iterator> pos`.
2. **`get(key)`:**
   - Look up `key` in `pos`. If absent, return `-1`.
   - Call `order.splice(order.begin(), order, it->second)` to move the node to the front in $O(1)$.
   - Return `it->second->second`.
3. **`put(key, value)`:**
   - If `key` exists in `pos`, update `it->second->second = value`, splice to front, and return.
   - Otherwise, if `order.size() == cap`, read `lruKey = order.back().first`, erase `lruKey` from `pos`, and `order.pop_back()`.
   - Insert `(key, value)` at the front of `order` and store `order.begin()` in `pos[key]`.

**Alternative / Trade-off:**
- Writing a custom intrusive doubly linked list with dummy head/tail nodes avoids `std::list` node allocation overhead and gives slightly better constant factors, while `std::list::splice` is concise, bug-free, and standard C++.

## F. C++ Solution
- Combines `std::list<pair<int, int>>` and `std::unordered_map` using `splice` for $O(1)$ recency updates.
- See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/X04_lru_cache/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(1)$ average for both `get` and `put`.
- **Auxiliary Space Complexity:** $O(\text{capacity})$ for the doubly linked list and hash map.
- **Total Space Complexity:** $O(\text{capacity})$.

## H. Dry Run
Capacity = 2:
1. `put(1, 1)`: `order = [(1,1)]`, `pos = {1: it1}`.
2. `put(2, 2)`: `order = [(2,2), (1,1)]`, `pos = {1: it1, 2: it2}`.
3. `get(1)`: splices `(1,1)` to front -> `order = [(1,1), (2,2)]`, returns `1`.
4. `put(3, 3)`: cache full -> evicts back `(2,2)`, erases `2` from `pos`, inserts `(3,3)` at front -> `order = [(3,3), (1,1)]`.
5. `get(2)`: not in `pos` -> returns `-1`.

## I. Edge Cases
- **`capacity == 1`:** Every new `put` evicts the single existing element before inserting.
- **Updating an existing key when cache is full:** Must update in-place and splice to front *without* evicting anything.
- **`get` on a missing key:** Must return `-1` without modifying `order`.

## J. Correctness Explanation
Both `order` and `pos` are kept synchronized on every mutation:
- Every key in `pos` maps to its exact node in `order`, and `order` stores `(key, value)` in strict recency order from front (most recent) to back (least recent).
- `order.size() <= cap` holds at all times because eviction happens whenever inserting a new key at size `cap`.
- `std::list::splice` only relinks pointers and never invalidates iterators, so existing entries in `pos` remain valid.

## K. Additional Learning Information
- **Key Takeaway:** Hash map + doubly linked list is the canonical $O(1)$ LRU cache architecture.
- **Pattern:** LRU Cache (Hash Map + Doubly Linked List).
- **Common Mistakes:**
  - Forgetting to erase the evicted key from `pos` when `order.pop_back()` is called.
  - Evicting on `put(key, value)` even when `key` is already in the cache.
  - Forgetting that `get(key)` also updates recency.
- **Interview Tips:** Be ready to explain how `std::list::splice` works under the hood (4 pointer reassignments) and how this extends to **LFU Cache** (adding frequency buckets + `minFreq`).
- **Related Concepts:** LFU Cache (LC 460), LinkedHashMap (Java), `std::list::splice`.
