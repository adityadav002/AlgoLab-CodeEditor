# X12 · LFU Cache

## A. Problem Information
- **ID:** X12 (Num ID: 334)
- **Title:** LFU Cache
- **Platform:** LeetCode ([Problem 460](https://leetcode.com/problems/lfu-cache/))
- **Topic(s):** Hash Table, Linked List, Design, Doubly-Linked List
- **Pattern:** P196 · LRU / LFU Cache
- **Difficulty:** Hard

## B. Original Information from Excel
- **Approach:** Hash map + doubly linked list (LRU); frequency buckets + minFreq (LFU). Update both structures together.
- **What You Learn:** Frequency buckets
- **Complexity:** O(1) per op
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Design and implement a Least Frequently Used (LFU) cache with `LFUCache(int capacity)`, `int get(int key)`, and `void put(int key, int value)`, each running in $O(1)$ average time complexity. When the cache reaches `capacity`, evict the least frequently used key; if there is a tie in frequency, evict the least recently used (LRU) key among those tied keys.

- **Constraints:**
  - $1 \le \text{capacity} \le 10^4$
  - $0 \le \text{key} \le 10^5$, $0 \le \text{value} \le 10^9$
  - At most $2 \times 10^5$ calls to `get` and `put`.
- **Key Observations:**
  - Each frequency `f` needs its own LRU-ordered doubly linked list so that ties are broken by recency in $O(1)$.
  - Tracking `minFreq` allows finding the eviction bucket in $O(1)$ without scanning all frequencies.

## D. Intuition
Maintain two hash maps:
1. `freqToList[f]`: a doubly linked list (`std::list<Node>`) of all nodes with frequency `f`, ordered from most recently used (front) to least recently used (back).
2. `keyToIter[key]`: maps `key` directly to its `std::list<Node>::iterator` for $O(1)$ lookup and removal.

When a key is accessed or updated (`touch`), we move its node from `freqToList[f]` to the front of `freqToList[f + 1]`. If `freqToList[f]` becomes empty and `f == minFreq_`, `minFreq_` must become `f + 1`. When inserting a brand-new key, its frequency is `1`, so `minFreq_` resets to `1`.

## E. Optimal Approach
1. **`get(key)`:**
   - If `key` not in `keyToIter_`, return `-1`.
   - Call `touch(it->second)` to promote the node from `freq` to `freq + 1` (and update `minFreq_` if needed).
   - Return `val`.
2. **`put(key, value)`:**
   - If `capacity_ <= 0`, return immediately.
   - If `key` already exists, update its `val`, call `touch`, and return.
   - If `keyToIter_.size() == capacity_`:
     - Evict `freqToList_[minFreq_].back()` (the LRU node among the minimum-frequency nodes), erase it from `keyToIter_`, and erase the bucket if empty.
   - Insert `{key, value, 1}` at the front of `freqToList_[1]`, set `minFreq_ = 1`, and store its iterator in `keyToIter_[key]`.
3. **Alternatives & Trade-offs:**
   - *Custom intrusive doubly linked list:* Avoids per-node heap allocations of `std::list` and can use `splice` instead of erase+push_front, offering lower constant factors at the cost of more boilerplate.

## F. C++ Solution
Implemented using `std::unordered_map` and `std::list` frequency buckets in [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/X12_lfu_cache/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(1)$ average per `get` and `put` operation — Hash map lookups/insertions and doubly-linked-list insertions/removals are all $O(1)$.
- **Auxiliary Space:** $O(\text{capacity})$ — At most `capacity` nodes exist across `keyToIter_` and `freqToList_` at any time.
- **Total Space:** $O(\text{capacity})$.

## H. Dry Run
`capacity = 2`:
- `put(1, 1)`: `freq[1] = [(1,1,1)]`, `minFreq = 1`.
- `put(2, 2)`: `freq[1] = [(2,2,1), (1,1,1)]`, `minFreq = 1`.
- `get(1)`: returns `1`. Node `1` moves to `freq[2] = [(1,1,2)]`. `freq[1] = [(2,2,1)]`, `minFreq` stays `1`.
- `put(3, 3)`: cache full. Evict `freq[1].back()` -> key `2`. `freq[1]` becomes empty (erased). Insert `(3,3,1)` into `freq[1]`, `minFreq = 1`.
- `get(2)`: returns `-1`.
- `get(3)`: returns `3`, moves to `freq[2] = [(3,3,2), (1,1,2)]`, `freq[1]` empty -> `minFreq` becomes `2`.

## I. Edge Cases
- `capacity == 0`: `put` returns early without inserting; `get` always returns `-1`.
- Updating an existing key's value via `put`: does NOT evict anything even if cache is full, and increments its frequency.
- Single-capacity cache (`capacity == 1`): every new key evicts the previous one; `minFreq_` resets to `1`.

## J. Correctness Explanation
`minFreq_` is always the exact minimum frequency among all keys currently in the cache:
- When a new key is inserted, its frequency is `1`, which is the smallest possible positive frequency, so `minFreq_ = 1` is exact.
- When an existing key with frequency `f` is touched, its frequency becomes `f + 1`. The only way the global minimum frequency can change is if `f == minFreq_` and `key` was the *last* element in `freqToList_[minFreq_]`, in which case the new minimum frequency is `minFreq_ + 1`.
- Within each frequency bucket, `push_front` on access and `pop_back` on eviction enforces strict LRU ordering.

## K. Additional Learning Information
- **Key Takeaway:** An LFU cache is a map of LRU caches indexed by frequency, paired with a `minFreq` pointer.
- **Pattern:** P196 · LRU / LFU Cache.
- **Common Mistakes:**
  - Forgetting to update `minFreq_` when `put` updates an *existing* key (instead of only on `get`).
  - Not updating `keyToIter_[key]` after moving a node to a new `std::list` (iterators into a different list become invalid if erased and re-inserted; using `std::list::splice` or reassigning `keyToIter_[key]` avoids this).
- **Interview Tips:** Walk through how `minFreq` only ever increases by `1` on `touch` or resets to `1` on new insertion—never needing a heap or scan.
- **Related Concepts:** LRU Cache (LC 146), All O`one Data Structure (LC 432).
