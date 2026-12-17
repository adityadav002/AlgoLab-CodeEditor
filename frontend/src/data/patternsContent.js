export const PATTERNS_GUIDE = [
  {
    id: 'hashing-frequency',
    title: 'Hash Map & Frequency Counting',
    matchKeywords: ['Hash Map', 'Frequency Counting', 'Prefix Sum + Hash Map'],
    whatItIs:
      'Use a hash table (unordered_map / unordered_set) or fixed-size array to trade O(n) space for O(1) average lookup, membership checks, and frequency counting.',
    howToRecognize: [
      'Need to find pairs/complements quickly (e.g., nums[i] + nums[j] == target)',
      'Need to check duplicates, anagrams, or element counts in O(n)',
      'Subarray sum equals k or divisibility queries where prefix[r] - prefix[l] = k',
    ],
    whenToUse:
      'Whenever a naive O(n^2) nested loop repeatedly searches for a matching value or counts occurrences.',
    approachSteps: [
      'Decide what key represents the state (value, frequency tuple, or prefix sum).',
      'Query the map for the needed complement BEFORE inserting the current element (avoids self-pairing).',
      'For prefix sum + map, seed map[0] = 1 (for counts) or map[0] = -1 (for longest length).',
    ],
    example:
      'Two Sum (A04): As you scan nums[i], check if (target - nums[i]) is already in seen[value -> index] before inserting seen[nums[i]] = i.',
    commonMistakes: [
      'Inserting into the map before checking the complement.',
      'Forgetting to seed prefix count/index for empty prefix (index -1 / sum 0).',
      'Using unordered_map with pair/vector keys without a custom hash.',
    ],
    complexity: 'Time: O(n) average | Space: O(n) or O(1) for fixed alphabet (26)',
  },
  {
    id: 'prefix-sum-diff',
    title: 'Prefix Sum & Difference Array',
    matchKeywords: ['Prefix Sum', 'Difference Array', '2D Prefix Sum'],
    whatItIs:
      'Precompute cumulative sums so any static range sum [l, r] is answered in O(1), or use a difference array to apply range updates [l, r] += val in O(1).',
    howToRecognize: [
      'Multiple immutable range-sum queries on a 1D array or 2D matrix',
      'Many range-add operations followed by a final array reconstruction',
      'Equilibrium/pivot index problems comparing left sum vs right sum',
    ],
    whenToUse:
      'Static range sum queries (no point updates) or offline range additions.',
    approachSteps: [
      'Pad the prefix array with a leading 0: P[0] = 0, P[i + 1] = P[i] + a[i].',
      'Answer sum(l..r) as P[r + 1] - P[l] without boundary if-checks.',
      'For range add [l, r] += v: diff[l] += v, diff[r + 1] -= v, then take prefix sum.',
    ],
    example:
      'Range Sum Query (A08): P = [0, -2, -2, 1, -4, -2, -3]. sumRange(2, 5) = P[6] - P[2] = -3 - (-2) = -1.',
    commonMistakes: [
      'Off-by-one errors when not padding P[0] = 0.',
      'Integer overflow in 32-bit int when summing up to 10^5 elements of 10^9 (use long long).',
    ],
    complexity: 'Time: O(n) build, O(1) query | Space: O(n) (or O(m*n) for 2D)',
  },
  {
    id: 'two-pointers',
    title: 'Two Pointers (Opposite & Same Direction)',
    matchKeywords: ['Two Pointers', 'Fast & Slow', 'Dutch National Flag'],
    whatItIs:
      'Maintain two indices that move monotonically through a sorted or structured sequence, eliminating redundant inner-loop work.',
    howToRecognize: [
      'Sorted array where you search for a pair/triplet with target sum',
      'In-place array partitioning, deduplication, or moving zeroes',
      'Palindrome verification from both ends, or linked list cycle/middle detection',
    ],
    whenToUse:
      'When monotonicity lets you safely discard one side (e.g., sum < target means moving right inward can only decrease sum).',
    approachSteps: [
      'Opposite direction: initialize l = 0, r = n - 1; move the pointer that improves the invariant.',
      'Same direction (read/write): advance read every step, advance write only when keeping an element.',
      'Fast/slow: move slow by 1 and fast by 2 to find middle or cycle entry.',
    ],
    example:
      'Container With Most Water (B12): Start l = 0, r = n - 1. Always move the shorter wall inward because moving the taller wall cannot increase min(h[l], h[r]).',
    commonMistakes: [
      'Using two pointers on an unsorted array when order is required.',
      'Forgetting to skip duplicate values in 3Sum (B10).',
    ],
    complexity: 'Time: O(n) (or O(n log n) if sorting first) | Space: O(1)',
  },
  {
    id: 'sliding-window',
    title: 'Sliding Window (Fixed & Variable)',
    matchKeywords: ['Sliding Window'],
    whatItIs:
      'Maintain a contiguous window [l, r] over an array or string, expanding r to include elements and shrinking l when a constraint is violated.',
    howToRecognize: [
      'Keywords: "contiguous subarray", "substring", "window of size k"',
      'Longest/shortest subarray satisfying a monotonic condition (non-negative numbers, distinct chars <= k)',
      'Counting subarrays with atMost(k) -> exactly(k) = atMost(k) - atMost(k - 1)',
    ],
    whenToUse:
      'Contiguous range problems where adding elements monotonically grows/shrinks the constraint (note: negative numbers break basic variable windows—use prefix sum + monotonic deque instead).',
    approachSteps: [
      'Fixed window k: add a[r], and once r >= k - 1, record answer and remove a[r - k + 1].',
      'Variable window: expand r, update window state, while(invalid) shrink l++, then update best.',
    ],
    example:
      'Longest Substring Without Repeating Characters (C04): Track lastSeen[char] and jump l = max(l, lastSeen[s[r]] + 1).',
    commonMistakes: [
      'Applying standard sliding window when array contains negative numbers (see C18).',
      'Updating maxFreq inaccurately when shrinking (okay for max-length, not for min-length).',
    ],
    complexity: 'Time: O(n) (each pointer moves at most n times) | Space: O(1) or O(k)',
  },
  {
    id: 'binary-search',
    title: 'Binary Search & Binary Search on Answer',
    matchKeywords: ['Binary Search', 'Lower / Upper Bound'],
    whatItIs:
      'Halve a monotonic search space [lo, hi] in each step by testing a predicate feasible(mid).',
    howToRecognize: [
      'Sorted or rotated sorted array lookup in O(log n)',
      '"Minimize the maximum..." or "Maximize the minimum..."',
      'Monotonic predicate: false, false, ..., true, true (find first true)',
    ],
    whenToUse:
      'Anytime you can check whether a candidate answer x works in O(n) or O(n log n) and feasibility is monotonic.',
    approachSteps: [
      'Define exact inclusive bounds [lo, hi] where the answer is guaranteed to lie.',
      'Compute mid = lo + (hi - lo) / 2 to prevent overflow.',
      'Update lo = mid + 1 or hi = mid - 1 (or hi = mid) consistently with your loop condition.',
    ],
    example:
      'Koko Eating Bananas / Capacity To Ship Packages: Binary search speed/capacity x; check total hours/days <= limit in O(n).',
    commonMistakes: [
      'Infinite loop when lo = mid without rounding mid up.',
      'Integer overflow in mid * mid or lo + hi.',
    ],
    complexity: 'Time: O(log R) or O(n log R) | Space: O(1)',
  },
  {
    id: 'monotonic-stack-deque',
    title: 'Monotonic Stack & Monotonic Deque',
    matchKeywords: ['Monotonic Stack', 'Monotonic Deque'],
    whatItIs:
      'Maintain a stack or deque of indices whose corresponding values are strictly increasing or decreasing, enabling O(1) amortized next-greater/smaller or window max/min queries.',
    howToRecognize: [
      'Next Greater Element, Next Smaller Element, Daily Temperatures, Stock Span',
      'Largest Rectangle in Histogram or trapping water by bars',
      'Sliding Window Maximum / Minimum over size k',
    ],
    whenToUse:
      'Each element needs the nearest larger/smaller element to its left or right.',
    approachSteps: [
      'Store indices (not just values) so you can compute widths and evict expired window indices.',
      'Before pushing i, pop elements that violate the monotonic order—those popped elements just found i as their boundary.',
    ],
    example:
      'Sliding Window Maximum (C16): Pop front if idx <= i - k; pop back while nums[dq.back()] <= nums[i]; front is window max.',
    commonMistakes: [
      'Using <= vs < inconsistently, causing double-counting on duplicate heights.',
      'Forgetting sentinel values or final stack flush at end of array.',
    ],
    complexity: 'Time: O(n) (each index pushed & popped at most once) | Space: O(n)',
  },
  {
    id: 'recursion-backtracking',
    title: 'Recursion & Backtracking',
    matchKeywords: ['Backtracking', 'Subsets', 'Permutations', 'Combinations'],
    whatItIs:
      'Systematically explore a decision tree (choose -> recurse -> unchoose) while pruning invalid branches early.',
    howToRecognize: [
      'Generate all subsets, permutations, combinations, or valid partitions',
      'Constraint satisfaction puzzles (N-Queens, Sudoku, Word Search)',
      'Small constraints (n <= 15..20) asking for all valid configurations',
    ],
    whenToUse:
      'When all valid solutions (not just count/optimal value) are required and the search space is exponential.',
    approachSteps: [
      'Define state parameters (index, current path, used mask).',
      'Base case: when goal is reached, push copy of path to results.',
      'Loop over choices, skip duplicates if sorted (i > start && a[i] == a[i-1]), recurse, and pop_back.',
    ],
    example:
      'Subsets II: Sort nums first, then at each level skip nums[i] if i > start && nums[i] == nums[i - 1].',
    commonMistakes: [
      'Forgetting to undo state (pop_back / unmark visited) after recursive call.',
      'Not sorting before applying duplicate-skipping logic.',
    ],
    complexity: 'Time: O(b^d * work) | Space: O(d) recursion stack',
  },
  {
    id: 'trees-heaps',
    title: 'Tree Traversals, BST & Heaps',
    matchKeywords: ['Tree', 'BST', 'DFS (Tree)', 'BFS (Tree)', 'Heap', 'Top K', 'Two Heaps'],
    whatItIs:
      'Solve hierarchical problems using DFS (pre/in/post-order) or BFS (level-order), and maintain dynamic extremes using priority queues (heaps).',
    howToRecognize: [
      'Tree height, diameter, LCA, path sum, or BST validation/kth smallest (inorder is sorted)',
      'Kth largest/smallest element, Top K frequent, Merge K sorted lists',
      'Running median of a stream (Max-heap for lower half + Min-heap for upper half)',
    ],
    whenToUse:
      'Hierarchical parent-child relationships (trees) or repeated min/max extraction without full sorting (heaps).',
    approachSteps: [
      'Tree DFS: decide if information flows top-down (preorder) or bottom-up (postorder).',
      'Top-K largest: use a min-heap of size k so the k-th largest sits at top().',
    ],
    example:
      'Diameter of Binary Tree: Postorder DFS returns height(node) = 1 + max(L, R) while updating global ans = max(ans, L + R).',
    commonMistakes: [
      'Confusing max-heap (default in C++ priority_queue) with min-heap (greater<T>).',
      'Passing BST bounds as int instead of long long when node values hit INT_MIN / INT_MAX.',
    ],
    complexity: 'Trees: O(n) time, O(h) space | Heaps: O(n log k) time, O(k) space',
  },
  {
    id: 'greedy-intervals',
    title: 'Greedy & Interval Scheduling',
    matchKeywords: ['Greedy', 'Interval', 'Jump Game', 'Gas Station', 'Meeting Rooms'],
    whatItIs:
      'Make a locally optimal choice at each step (often after sorting) that is provably safe for a global optimum.',
    howToRecognize: [
      'Activity/interval selection, merging intervals, minimum meeting rooms',
      'Reachability / minimum jumps, gas station circular tour',
      'Problems where sorting by end time, start time, or ratio reveals a greedy invariant',
    ],
    whenToUse:
      'Only when the greedy choice property holds (exchange argument). If a local choice can block a better future combination, use DP instead.',
    approachSteps: [
      'Sort intervals by start time (for merging) or end time (for maximum non-overlapping intervals).',
      'Verify the exchange argument on small counterexamples before coding.',
    ],
    example:
      'Non-overlapping Intervals: Sort by end time; greedily keep the interval that finishes earliest to leave maximum room.',
    commonMistakes: [
      'Sorting by start time instead of end time for interval scheduling.',
      'Assuming greedy works without testing counterexamples (e.g., Coin Change with arbitrary coins needs DP).',
    ],
    complexity: 'Time: O(n log n) typical (sorting) | Space: O(1) or O(log n)',
  },
  {
    id: 'graphs-traversal-sp',
    title: 'Graphs: BFS, DFS, Topo Sort, DSU & Shortest Paths',
    matchKeywords: ['BFS', 'DFS', 'Topological Sort', 'Union-Find', 'Dijkstra', 'Bellman-Ford', 'Floyd-Warshall', 'Minimum Spanning Tree', 'Graph'],
    whatItIs:
      'Model entities as vertices and relationships as edges; traverse with BFS/DFS, order dependencies with Kahn\'s algorithm, merge components with DSU, and find shortest paths with Dijkstra/Bellman-Ford.',
    howToRecognize: [
      'Grid islands, shortest path in unweighted graph / matrix -> BFS / Multi-source BFS',
      'Course prerequisites / build order -> Topological Sort (DAG)',
      'Dynamic connectivity / cycle in undirected graph / Kruskal MST -> Union-Find (DSU)',
      'Weighted shortest path with non-negative weights -> Dijkstra',
    ],
    whenToUse:
      'Any problem involving networks, dependencies, grids, or state transitions.',
    approachSteps: [
      'Build adjacency list adj[u] (and indegree[] for Kahn\'s).',
      'Mark visited when pushing to BFS queue (not when popping) to avoid duplicate enqueues.',
      'In Dijkstra, skip stale heap entries where d > dist[u].',
    ],
    example:
      'Course Schedule II: Compute indegree, push all 0-indegree nodes to queue, pop u, decrement neighbors; if processed < V, a cycle exists.',
    commonMistakes: [
      'Using Dijkstra on graphs with negative edge weights.',
      'Forgetting visited check in cyclic graphs.',
    ],
    complexity: 'BFS/DFS/Topo: O(V + E) | Dijkstra: O((V + E) log V) | DSU: O(alpha(V))',
  },
  {
    id: 'dynamic-programming',
    title: 'Dynamic Programming (1D, Grid, Knapsack, LIS, LCS)',
    matchKeywords: ['DP', 'Knapsack', 'Longest Increasing Subsequence', 'Longest Common Subsequence', 'Edit Distance'],
    whatItIs:
      'Break a problem into overlapping subproblems with optimal substructure, storing results (memoization or tabulation) to avoid exponential recomputation.',
    howToRecognize: [
      'Count number of ways, or find min/max cost/length',
      'Choices at step i depend on previous states (take/skip, match/mismatch)',
      'Greedy fails on counterexamples (e.g., 0/1 Knapsack, Coin Change)',
    ],
    whenToUse:
      'When subproblems repeat and future decisions depend only on a compact state summary.',
    approachSteps: [
      'Define state dp[...] clearly in plain English (e.g., dp[i][w] = max value using first i items with capacity w).',
      'Write the recurrence transition and base cases.',
      'Optimize space by rolling 1D array (iterate capacity backward for 0/1 knapsack, forward for unbounded).',
    ],
    example:
      '0/1 Knapsack: Iterate w from W down to weight[i] so each item is used at most once: dp[w] = max(dp[w], dp[w - wt] + val).',
    commonMistakes: [
      'Iterating capacity forward in 0/1 Knapsack (turns it into unbounded knapsack).',
      'Integer overflow when counting ways without modulo 10^9 + 7.',
    ],
    complexity: 'Time: O(states * transitions) | Space: O(states), often reducible by 1 dimension',
  },
  {
    id: 'advanced-ds-bit',
    title: 'Bit Manipulation & Range Trees (BIT / Segment Tree)',
    matchKeywords: ['Bit', 'XOR', 'Fenwick', 'Segment Tree', 'Sparse Table', 'Trie'],
    whatItIs:
      'Use bitwise properties (XOR cancellation, bitmasks) for O(1) state operations, and Fenwick/Segment Trees for O(log n) dynamic range queries and updates.',
    howToRecognize: [
      'Find single non-duplicate element (a ^ a = 0), subset generation with n <= 20',
      'Dynamic array with both point/range updates AND range sum/min/max queries',
      'Prefix/word dictionary matching -> Trie',
    ],
    whenToUse:
      'Prefix sums cannot handle updates in O(log n)—switch to Fenwick Tree (BIT) for invertible ops (sum/XOR) or Segment Tree for general associative ops (min/max).',
    approachSteps: [
      'Fenwick Tree (1-indexed): update adds val while i <= n (i += i & -i); query sums while i > 0 (i -= i & -i).',
      'Segment Tree: 4*n array; build bottom-up or recursively, query/update in O(log n).',
    ],
    example:
      'Dynamic Range Sum Queries (X08): Fenwick Tree handles both point updates and range sum queries [a, b] in O(log n).',
    commonMistakes: [
      '0-indexing a Fenwick Tree (i += i & -i loops infinitely at i = 0).',
      'Using 1 << i instead of 1LL << i when i >= 31.',
    ],
    complexity: 'Bit ops: O(1) | BIT / Segment Tree: O(log n) per query/update',
  },
];

