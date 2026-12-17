export const ROADMAP_TIERS = [
  {
    id: 'tier-1',
    title: 'Tier 1: Foundations & Linear Techniques',
    subtitle: 'Build core fluency with arrays, hashing, pointers, windows, and binary search.',
    slugs: [
      'a-arrays-and-hashing',
      'b-two-pointers',
      'c-sliding-window',
      'd-binary-search',
      'e-strings',
    ],
  },
  {
    id: 'tier-2',
    title: 'Tier 2: Linear Structures & Recursion',
    subtitle: 'Master pointer manipulation, monotonic structures, and recursive search.',
    slugs: [
      'f-linked-lists',
      'g-stack-and-queue',
      'h-recursion-backtracking',
    ],
  },
  {
    id: 'tier-3',
    title: 'Tier 3: Hierarchical Data & Greedy',
    subtitle: 'Solve tree/BST problems, maintain dynamic extremes with heaps, and prove greedy choices.',
    slugs: [
      'i-trees-and-bst',
      'j-heap-priority-queue',
      'k-greedy',
    ],
  },
  {
    id: 'tier-4',
    title: 'Tier 4: Graphs, DP, Math & Specialized',
    subtitle: 'Tackle competitive programming mainstays: graph theory, DP, bitmasks, number theory, and range trees.',
    slugs: [
      'l-graphs',
      'm-dynamic-programming',
      'n-bit-manipulation',
      'o-math-and-number-theory',
      'p-advanced-specialized',
    ],
  },
];

export const TOPICS_CONTENT = {
  'a-arrays-and-hashing': {
    tier: 'Tier 1: Foundations',
    prerequisites: [],
    intro:
      'Arrays and hashing form the bedrock of algorithmic problem solving. Mastering prefix sums, frequency counting, hash maps, and in-place array tricks turns O(n^2) brute force scans into O(n) single-pass solutions.',
    coreConcepts: [
      'Contiguous memory & O(1) random access',
      'Hash Map / Set lookup in O(1) average time',
      '1D & 2D Prefix Sums and Difference Arrays',
      'Kadane\'s Algorithm & Boyer-Moore Majority Vote',
      'In-place cyclic sort & index-marking',
    ],
    howItWorks:
      'Instead of re-scanning earlier elements for every index i, store what you have seen so far (in a hash map, frequency array, or running prefix sum) so each new element resolves in O(1) work.',
    visualTrace:
`Prefix Sum + Hash Map (Subarray Sum = K, k = 5):
nums   = [ 2,  3, -1,  4,  2 ]
prefix = [ 0,  2,  5,  4,  8, 10 ]
           ^       ^-- prefix=5 -> check map[5 - 5] = map[0] = 1 -> found [2,3]!`,
    whenToUse: [
      'Searching for a pair/complement in unsorted data',
      'Answering multiple static range-sum queries',
      'Counting subarrays whose sum or remainder equals K',
    ],
    commonMistakes: [
      'Inserting into the hash map before checking the complement',
      'Using 32-bit int for prefix sums when n * maxVal exceeds 2 * 10^9',
      'Off-by-one errors when not padding prefix arrays with P[0] = 0',
    ],
    templateTitle: 'Prefix Sum + Hash Map (Count Subarrays Sum = K)',
    templateCode: `long long countSubarraysWithSumK(const vector<int>& nums, int k) {
    unordered_map<long long, int> freq;
    freq[0] = 1; // empty prefix
    long long prefix = 0, ans = 0;
    for (int x : nums) {
        prefix += x;
        if (freq.count(prefix - k)) {
            ans += freq[prefix - k];
        }
        freq[prefix]++;
    }
    return ans;
}`,
    complexity: { time: 'O(n) typical', space: 'O(1) to O(n)' },
    references: [
      { label: 'USACO Guide: Prefix Sums', url: 'https://usaco.guide/silver/prefix-sums' },
      { label: 'CP-Algorithms: Fenwick / Prefix', url: 'https://cp-algorithms.com/' },
    ],
  },
  'b-two-pointers': {
    tier: 'Tier 1: Foundations',
    prerequisites: ['a-arrays-and-hashing'],
    intro:
      'Two pointers maintain two indices that move monotonically across an array or sequence, reducing nested O(n^2) pair/triplet searches to O(n) time and O(1) auxiliary space.',
    coreConcepts: [
      'Opposite-direction pointers (l = 0, r = n - 1)',
      'Same-direction read/write pointers for in-place filtering',
      'Fast & slow pointers (Floyd\'s cycle detection)',
      'Sorting + Two Pointers for k-Sum problems',
    ],
    howItWorks:
      'Because the sequence is sorted (or has a monotonic property), comparing the two endpoints tells you with certainty which pointer can be discarded without missing the optimal answer.',
    visualTrace:
`Opposite-Direction Two Pointers (Sorted Two Sum, target = 9):
[ 2,  7, 11, 15 ]   sum = 2 + 15 = 17 > 9 -> move r--
  l           r
[ 2,  7, 11, 15 ]   sum = 2 + 7 = 9 == 9  -> found!
  l   r`,
    whenToUse: [
      'Sorted array pair/triplet sum or closest sum',
      'In-place deduplication, partitioning, or moving zeroes',
      'Palindrome checks or container/trapping water problems',
    ],
    commonMistakes: [
      'Forgetting to sort before applying opposite-direction pair sum',
      'Failing to skip duplicate values in 3Sum',
      'Using l <= r when l < r is required to avoid pairing an element with itself',
    ],
    templateTitle: 'Opposite-Direction Two Pointers (Sorted Pair Sum)',
    templateCode: `pair<int, int> twoSumSorted(const vector<int>& nums, int target) {
    int l = 0, r = (int)nums.size() - 1;
    while (l < r) {
        long long sum = (long long)nums[l] + nums[r];
        if (sum == target) return {l, r};
        if (sum < target) l++;
        else r--;
    }
    return {-1, -1};
}`,
    complexity: { time: 'O(n) or O(n log n) with sort', space: 'O(1)' },
    references: [
      { label: 'USACO Guide: Two Pointers', url: 'https://usaco.guide/silver/two-pointers' },
    ],
  },
  'c-sliding-window': {
    tier: 'Tier 1: Foundations',
    prerequisites: ['a-arrays-and-hashing', 'b-two-pointers'],
    intro:
      'Sliding window maintains a contiguous subarray/substring [l, r] that expands on the right and shrinks from the left whenever a constraint is violated.',
    coreConcepts: [
      'Fixed-size window of length k',
      'Variable-size window (longest / shortest valid subarray)',
      'atMost(k) - atMost(k - 1) trick for exact counts',
      'Monotonic deque for Sliding Window Maximum',
    ],
    howItWorks:
      'Each element enters the window once (when r advances) and leaves at most once (when l advances), guaranteeing O(n) total pointer movements.',
    visualTrace:
`Variable Window (Longest Substring Without Repeating Chars):
s = "abcabcbb"
     [abc]      -> len 3
      [bca]     -> duplicate 'a' seen, jump l past old 'a'`,
    whenToUse: [
      'Contiguous subarray or substring optimization',
      'Window condition is monotonic when adding/removing elements (non-negative values)',
    ],
    commonMistakes: [
      'Using standard shrinking window when negative numbers exist (breaks monotonicity)',
      'Forgetting to remove expired indices from a monotonic deque',
    ],
    templateTitle: 'Variable Sliding Window Template',
    templateCode: `int longestValidWindow(const string& s, int k) {
    vector<int> freq(26, 0);
    int l = 0, maxFreq = 0, best = 0;
    for (int r = 0; r < (int)s.size(); ++r) {
        maxFreq = max(maxFreq, ++freq[s[r] - 'a']);
        while ((r - l + 1) - maxFreq > k) {
            freq[s[l] - 'a']--;
            l++;
        }
        best = max(best, r - l + 1);
    }
    return best;
}`,
    complexity: { time: 'O(n)', space: 'O(1) to O(k)' },
    references: [
      { label: 'NeetCode: Sliding Window', url: 'https://neetcode.io/' },
    ],
  },
  'd-binary-search': {
    tier: 'Tier 1: Foundations',
    prerequisites: ['a-arrays-and-hashing'],
    intro:
      'Binary search halves a sorted or monotonic search space on every step, solving lookups in O(log n) and optimization problems ("minimize the maximum") via Binary Search on Answer.',
    coreConcepts: [
      'Standard & Lower/Upper Bound search',
      'Rotated sorted array invariant (one half is always sorted)',
      'Binary Search on Answer with a monotonic feasibility check',
      'Peak finding & 2D matrix binary search',
    ],
    howItWorks:
      'Define a search range [lo, hi] and a predicate P(x) that transitions from false to true (or vice versa) at most once. Test mid = lo + (hi - lo) / 2 and discard the half that cannot contain the boundary.',
    visualTrace:
`Binary Search on Answer (first true):
x:     1   2   3   4   5   6   7
P(x):  F   F   F   T   T   T   T
                   ^-- ans = 4`,
    whenToUse: [
      'Sorted or rotated sorted sequences',
      'Minimizing a maximum or maximizing a minimum over a numeric range',
    ],
    commonMistakes: [
      'Overflow in (lo + hi) / 2 instead of lo + (hi - lo) / 2',
      'Infinite loop when setting lo = mid without upper-mid rounding',
    ],
    templateTitle: 'Binary Search on Answer (First True)',
    templateCode: `long long binarySearchFirstTrue(long long lo, long long hi, auto feasible) {
    long long ans = hi;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        if (feasible(mid)) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    return ans;
}`,
    complexity: { time: 'O(log R) or O(n log R)', space: 'O(1)' },
    references: [
      { label: 'USACO Guide: Binary Search', url: 'https://usaco.guide/silver/binary-search' },
      { label: 'CP-Algorithms: Binary Search', url: 'https://cp-algorithms.com/num_methods/binary_search.html' },
    ],
  },
  'e-strings': {
    tier: 'Tier 1: Foundations',
    prerequisites: ['a-arrays-and-hashing', 'b-two-pointers'],
    intro:
      'String algorithms combine character frequency/palindrome techniques with linear-time pattern matching (KMP, Z-algorithm, Rolling Hash) and prefix trees (Tries).',
    coreConcepts: [
      'Palindrome expansion & Manacher / DP',
      'KMP prefix function (pi array) & Z-algorithm',
      'Rolling Hash (Rabin-Karp)',
      'Tries for multi-string prefix queries',
    ],
    howItWorks:
      'Algorithms like KMP avoid re-matching characters after a mismatch by precomputing the longest proper prefix that is also a suffix (LPS/pi array).',
    visualTrace:
`KMP Prefix Function (pattern = "ababa"):
idx:  0  1  2  3  4
char: a  b  a  b  a
pi:   0  0  1  2  3`,
    whenToUse: [
      'Substring search in O(n + m) time',
      'Palindrome counting/partitioning or anagram grouping',
    ],
    commonMistakes: [
      'Using single-mod rolling hash without double-hashing on adversarial tests',
      'O(n^2) string concatenation inside loops instead of push_back / reserve',
    ],
    templateTitle: 'KMP Prefix Function (pi array)',
    templateCode: `vector<int> prefixFunction(const string& s) {
    int n = (int)s.size();
    vector<int> pi(n, 0);
    for (int i = 1; i < n; ++i) {
        int j = pi[i - 1];
        while (j > 0 && s[i] != s[j]) j = pi[j - 1];
        if (s[i] == s[j]) j++;
        pi[i] = j;
    }
    return pi;
}`,
    complexity: { time: 'O(n + m) for KMP/Z', space: 'O(n)' },
    references: [
      { label: 'CP-Algorithms: Prefix Function (KMP)', url: 'https://cp-algorithms.com/string/prefix-function.html' },
    ],
  },
  'f-linked-lists': {
    tier: 'Tier 2: Linear Structures',
    prerequisites: ['b-two-pointers'],
    intro:
      'Linked lists test pointer manipulation under O(1) extra space: reversal, merging, fast/slow cycle detection, and sentinel (dummy) nodes.',
    coreConcepts: [
      'Dummy/sentinel head node to eliminate edge cases',
      'In-place iterative reversal (prev, curr, next)',
      'Fast & slow pointers for midpoint and Floyd\'s cycle entry',
      'In-place merge & k-group reversal',
    ],
    howItWorks:
      'Always save curr->next before rewiring curr->next = prev. A dummy node before head lets you treat head updates identically to any middle node.',
    visualTrace:
`Iterative Reversal:
prev   curr -> next
null    1   ->  2 -> 3
Save next=2, point 1->null, advance prev=1, curr=2`,
    whenToUse: [
      'O(1) extra space pointer rewiring',
      'Cycle detection, middle finding, or LRU-style doubly-linked lists',
    ],
    commonMistakes: [
      'Dereferencing fast->next->next without checking fast && fast->next',
      'Losing reference to the rest of the list during pointer reassignment',
    ],
    templateTitle: 'Iterative Linked List Reversal',
    templateCode: `ListNode* reverseList(ListNode* head) {
    ListNode* prev = nullptr;
    ListNode* curr = head;
    while (curr != nullptr) {
        ListNode* nxt = curr->next;
        curr->next = prev;
        prev = curr;
        curr = nxt;
    }
    return prev;
}`,
    complexity: { time: 'O(n)', space: 'O(1)' },
    references: [
      { label: 'VisuAlgo: Linked List', url: 'https://visualgo.net/en/list' },
    ],
  },
  'g-stack-and-queue': {
    tier: 'Tier 2: Linear Structures',
    prerequisites: ['a-arrays-and-hashing'],
    intro:
      'Stacks (LIFO) and queues (FIFO) power expression parsing, bracket matching, BFS, and monotonic stack/deque algorithms that find nearest greater/smaller elements in O(n).',
    coreConcepts: [
      'Valid parentheses & expression evaluation',
      'Monotonic increasing/decreasing stack',
      'Min-stack with O(1) getMin()',
      'Circular queue / deque',
    ],
    howItWorks:
      'In a monotonic stack, whenever a new element x pops smaller elements from the stack, x is immediately identified as the "next greater" element for each popped item.',
    visualTrace:
`Monotonic Decreasing Stack (Next Greater Element):
nums = [2, 1, 5]
push 2 -> [2]
push 1 -> [2, 1]
see  5 -> pops 1 (ans[1]=5), pops 2 (ans[0]=5), push 5 -> [5]`,
    whenToUse: [
      'Nested structures (brackets, function calls, HTML tags)',
      'Next/previous greater or smaller element, histogram area',
    ],
    commonMistakes: [
      'Calling st.top() or st.pop() without checking !st.empty()',
      'Storing values instead of indices when distance/width is needed',
    ],
    templateTitle: 'Next Greater Element (Monotonic Stack)',
    templateCode: `vector<int> nextGreater(const vector<int>& nums) {
    int n = (int)nums.size();
    vector<int> ans(n, -1);
    stack<int> st; // stores indices
    for (int i = 0; i < n; ++i) {
        while (!st.empty() && nums[st.top()] < nums[i]) {
            ans[st.top()] = nums[i];
            st.pop();
        }
        st.push(i);
    }
    return ans;
}`,
    complexity: { time: 'O(n)', space: 'O(n)' },
    references: [
      { label: 'CP-Algorithms: Stack / Queue Min', url: 'https://cp-algorithms.com/data_structures/stack_queue_modification.html' },
    ],
  },
  'h-recursion-backtracking': {
    tier: 'Tier 2: Linear Structures',
    prerequisites: ['a-arrays-and-hashing', 'g-stack-and-queue'],
    intro:
      'Recursion and backtracking explore all valid configurations by making a choice, recursing on the smaller subproblem, and undoing the choice on return.',
    coreConcepts: [
      'Base case vs recursive transition',
      'Subsets, Permutations, and Combinations',
      'Duplicate pruning (sort + skip if i > start && nums[i] == nums[i - 1])',
      'Grid/board backtracking (N-Queens, Word Search, Sudoku)',
    ],
    howItWorks:
      'Visualize the recursion as a state-space tree. Each edge is a decision; pruning invalid branches early drastically shrinks the explored subtree.',
    visualTrace:
`Subsets of [1, 2]:
          []
       /      \\
     [1]       []
    /   \\     /  \\
 [1,2]  [1] [2]  []`,
    whenToUse: [
      'Enumerating all valid combinations/permutations/partitions',
      'Constraint satisfaction with small n (typically n <= 20)',
    ],
    commonMistakes: [
      'Forgetting to restore state (pop_back / unmark visited) after recursion',
      'Passing large vectors by value instead of by reference',
    ],
    templateTitle: 'Backtracking Subsets Template',
    templateCode: `void dfs(int idx, const vector<int>& nums, vector<int>& cur, vector<vector<int>>& res) {
    res.push_back(cur);
    for (int i = idx; i < (int)nums.size(); ++i) {
        if (i > idx && nums[i] == nums[i - 1]) continue; // skip duplicates
        cur.push_back(nums[i]);
        dfs(i + 1, nums, cur, res);
        cur.pop_back();
    }
}`,
    complexity: { time: 'O(2^n * n) subsets / O(n! * n) perms', space: 'O(n) stack' },
    references: [
      { label: 'USACO Guide: Complete Search', url: 'https://usaco.guide/bronze/intro-complete' },
    ],
  },
  'i-trees-and-bst': {
    tier: 'Tier 3: Hierarchical & Greedy',
    prerequisites: ['g-stack-and-queue', 'h-recursion-backtracking'],
    intro:
      'Trees are connected acyclic graphs. Binary trees and Binary Search Trees (BSTs) are solved cleanly with recursive DFS (preorder, inorder, postorder) and level-order BFS.',
    coreConcepts: [
      'DFS traversals (Preorder, Inorder, Postorder)',
      'BFS level-order traversal & tree views',
      'Lowest Common Ancestor (LCA) & Tree Diameter',
      'BST invariant (left < root < right; inorder gives sorted order)',
    ],
    howItWorks:
      'Most tree problems decompose into: what do I need from my left and right subtrees (postorder), or what constraint do I pass down to my children (preorder)?',
    visualTrace:
`Postorder Height & Diameter:
      1
     / \\
    2   3   -> L=1, R=1 -> diameter through 1 = 1 + 1 = 2`,
    whenToUse: [
      'Hierarchical data, parent-child queries, path sums',
      'Ordered dynamic set operations (BST)',
    ],
    commonMistakes: [
      'Confusing height in nodes vs edges',
      'Checking BST validity only against immediate children instead of (min, max) bounds',
    ],
    templateTitle: 'Level-Order BFS Traversal',
    templateCode: `vector<vector<int>> levelOrder(TreeNode* root) {
    vector<vector<int>> res;
    if (!root) return res;
    queue<TreeNode*> q;
    q.push(root);
    while (!q.empty()) {
        int sz = (int)q.size();
        vector<int> level;
        while (sz--) {
            TreeNode* node = q.front(); q.pop();
            level.push_back(node->val);
            if (node->left) q.push(node->left);
            if (node->right) q.push(node->right);
        }
        res.push_back(move(level));
    }
    return res;
}`,
    complexity: { time: 'O(n)', space: 'O(h) DFS / O(w) BFS' },
    references: [
      { label: 'VisuAlgo: Binary Search Tree', url: 'https://visualgo.net/en/bst' },
    ],
  },
  'j-heap-priority-queue': {
    tier: 'Tier 3: Hierarchical & Greedy',
    prerequisites: ['i-trees-and-bst'],
    intro:
      'Heaps (priority queues) maintain the minimum or maximum element in O(log n) per insertion/extraction, ideal for Top-K, scheduling, K-way merge, and running median problems.',
    coreConcepts: [
      'Min-heap vs Max-heap in C++ (priority_queue)',
      'Top-K pattern using a size-k min-heap',
      'Two Heaps pattern for running median',
      'K-way merge of sorted lists/arrays',
    ],
    howItWorks:
      'To find the K largest elements without sorting all n items, keep a min-heap of size k: whenever size > k, pop the smallest, leaving the k largest.',
    visualTrace:
`Two Heaps Running Median:
Max-Heap (lower half): [1, 2, 3]  top = 3
Min-Heap (upper half): [4, 5]     top = 4
Median = 3 (odd count)`,
    whenToUse: [
      'Repeatedly need the min or max from a changing collection',
      'Kth largest/smallest, Top-K frequent, or greedy event scheduling',
    ],
    commonMistakes: [
      'Forgetting C++ priority_queue is a max-heap by default',
      'Using a max-heap of size n when a min-heap of size k uses O(k) space',
    ],
    templateTitle: 'Kth Largest Element (Min-Heap of size K)',
    templateCode: `int kthLargest(const vector<int>& nums, int k) {
    priority_queue<int, vector<int>, greater<int>> minHeap;
    for (int x : nums) {
        minHeap.push(x);
        if ((int)minHeap.size() > k) minHeap.pop();
    }
    return minHeap.top();
}`,
    complexity: { time: 'O(n log k)', space: 'O(k)' },
    references: [
      { label: 'VisuAlgo: Binary Heap', url: 'https://visualgo.net/en/heap' },
    ],
  },
  'k-greedy': {
    tier: 'Tier 3: Hierarchical & Greedy',
    prerequisites: ['a-arrays-and-hashing', 'j-heap-priority-queue'],
    intro:
      'Greedy algorithms build a solution step-by-step by always picking the locally best option—often after sorting—when an exchange argument guarantees global optimality.',
    coreConcepts: [
      'Interval scheduling (sort by end time)',
      'Reachability & Jump Game (track farthest reachable index)',
      'Meeting rooms / sweep-line event sorting',
      'Exchange argument proof technique',
    ],
    howItWorks:
      'Sort items by the key that preserves future flexibility (e.g., earliest finish time for intervals), then commit greedily in one linear pass.',
    visualTrace:
`Interval Scheduling (max non-overlapping, sorted by end):
[1,2]  [1,3]  [2,4]  [3,5]
Pick [1,2] (end=2) -> skip [1,3] (1<2) -> pick [2,4] (end=4) -> skip [3,5]`,
    whenToUse: [
      'Interval selection/merging, jump games, gas station, Huffman coding',
      'Only after verifying no counterexample breaks the local choice',
    ],
    commonMistakes: [
      'Sorting intervals by start time instead of end time for scheduling',
      'Using greedy on problems like 0/1 Knapsack or arbitrary Coin Change (which require DP)',
    ],
    templateTitle: 'Max Non-Overlapping Intervals',
    templateCode: `int eraseOverlapIntervals(vector<vector<int>>& intervals) {
    sort(intervals.begin(), intervals.end(), [](const auto& a, const auto& b) {
        return a[1] < b[1];
    });
    int kept = 0, lastEnd = INT_MIN;
    for (const auto& iv : intervals) {
        if (iv[0] >= lastEnd) {
            kept++;
            lastEnd = iv[1];
        }
    }
    return (int)intervals.size() - kept;
}`,
    complexity: { time: 'O(n log n)', space: 'O(1) / O(log n) sort' },
    references: [
      { label: 'USACO Guide: Greedy with Sorting', url: 'https://usaco.guide/silver/greedy-sorting' },
    ],
  },
  'l-graphs': {
    tier: 'Tier 4: Competitive Mainstays',
    prerequisites: ['g-stack-and-queue', 'i-trees-and-bst', 'j-heap-priority-queue'],
    intro:
      'Graphs model arbitrary relationships (networks, grids, dependencies). Core tools include BFS/DFS, Kahn\'s topological sort, Disjoint Set Union (DSU), Dijkstra, Bellman-Ford, and MST.',
    coreConcepts: [
      'Adjacency list representation & Grid graphs',
      'BFS (unweighted shortest path & multi-source BFS)',
      'Cycle detection & Topological Sort (Kahn\'s / DFS)',
      'Union-Find (DSU) with path compression + union by rank',
      'Dijkstra, 0-1 BFS, Bellman-Ford, Floyd-Warshall, Kruskal MST',
    ],
    howItWorks:
      'Choose the traversal based on edge weights: unweighted -> BFS; 0/1 weights -> 0-1 BFS deque; non-negative weights -> Dijkstra min-heap; DAG ordering -> Kahn\'s indegree queue.',
    visualTrace:
`Dijkstra Relaxation:
dist[u] + w < dist[v]  ==>  dist[v] = dist[u] + w, push (dist[v], v) to min-heap`,
    whenToUse: [
      'Connected components, grid flood-fill, shortest paths',
      'Prerequisite ordering (DAG) or dynamic connectivity (DSU)',
    ],
    commonMistakes: [
      'Forgetting visited check when pushing to BFS queue (causes TLE/MLE)',
      'Using Dijkstra when negative edge weights exist',
      'Omitting stale-entry check (if (d > dist[u]) continue;) in Dijkstra',
    ],
    templateTitle: 'Dijkstra Shortest Path (Min-Heap)',
    templateCode: `vector<long long> dijkstra(int n, const vector<vector<pair<int, int>>>& adj, int src) {
    const long long INF = 1e18;
    vector<long long> dist(n, INF);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>> pq;
    dist[src] = 0;
    pq.push({0, src});
    while (!pq.empty()) {
        auto [d, u] = pq.top(); pq.pop();
        if (d > dist[u]) continue;
        for (auto [v, w] : adj[u]) {
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                pq.push({dist[v], v});
            }
        }
    }
    return dist;
}`,
    complexity: { time: 'BFS/DFS O(V+E), Dijkstra O((V+E) log V)', space: 'O(V + E)' },
    references: [
      { label: 'CP-Algorithms: Graph Algorithms', url: 'https://cp-algorithms.com/graph/dijkstra_sparse.html' },
      { label: 'USACO Guide: Graph Traversal', url: 'https://usaco.guide/silver/graph-traversal' },
    ],
  },
  'm-dynamic-programming': {
    tier: 'Tier 4: Competitive Mainstays',
    prerequisites: ['h-recursion-backtracking', 'l-graphs'],
    intro:
      'Dynamic Programming solves optimization and counting problems with overlapping subproblems by caching states—either top-down (memoization) or bottom-up (tabulation).',
    coreConcepts: [
      '1D & Grid DP (House Robber, Climbing Stairs, Unique Paths)',
      '0/1 Knapsack & Unbounded Knapsack / Coin Change',
      'Subsequence DP (LIS in O(n log n), LCS, Edit Distance)',
      'Interval DP, Tree DP, State-Machine DP, Bitmask DP',
    ],
    howItWorks:
      'Define what dp[state] means in plain English, write the recurrence from smaller subproblems, set base cases, and iterate in topological order of dependencies.',
    visualTrace:
`0/1 Knapsack (1D rolling array, iterate w backwards):
for (int w = W; w >= wt[i]; --w)
    dp[w] = max(dp[w], dp[w - wt[i]] + val[i]);`,
    whenToUse: [
      'Counting ways or finding min/max value with overlapping subproblems',
      'Sequence alignment, knapsack/subset-sum, or DAG longest path',
    ],
    commonMistakes: [
      'Iterating capacity forward in 0/1 Knapsack (reuses the same item)',
      'Forgetting modulo 10^9 + 7 on counting problems',
    ],
    templateTitle: '0/1 Knapsack (Space-Optimized 1D)',
    templateCode: `int knapsack01(int W, const vector<int>& wt, const vector<int>& val) {
    vector<int> dp(W + 1, 0);
    for (int i = 0; i < (int)wt.size(); ++i) {
        for (int w = W; w >= wt[i]; --w) {
            dp[w] = max(dp[w], dp[w - wt[i]] + val[i]);
        }
    }
    return dp[W];
}`,
    complexity: { time: 'O(states * transitions)', space: 'O(states)' },
    references: [
      { label: 'USACO Guide: Intro to DP', url: 'https://usaco.guide/gold/intro-dp' },
      { label: 'CSES Problem Set (DP)', url: 'https://cses.fi/problemset/' },
    ],
  },
  'n-bit-manipulation': {
    tier: 'Tier 4: Competitive Mainstays',
    prerequisites: ['a-arrays-and-hashing'],
    intro:
      'Bit manipulation operates directly on binary representations for O(1) parity/power-of-two checks, XOR cancellation, and compact subset bitmasks.',
    coreConcepts: [
      'AND, OR, XOR properties (x ^ x = 0, x ^ 0 = x)',
      'Set / clear / toggle / test i-th bit',
      'Brian Kernighan\'s x & (x - 1) to clear lowest set bit',
      'Subset enumeration over bitmasks 0..(1 << n) - 1',
    ],
    howItWorks:
      'XOR is associative and commutative, so pairing identical numbers cancels them to 0. Bitmasks pack up to 20-30 boolean choices into a single integer.',
    visualTrace:
`Brian Kernighan's Count Set Bits:
x = 12 (1100) -> x & (x-1) = 1100 & 1011 = 1000 (count=1)
x =  8 (1000) -> x & (x-1) = 1000 & 0111 = 0000 (count=2)`,
    whenToUse: [
      'Single Number / missing number XOR tricks',
      'Small subset enumeration (n <= 20) or bitmask DP',
    ],
    commonMistakes: [
      'Shifting 1 << i when i >= 31 (use 1LL << i)',
      'Operator precedence: == binds tighter than & or ^ (always parenthesize (x & 1) == 0)',
    ],
    templateTitle: 'Subset Enumeration Using Bitmasks',
    templateCode: `vector<vector<int>> subsetsBitmask(const vector<int>& nums) {
    int n = (int)nums.size();
    vector<vector<int>> res;
    for (int mask = 0; mask < (1 << n); ++mask) {
        vector<int> sub;
        for (int i = 0; i < n; ++i) {
            if ((mask >> i) & 1) sub.push_back(nums[i]);
        }
        res.push_back(move(sub));
    }
    return res;
}`,
    complexity: { time: 'O(1) bit ops / O(n * 2^n) subsets', space: 'O(1) aux' },
    references: [
      { label: 'CP-Algorithms: Bit Manipulation', url: 'https://cp-algorithms.com/algebra/bit-manipulation.html' },
    ],
  },
  'o-math-and-number-theory': {
    tier: 'Tier 4: Competitive Mainstays',
    prerequisites: ['a-arrays-and-hashing', 'd-binary-search'],
    intro:
      'Number theory and combinatorics cover GCD/LCM, Sieve of Eratosthenes, fast modular exponentiation, modular inverse, and nCr computation.',
    coreConcepts: [
      'Euclidean GCD & LCM (a / gcd(a, b) * b)',
      'Sieve of Eratosthenes in O(n log log n)',
      'Binary Exponentiation (a^b mod M) in O(log b)',
      'Fermat\'s Little Theorem modular inverse & nCr precomputation',
    ],
    howItWorks:
      'Binary exponentiation squares the base and halves the exponent at each step. Precomputing factorials and inverse factorials answers any nCr mod p query in O(1).',
    visualTrace:
`Binary Exponentiation (3^13):
13 = 1101_2 -> 3^8 * 3^4 * 3^1`,
    whenToUse: [
      'Large powers, prime sieves, divisibility, or counting combinations modulo 10^9 + 7',
    ],
    commonMistakes: [
      'Overflow in a * b before taking % mod (cast to long long)',
      'Negative modulo result in C++ ((-a % m) + m) % m',
    ],
    templateTitle: 'Fast Modular Exponentiation & Sieve',
    templateCode: `long long modPow(long long base, long long exp, long long mod) {
    long long res = 1;
    base %= mod;
    while (exp > 0) {
        if (exp & 1) res = (res * base) % mod;
        base = (base * base) % mod;
        exp >>= 1;
    }
    return res;
}`,
    complexity: { time: 'O(log exp) / Sieve O(n log log n)', space: 'O(1) / O(n)' },
    references: [
      { label: 'CP-Algorithms: Algebra & Number Theory', url: 'https://cp-algorithms.com/algebra/binary-exp.html' },
    ],
  },
  'p-advanced-specialized': {
    tier: 'Tier 4: Competitive Mainstays',
    prerequisites: ['a-arrays-and-hashing', 'i-trees-and-bst', 'l-graphs'],
    intro:
      'Advanced data structures and specialized competitive techniques: Fenwick Trees (BIT), Segment Trees, Sparse Tables, Tries, LRU/LFU Cache design, Sweep Line, and Meet in the Middle.',
    coreConcepts: [
      'Fenwick Tree (Binary Indexed Tree) for O(log n) point update + prefix sum',
      'Segment Tree for general range queries & updates',
      'Sparse Table for O(1) static RMQ',
      'Sweep Line, Coordinate Compression, Meet in the Middle, LRU/LFU design',
    ],
    howItWorks:
      'Fenwick Trees store partial sums at power-of-two intervals determined by the lowest set bit (i & -i), achieving O(log n) updates and queries with minimal code.',
    visualTrace:
`Fenwick Tree (1-indexed):
update(i, delta): while (i <= n) { bit[i] += delta; i += i & -i; }
query(i):         while (i > 0)  { sum += bit[i];    i -= i & -i; }`,
    whenToUse: [
      'Dynamic range queries with updates (BIT / Segment Tree)',
      'Static range min/max queries (Sparse Table)',
      'Splitting n <= 40 into two halves of 20 (Meet in the Middle)',
    ],
    commonMistakes: [
      'Using 0-based index in Fenwick Tree (causes infinite loop at 0)',
      'Forgetting coordinate compression when values reach 10^9',
    ],
    templateTitle: 'Fenwick Tree (Binary Indexed Tree)',
    templateCode: `struct Fenwick {
    int n;
    vector<long long> bit;
    Fenwick(int n) : n(n), bit(n + 1, 0) {}
    void add(int i, long long delta) {
        for (; i <= n; i += i & -i) bit[i] += delta;
    }
    long long sum(int i) const {
        long long res = 0;
        for (; i > 0; i -= i & -i) res += bit[i];
        return res;
    }
    long long rangeSum(int l, int r) const {
        return sum(r) - sum(l - 1);
    }
};`,
    complexity: { time: 'O(log n) query/update', space: 'O(n)' },
    references: [
      { label: 'CP-Algorithms: Fenwick Tree', url: 'https://cp-algorithms.com/data_structures/fenwick.html' },
      { label: 'CP-Algorithms: Segment Tree', url: 'https://cp-algorithms.com/data_structures/segment_tree.html' },
    ],
  },
};

