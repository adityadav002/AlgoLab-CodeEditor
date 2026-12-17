# Design HashMap

## A. Problem Information
- **ID:** X01
- **Title:** Design HashMap
- **Platform:** LeetCode
- **URL:** https://leetcode.com/problems/design-hashmap/
- **Topic(s):** Hash Table, Design, Linked List / Array
- **Pattern:** P197 · Design Data Structures
- **Difficulty:** Easy

## B. Original Information from Excel
- **Approach:** Choose structures that hit the required complexities (map+array, map+list, heap+map).
- **What You Learn (Hint/Learning):** Buckets + collisions
- **Complexity:** per problem
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

## C. Problem Understanding
Design a HashMap without using any built-in hash table libraries. Implement the `MyHashMap` class:
- `MyHashMap()` initializes the object with an empty map.
- `void put(int key, int value)` inserts a `(key, value)` pair into the HashMap, or updates `value` if `key` already exists.
- `int get(int key)` returns the value to which `key` is mapped, or `-1` if `key` is not in the map.
- `void remove(int key)` removes `key` and its corresponding value if it exists.

- **Constraints:** $0 \le \text{key}, \text{value} \le 10^6$, at most $10^4$ calls to `put`, `get`, and `remove`.
- **Key Observations:**
  - A direct-address array of size $10^6 + 1$ works in $O(1)$ worst-case time but wastes megabytes of memory when only $\le 10^4$ keys are ever inserted.
  - Separate chaining with a prime number of buckets (e.g., `10007`) keeps memory compact while achieving $O(1)$ expected time per operation.

## D. Intuition
Map each integer key to a bucket index `key % BUCKET_COUNT`, where `BUCKET_COUNT = 10007` (a prime larger than the max number of operations $10^4$, keeping the load factor $\alpha \le 1$). Each bucket stores a small dynamic array (`vector<pair<int, int>>`) of `(key, value)` pairs. Collisions are resolved by scanning the bucket; since the expected bucket size is $\le 1$, all operations run in $O(1)$ expected time.

## E. Optimal Approach
1. Choose a prime `BUCKET_COUNT = 10007` and initialize `vector<vector<pair<int, int>>> buckets(BUCKET_COUNT)`.
2. `hashKey(key) = key % BUCKET_COUNT`.
3. `put(key, value)`: Scan `buckets[idx]`. If `key` is found, overwrite `kv.second = value`; otherwise `emplace_back(key, value)`.
4. `get(key)`: Scan `buckets[idx]`. If `key` is found, return `kv.second`; otherwise return `-1`.
5. `remove(key)`: Scan `buckets[idx]`. If `key` is found at index `i`, swap it with `bucket.back()` and `pop_back()` for $O(1)$ deletion without shifting elements.

**Alternative / Trade-off:**
- Open addressing (linear probing) offers better cache locality, but requires tombstone markers for `remove` and resizing logic. Separate chaining with `vector` buckets is simpler, avoids tombstones, and uses swap-and-pop for $O(1)$ removal.

## F. C++ Solution
- Uses separate chaining with `10007` prime buckets of `vector<pair<int, int>>` and swap-with-last deletion.
- See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/X01_design_hashmap/solution.cpp).

## G. Complexity Analysis
- **Time Complexity:** $O(1)$ expected (amortized) for `put`, `get`, and `remove` when keys are well-distributed ($\alpha \le 1$); $O(n)$ worst-case if all $n$ keys collide into the same bucket.
- **Auxiliary Space Complexity:** $O(B + K)$ where $B = 10007$ is the number of buckets and $K \le 10^4$ is the number of distinct keys stored.
- **Total Space Complexity:** $O(B + K)$.

## H. Dry Run
Operations: `put(1, 1)`, `put(2, 2)`, `get(1)`, `get(3)`, `put(2, 1)`, `get(2)`, `remove(2)`, `get(2)`
- `put(1, 1)`: bucket `1` -> `[(1, 1)]`.
- `put(2, 2)`: bucket `2` -> `[(2, 2)]`.
- `get(1)`: bucket `1` has `(1, 1)` -> returns `1`.
- `get(3)`: bucket `3` is empty -> returns `-1`.
- `put(2, 1)`: bucket `2` finds `2`, updates value -> `[(2, 1)]`.
- `get(2)`: bucket `2` has `(2, 1)` -> returns `1`.
- `remove(2)`: bucket `2` swaps `(2, 1)` with back and pops -> `[]`.
- `get(2)`: bucket `2` is empty -> returns `-1`.

## I. Edge Cases
- **Key `0`:** `0 % 10007 == 0`, handled cleanly.
- **Value `0`:** Distinct from missing key `-1` because `get` returns `-1` only when not found.
- **Removing a non-existent key:** Loop finishes without modifying the bucket.
- **Updating an existing key:** Overwrites in-place without creating duplicate entries.

## J. Correctness Explanation
`hashKey` is deterministic, so a given `key` always maps to the exact same bucket. `put` ensures at most one pair per `key` exists in its bucket (updating in-place if present, appending otherwise). `remove` preserves all other elements in the bucket while removing the matching pair. Therefore, `get(key)` always reflects the most recent `put` or `remove` for `key`.

## K. Additional Learning Information
- **Key Takeaway:** Choosing a prime bucket count with load factor $\approx 1$ and swap-with-last removal gives a clean, fast separate-chaining HashMap.
- **Pattern:** Design Data Structures (Hash Table with Separate Chaining).
- **Common Mistakes:**
  - Using a non-prime or too-small bucket size, increasing collision chains.
  - Inserting duplicate keys on `put` instead of updating the existing entry.
  - Using `vector::erase` in the middle of a bucket when order doesn't matter (swap-and-pop is faster).
- **Interview Tips:** Discuss load factor $\alpha = K / B$, rehashing strategies if $K$ is unbounded, and separate chaining vs. open addressing.
- **Related Concepts:** Design HashSet (LC 705), Open Addressing, Rehashing, Universal Hashing.
