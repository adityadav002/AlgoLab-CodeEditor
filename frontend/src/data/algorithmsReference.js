export const ALGORITHM_GROUPS = [
  {
    id: 'complexity-classes',
    title: 'Time Complexity & Input Size Guide',
    description:
      'Approximate maximum input size n that runs within ~1 second in C++ (~10^8 basic operations/sec).',
    columns: ['Complexity', 'Class Name', 'Safe n (1s C++)', 'Typical Examples'],
    rows: [
      ['O(1)', 'Constant', 'Any', 'Array index lookup, hash map lookup, bitmask check'],
      ['O(log n)', 'Logarithmic', 'n <= 10^18', 'Binary search, fast exponentiation, GCD'],
      ['O(sqrt(n))', 'Square Root', 'n <= 10^14', 'Trial division primality, Mo\'s algorithm block size'],
      ['O(n)', 'Linear', 'n <= 10^7', 'Two pointers, sliding window, Kadane\'s, prefix sum'],
      ['O(n log n)', 'Linearithmic', 'n <= 5 * 10^5', 'Merge sort, std::sort, Dijkstra, Fenwick/Segment tree build'],
      ['O(n^2)', 'Quadratic', 'n <= 5000', '2D DP, all-pairs comparison, Floyd-Warshall (n <= 500)'],
      ['O(n^3)', 'Cubic', 'n <= 400', 'Matrix chain / interval DP, Floyd-Warshall'],
      ['O(2^n)', 'Exponential', 'n <= 22', 'Bitmask DP, subset enumeration, meet-in-the-middle (n <= 40)'],
      ['O(n!)', 'Factorial', 'n <= 11', 'Permutations backtracking, N-Queens'],
    ],
  },
  {
    id: 'sorting-algorithms',
    title: 'Sorting Algorithms',
    description:
      'Comparison-based and linear-time sorting algorithms with worst-case vs average-case guarantees and auxiliary space.',
    columns: ['Algorithm', 'Best', 'Average', 'Worst', 'Aux Space', 'Stable'],
    rows: [
      ['Insertion Sort', 'O(n)', 'O(n^2)', 'O(n^2)', 'O(1)', 'Yes'],
      ['Merge Sort', 'O(n log n)', 'O(n log n)', 'O(n log n)', 'O(n)', 'Yes'],
      ['Quick Sort (randomized)', 'O(n log n)', 'O(n log n)', 'O(n^2)', 'O(log n) avg', 'No'],
      ['Heap Sort', 'O(n log n)', 'O(n log n)', 'O(n log n)', 'O(1)', 'No'],
      ['C++ std::sort (Introsort)', 'O(n log n)', 'O(n log n)', 'O(n log n)', 'O(log n)', 'No'],
      ['C++ std::stable_sort', 'O(n log n)', 'O(n log n)', 'O(n log^2 n) / O(n log n)', 'O(n)', 'Yes'],
      ['Counting Sort (range k)', 'O(n + k)', 'O(n + k)', 'O(n + k)', 'O(n + k)', 'Yes'],
    ],
  },
  {
    id: 'searching-range',
    title: 'Searching & Range Query Structures',
    description:
      'Trade-offs between preprocessing/update cost and query latency for static vs dynamic arrays.',
    columns: ['Technique / Structure', 'Build', 'Query', 'Update', 'Aux Space'],
    rows: [
      ['Linear Search', 'O(1)', 'O(n)', 'O(1)', 'O(1)'],
      ['Binary Search (sorted)', 'O(n log n) sort', 'O(log n)', 'O(n)', 'O(1)'],
      ['1D Prefix Sum', 'O(n)', 'O(1) range sum', 'O(n)', 'O(n)'],
      ['2D Prefix Sum', 'O(m * n)', 'O(1) submatrix sum', 'O(m * n)', 'O(m * n)'],
      ['Sparse Table (idempotent)', 'O(n log n)', 'O(1) min/max/gcd', 'Static (no update)', 'O(n log n)'],
      ['Fenwick Tree (BIT)', 'O(n) or O(n log n)', 'O(log n) prefix/range sum', 'O(log n) point', 'O(n)'],
      ['Segment Tree', 'O(n)', 'O(log n) range', 'O(log n) point/lazy range', 'O(4n)'],
    ],
  },
  {
    id: 'graph-algorithms',
    title: 'Graph Traversal & Shortest Path Algorithms',
    description:
      'V = number of vertices, E = number of edges. Choose based on edge weights and cycle constraints.',
    columns: ['Algorithm', 'Time Complexity', 'Space', 'Graph Requirements / Notes'],
    rows: [
      ['DFS / BFS', 'O(V + E)', 'O(V)', 'BFS finds shortest path in unweighted graphs'],
      ['0-1 BFS (Deque)', 'O(V + E)', 'O(V)', 'Edge weights must be 0 or 1 only'],
      ['Topological Sort (Kahn\'s)', 'O(V + E)', 'O(V)', 'Directed Acyclic Graph (DAG) only'],
      ['Union-Find (DSU)', 'O(alpha(V)) per op', 'O(V)', 'Path compression + union by rank/size; near O(1) amortized'],
      ['Dijkstra (min-heap)', 'O((V + E) log V)', 'O(V + E)', 'Non-negative edge weights only'],
      ['Bellman-Ford', 'O(V * E)', 'O(V)', 'Handles negative weights; detects negative cycles'],
      ['Floyd-Warshall', 'O(V^3)', 'O(V^2)', 'All-pairs shortest paths; handles negative edges (no neg cycle)'],
      ['Kruskal\'s MST', 'O(E log E)', 'O(V + E)', 'Sorts edges and uses DSU; undirected weighted graphs'],
    ],
  },
  {
    id: 'data-structures-stl',
    title: 'Common Data Structures & C++ STL Operations',
    description:
      'Average vs worst-case complexities for standard containers used across the 339 C++17 solutions.',
    columns: ['C++ Container', 'Lookup / Access', 'Insert / Delete', 'Ordered?', 'Notes'],
    rows: [
      ['std::vector', 'O(1) by index', 'O(1) amortized back, O(n) middle', 'By index', 'Contiguous memory; cache-friendly'],
      ['std::deque', 'O(1) by index', 'O(1) front & back', 'By index', 'Ideal for sliding window monotonic deque'],
      ['std::unordered_map / set', 'O(1) avg, O(n) worst', 'O(1) avg, O(n) worst', 'No', 'Hash table; use custom hash against anti-hash tests'],
      ['std::map / set', 'O(log n)', 'O(log n)', 'Yes (sorted)', 'Red-black tree; supports lower_bound / upper_bound'],
      ['std::priority_queue', 'O(1) top', 'O(log n) push/pop', 'Max-heap default', 'Use greater<T> for min-heap'],
      ['std::stack / queue', 'O(1) top/front', 'O(1) push/pop', 'LIFO / FIFO', 'Adapters over deque by default'],
    ],
  },
  {
    id: 'bitwise-cheatsheet',
    title: 'Bitwise Operations Quick Reference',
    description:
      'Essential bit tricks for O(1) state checks, subset iteration, and space-optimized DP.',
    columns: ['Expression', 'Meaning', 'Example / Note'],
    rows: [
      ['(x >> i) & 1', 'Check if i-th bit is set', '0-indexed from LSB'],
      ['x | (1 << i)', 'Set i-th bit to 1', 'Use 1LL << i for 64-bit masks'],
      ['x & ~(1 << i)', 'Clear i-th bit to 0', 'Leaves other bits unchanged'],
      ['x ^ (1 << i)', 'Toggle i-th bit', 'Flips 0 <-> 1'],
      ['x & (x - 1)', 'Clear lowest set bit', 'Brian Kernighan\'s trick; x > 0 && !(x & (x-1)) checks power of 2'],
      ['x & -x', 'Isolate lowest set bit', 'Core operation of Fenwick Tree (BIT)'],
      ['__builtin_popcount(x)', 'Count set bits (int)', 'Use __builtin_popcountll(x) for long long'],
    ],
  },
];

