# Complexity Summary

| ID | Title | Time Complexity | Space Complexity | Optimal Approach |
| --- | --- | --- | --- | --- |
| A01 | Running Sum of 1d Array | `O(n)` | `O(1)` | In-place 1D prefix sum accumulation in a single left-to-right pass. |
| A02 | Contains Duplicate | `O(n)` | `O(n)` | Single-pass unordered_set membership check using insert().second. |
| A03 | Valid Anagram | `O(n)` | `O(1)` | Fixed 26-letter frequency array incrementing for s and decrementing for t, then verifying all zeros. |
| A04 | Two Sum | `O(n)` | `O(n)` | Single-pass hash map storing value -> index, checking target - nums[i] before inserting. |
| A05 | Majority Element | `O(n)` | `O(1)` | Boyer-Moore Majority Vote maintaining candidate and net count in O(1) space. |
| A06 | Missing Number | `O(n)` | `O(1)` | XOR all indices 0..n with all elements of nums so paired values cancel out. |
| A07 | Find Pivot Index | `O(n)` | `O(1)` | Compute totalSum, then scan left-to-right comparing leftSum with totalSum - leftSum - nums[i]. |
| A08 | Range Sum Query - Immutable | `O(n) build, O(1) query` | `O(n)` | Precompute 1-indexed prefix sums padded with leading 0 for O(1) range sum queries. |
| A09 | Best Time to Buy and Sell Stock | `O(n)` | `O(1)` | Track running minimum price and maximum profit in a single pass. |
| A10 | Rank Transform of an Array | `O(n log n)` | `O(n)` | Sort and deduplicate a copy of arr, then map each element to its 1-based rank via lower_bound. |
| A11 | Group Anagrams | `O(n * k)` | `O(n)` | Build a delimited 26-char frequency key per string and group strings in a hash map. |
| A12 | Longest Consecutive Sequence | `O(n)` | `O(n)` | Store elements in an unordered_set and expand consecutive runs only from sequence heads (num - 1 absent). |
| A13 | Product of Array Except Self | `O(n)` | `O(1) auxiliary` | Two-pass prefix and suffix product accumulation directly into the output array. |
| A14 | Subarray Sum Equals K | `O(n)` | `O(n)` | Maintain running prefix sum and hash map of prefix frequencies seeded with {0: 1}; add count[prefix - k]. |
| A15 | Contiguous Array | `O(n)` | `O(n)` | Map 0 to -1 and track the earliest index of each prefix balance in a hash map. |
| A16 | Subarray Sums Divisible by K | `O(n + k)` | `O(k)` | Count occurrences of normalized prefix remainders modulo k in a size-k frequency array seeded with modCount[0] = 1. |
| A17 | Maximum Subarray | `O(n)` | `O(1)` | Kadane's algorithm: at each element, choose between extending the current subarray or restarting at nums[i]. |
| A18 | Maximum Product Subarray | `O(n)` | `O(1)` | Track both curMax and curMin products ending at each index, swapping them on negative values. |
| A19 | Maximum Sum Circular Subarray | `O(n)` | `O(1)` | Compute maxSum, minSum, and totalSum in one pass; return maxSum if maxSum < 0, else max(maxSum, totalSum - minSum). |
| A20 | Sort Colors | `O(n)` | `O(1)` | Dutch National Flag three-way partition using low, mid, and high pointers in a single in-place pass. |
| A21 | Largest Number | `O(n log n * k)` | `O(n * k)` | Convert ints to strings, sort with custom comparator a + b > b + a, handle all-zeros edge case, and concatenate. |
| A22 | Rotate Array | `O(n)` | `O(1)` | Normalize k %= n, then reverse the entire array, reverse the first k elements, and reverse the remaining n - k elements. |
| A23 | Set Matrix Zeroes | `O(m * n)` | `O(1)` | Save first row/col zero flags, reuse first row and column as markers for inner cells, then zero marked cells and boundaries. |
| A24 | Rotate Image | `O(n^2)` | `O(1)` | Transpose the n x n matrix in-place across the main diagonal, then reverse each row. |
| A25 | Spiral Matrix | `O(m * n)` | `O(1)` | Maintain four shrinking boundaries (top, bottom, left, right) and peel edges clockwise with boundary guards. |
| A26 | Range Sum Query 2D - Immutable | `O(m * n) build, O(1) query` | `O(m * n)` | Build a 1-indexed padded 2D prefix sum table and answer queries in O(1) via inclusion-exclusion. |
| A27 | Corporate Flight Bookings | `O(n + m)` | `O(n)` | Use a size n + 1 difference array (+seats at first - 1, -seats at last) and reconstruct counts with a prefix sum. |
| A28 | Car Pooling | `O(T + M)` | `O(M)` | Record +passengers at from and -passengers at to in a difference array, then scan to verify occupancy never exceeds capacity. |
| A29 | Merge Intervals | `O(n log n)` | `O(log n)` | Sort intervals by start time and merge overlapping intervals in one linear pass. |
| A30 | Insert Interval | `O(n)` | `O(1)` | Single O(n) pass in three phases: copy intervals before newInterval, merge overlapping intervals, copy intervals after. |
| A31 | Find All Duplicates in an Array | `O(n)` | `O(1)` | Use abs(nums[i]) - 1 as index and negate nums[idx] on first visit; negative nums[idx] indicates duplicate. |
| A32 | First Missing Positive | `O(n)` | `O(1)` | Cyclic sort values in [1, n] to index v-1 in-place, then return first i+1 where nums[i] != i+1. |
| A33 | Maximum Gap | `O(n)` | `O(n)` | Bucket elements with width ceil((maxVal-minVal)/(n-1)) and take max gap between consecutive non-empty buckets. |
| A34 | Count of Range Sum | `O(n log n)` | `O(n)` | Build 64-bit prefix sums, coordinate-compress, and query/update a Fenwick Tree for prior prefixes in [p-upper, p-lower]. |
| B01 | Reverse String | `O(n)` | `O(1)` | Swap s[left] and s[right] while moving left++ and right-- inward. |
| B02 | Valid Palindrome | `O(n)` | `O(1)` | Use left/right pointers skipping non-alphanumerics and comparing tolower characters in O(1) space. |
| B03 | Merge Sorted Array | `O(m + n)` | `O(1)` | Merge from the back (m+n-1 down to 0) picking the larger of nums1[i] and nums2[j] while j >= 0. |
| B04 | Move Zeroes | `O(n)` | `O(1)` | Scan with read pointer and swap non-zero elements to write pointer, advancing write. |
| B05 | Remove Duplicates from Sorted Array | `O(n)` | `O(1)` | Scan with read pointer and copy nums[read] to nums[write++] whenever nums[read] != nums[write - 1]. |
| B06 | Squares of a Sorted Array | `O(n)` | `O(1)` | Compare squares at left and right ends and write the larger square to result from back to front. |
| B07 | Valid Palindrome II | `O(n)` | `O(1)` | Two pointers from both ends; on first mismatch, check if skipping left or right forms a palindrome. |
| B08 | Remove Duplicates from Sorted Array II | `O(n)` | `O(1)` | Keep write pointer; copy element only if write < 2 or num != nums[write - 2]. |
| B09 | Two Sum II - Input Array Is Sorted | `O(n)` | `O(1)` | Two pointers on sorted array: increment left if sum < target, decrement right if sum > target. |
| B10 | 3Sum | `O(n^2)` | `O(log n)` | Sort array, fix i, run two pointers on [i+1, n-1], and skip duplicates at i, l, and r. |
| B11 | 3Sum Closest | `O(n^2)` | `O(log n)` | Sort array, fix i, run two pointers tracking the sum minimizing \|sum - target\|. |
| B12 | Container With Most Water | `O(n)` | `O(1)` | Two pointers at both ends; compute area and move the shorter height pointer inward. |
| B13 | Boats to Save People | `O(n log n)` | `O(log n)` | Sort people; pair lightest with heaviest if within limit, otherwise heaviest rides alone. |
| B14 | Find the Duplicate Number | `O(n)` | `O(1)` | Treat array as linked list i -> nums[i] and use Floyd's fast/slow cycle detection to find entry. |
| B15 | Longest Mountain in Array | `O(n)` | `O(1)` | Scan maximal strictly increasing then strictly decreasing runs in a single pass. |
| B16 | Shortest Unsorted Continuous Subarray | `O(n)` | `O(1)` | Scan L->R for last element < maxSeen and R->L for first element > minSeen. |
| B17 | Number of Subsequences That Satisfy the Given Sum Condition | `O(n log n)` | `O(n)` | Sort nums, precompute powers of 2 mod 1e9+7, and use opposite-direction two pointers to add 2^(right-left) whenever nums[left] + nums[right] <= target. |
| B18 | Trapping Rain Water | `O(n)` | `O(1)` | Use opposite-direction two pointers with running leftMax and rightMax, advancing the smaller side and accumulating trapped water in O(1) space. |
| C01 | Number of Sub-arrays of Size K and Average >= Threshold | `O(n)` | `O(1)` | Fixed-size sliding window of size k comparing windowSum against k * threshold using long long. |
| C02 | Maximum Average Subarray I | `O(n)` | `O(1)` | Fixed-size sliding window tracking maximum window sum over k elements, then dividing by k as double. |
| C03 | Contains Duplicate II | `O(n)` | `O(min(n, k))` | Maintain an unordered_set as a sliding window of at most k previous elements, checking for duplicates before inserting. |
| C04 | Longest Substring Without Repeating Characters | `O(n)` | `O(1)` | Track last-seen index of each ASCII character in a 256-entry array and jump left past duplicates in O(1). |
| C05 | Longest Repeating Character Replacement | `O(n)` | `O(1)` | Variable sliding window tracking 26-letter frequencies and running maxFreq, shrinking when windowLen - maxFreq > k. |
| C06 | Max Consecutive Ones III | `O(n)` | `O(1)` | Variable sliding window counting zeros in [left, right] and shrinking left while zeros > k. |
| C07 | Minimum Size Subarray Sum | `O(n)` | `O(1)` | Variable sliding window expanding right and shrinking left while sum >= target to minimize subarray length. |
| C08 | Subarray Product Less Than K | `O(n)` | `O(1)` | Handle k <= 1 as 0; maintain running product in [left, right], shrinking while prod >= k and adding right - left + 1 per step. |
| C09 | Fruit Into Baskets | `O(n)` | `O(1)` | Variable sliding window with unordered_map tracking at most 2 distinct fruit types. |
| C10 | Permutation in String | `O(n1 + n2)` | `O(1)` | Fixed-size sliding window with 26-letter frequency arrays and incremental matches counter. |
| C11 | Find All Anagrams in a String | `O(ns + np)` | `O(1)` | Fixed-size sliding window comparing 26-letter std::array frequency counts. |
| C12 | Count Number of Nice Subarrays | `O(n)` | `O(1)` | Decompose exactly(k) = atMost(k) - atMost(k - 1) using sliding window counting r - l + 1 per step. |
| C13 | Maximum Points You Can Obtain from Cards | `O(n)` | `O(1)` | Complement window trick: minimize contiguous subarray sum of length n - k and subtract from totalSum. |
| C14 | Longest Continuous Subarray With Absolute Diff <= Limit | `O(n)` | `O(n)` | Variable sliding window with two monotonic deques of indices tracking window max and min. |
| C15 | Minimum Window Substring | `O(\|s\| + \|t\|)` | `O(1)` | Expand right until valid, then shrink left while valid using required/formed character counters. |
| C16 | Sliding Window Maximum | `O(n)` | `O(k)` | Monotonic decreasing deque of indices over fixed-size window k. |
| C17 | Subarrays with K Different Integers | `O(n)` | `O(k)` | Decompose exactly(k) = atMost(k) - atMost(k - 1) using sliding window with unordered_map. |
| C18 | Shortest Subarray with Sum at Least K | `O(n)` | `O(n)` | 64-bit prefix sums with monotonically increasing deque of indices to handle negative numbers. |
| C19 | Substring with Concatenation of All Words | `O(n * L)` | `O(wordCount * L)` | Slide word-length windows for each offset in [0, wordLen - 1] using frequency maps. |
| D01 | Binary Search | `O(log n)` | `O(1)` | Inclusive binary search with overflow-safe midpoint lo + (hi - lo) / 2. |
| D02 | Search Insert Position | `O(log n)` | `O(1)` | Lower bound binary search over [0, n) for first nums[i] >= target. |
| D03 | First Bad Version | `O(log n)` | `O(1)` | Binary search [1, n] for the first version where isBadVersion(mid) is true. |
| D04 | Sqrt(x) | `O(log x)` | `O(1)` | Binary search [1, x / 2] for the largest integer mid with mid * mid <= x. |
| D05 | Valid Perfect Square | `O(log num)` | `O(1)` | Binary search [1, num / 2] checking if mid * mid == num. |
| D06 | Find First and Last Position of Element in Sorted Array | `O(log n)` | `O(1)` | Run lowerBound(target) and lowerBound(target + 1) - 1. |
| D07 | Search in Rotated Sorted Array | `O(log n)` | `O(1)` | Identify which half [lo, mid] or [mid, hi] is sorted and check if target falls within it. |
| D08 | Find Minimum in Rotated Sorted Array | `O(log n)` | `O(1)` | Binary search comparing nums[mid] > nums[hi] to locate the rotation pivot. |
| D09 | Find Peak Element | `O(log n)` | `O(1)` | Binary search comparing nums[mid] with nums[mid + 1] and moving toward the rising slope. |
| D10 | Single Element in a Sorted Array | `O(log n)` | `O(1)` | Binary search on even indices comparing adjacent pairs to detect parity flip |
| D11 | Search a 2D Matrix | `O(log(mn))` | `O(1)` | Flatten 2D coordinates to 1D index range [0, m*n - 1] and binary search |
| D12 | Search a 2D Matrix II | `O(m + n)` | `O(1)` | Staircase search from top-right corner eliminating a row or column per step |
| D13 | Find K Closest Elements | `O(log(n - k) + k)` | `O(1) auxiliary` | Binary search the k-element window left bound in [0, n - k] comparing endpoints without abs |
| D14 | Time Based Key-Value Store | `set O(1) amortized, get O(log n)` | `O(N * L)` | Hash map of key to sorted (timestamp, value) vector with upper-bound binary search in get |
| D15 | Koko Eating Bananas | `O(n log M)` | `O(1)` | Binary search minimum eating speed in [1, max(piles)] using ceiling division feasibility check |
| D16 | Capacity To Ship Packages Within D Days | `O(n log S)` | `O(1)` | Binary search ship capacity in [max(weights), sum(weights)] with greedy day-counting check |
| D17 | Minimum Number of Days to Make m Bouquets | `O(n log D)` | `O(1)` | Binary search wait days in [min(bloomDay), max(bloomDay)] with greedy adjacent bouquet counter |
| D18 | Kth Smallest Element in a Sorted Matrix | `O(n log(M - m))` | `O(1)` | Binary search value range [matrix[0][0], matrix[n-1][n-1]] with O(n) staircase count <= mid |
| D19 | Split Array Largest Sum | `O(n log S)` | `O(1)` | Binary search maximum subarray sum in [max(nums), sum(nums)] with greedy subarray partitioning |
| D20 | Median of Two Sorted Arrays | `O(log(min(m, n)))` | `O(1)` | Binary search on the smaller array partition to balance left and right halves. |
| D21 | Find in Mountain Array | `O(log n)` | `O(1)` | Find peak via binary search, then binary search ascending left half and descending right half. |
| E01 | Roman to Integer | `O(n)` | `O(1)` | Subtract current numeral if smaller than next numeral, otherwise add it. |
| E02 | Longest Common Prefix | `O(S)` | `O(1)` | Vertical scan comparing each column across all strings until mismatch or end. |
| E03 | Find the Index of the First Occurrence in a String | `O(n + m)` | `O(m)` | Build KMP LPS array for needle and scan haystack with failure fallbacks. |
| E04 | Repeated Substring Pattern | `O(n)` | `O(n)` | Compute KMP LPS array and check if lps[n-1] > 0 and n % (n - lps[n-1]) == 0. |
| E05 | Palindromic Substrings | `O(n)` | `O(n)` | Use Manacher's algorithm on #-padded string and sum (p[i] + 1) / 2. |
| E06 | Longest Palindromic Substring | `O(n)` | `O(n)` | Use Manacher's algorithm to find maximum radius p[i] and extract substring. |
| E07 | Reverse Words in a String | `O(n)` | `O(1)` | Reverse entire string, collapse spaces and reverse each word in-place. |
| E08 | String to Integer (atoi) | `O(n)` | `O(1)` | Skip spaces, read optional sign, accumulate digits with pre-multiplication overflow clamping. |
| E09 | Zigzag Conversion | `O(n)` | `O(n)` | Simulate row index traversal with numRows string buckets and concatenate rows. |
| E10 | Implement Trie (Prefix Tree) | `O(L) per operation` | `O(N * 26)` | Arena-based Trie with 26-char transitions and isEnd flag for O(L) insert/search/prefix. |
| E11 | Design Add and Search Words Data Structure | `O(L) addWord, O(26^d * L) search` | `O(N * 26)` | Trie for addWord combined with pruned DFS branching over active children for '.' wildcards. |
| E12 | Maximum XOR of Two Numbers in an Array | `O(n log M)` | `O(n log M)` | Binary Trie over bits MSB..0 greedily selecting opposite bit at each level. |
| E13 | Text Justification | `O(n)` | `O(L * maxWidth)` | Greedy two-pointer line grouping with integer div/mod space distribution and left-justified last/single-word lines. |
| E14 | Shortest Palindrome | `O(n)` | `O(n)` | Compute KMP lps on s + '#' + reverse(s) to find longest palindromic prefix in O(n). |
| E15 | Sum of Scores of Built Strings | `O(n)` | `O(n)` | Compute Z-array of s in O(n) and sum z[i] for i=1..n-1 plus n in long long. |
| E16 | Longest Duplicate Substring | `O(n log n) expected` | `O(n)` | Binary search on substring length paired with double Rabin-Karp rolling hash and exact verification. |
| E17 | Word Search II | `O(sum(L) + M * N * 3^(L-1))` | `O(sum(L))` | Build Trie with remaining-word subtree counts and run pruned grid DFS from each cell. |
| E18 | Distinct Substrings (CSES 2105) | `O(n log n)` | `O(n)` | Build Suffix Array in O(n log n) and Kasai LCP array in O(n); answer is n(n+1)/2 - sum(LCP). |
| F01 | Reverse Linked List | `O(n)` | `O(1)` | Maintain prev, curr, and nextTemp pointers to reverse each node's next link in-place in one pass. |
| F02 | Merge Two Sorted Lists | `O(n + m)` | `O(1)` | Use a stack-allocated dummy head and tail pointer, always appending the smaller front node and attaching the remaining tail. |
| F03 | Middle of the Linked List | `O(n)` | `O(1)` | Advance slow by 1 and fast by 2 while fast and fast->next are non-null; slow lands on the middle node. |
| F04 | Remove Duplicates from Sorted List | `O(n)` | `O(1)` | Scan with curr; if curr->val == curr->next->val, bypass curr->next, otherwise advance curr. |
| F05 | Linked List Cycle | `O(n)` | `O(1)` | Move slow by 1 and fast by 2; if they meet there is a cycle, if fast reaches nullptr there is none. |
| F06 | Palindrome Linked List | `O(n)` | `O(1)` | Find the end of the first half via fast/slow pointers, reverse the second half, compare both halves, and restore. |
| F07 | Intersection of Two Linked Lists | `O(n + m)` | `O(1)` | Traverse both lists with pA and pB, switching each to the other's head upon hitting nullptr so they meet at the intersection or nullptr. |
| F08 | Remove Nth Node From End of List | `O(n)` | `O(1)` | Use a dummy node and advance fast n+1 steps ahead of slow, then move both until fast is nullptr and bypass slow->next. |
| F09 | Linked List Cycle II | `O(n)` | `O(1)` | Detect meeting point with slow/fast pointers, then reset a pointer to head and advance both by 1 until they meet at the cycle start. |
| F10 | Add Two Numbers | `O(max(n, m))` | `O(max(n, m))` | Use a dummy head and iterate while l1, l2, or carry is non-zero, creating new nodes for sum % 10 and updating carry = sum / 10. |
| F11 | Reverse Linked List II | `O(n)` | `O(1)` | Dummy node + one-pass head-insertion reversal of [left, right] |
| F12 | Reorder List | `O(n)` | `O(1)` | Find middle with slow/fast, reverse second half, interleave halves |
| F13 | Sort List | `O(n log n)` | `O(1)` | Bottom-up iterative merge sort doubling run size from 1 to n |
| F14 | Copy List with Random Pointer | `O(n)` | `O(1)` | Interleave copies after originals, wire random pointers, unweave lists |
| F15 | Merge k Sorted Lists | `O(N log k)` | `O(1)` | Bottom-up pairwise divide-and-conquer merging of k sorted lists |
| F16 | Reverse Nodes in k-Group | `O(n)` | `O(1)` | Check k nodes ahead, reverse group with prev=groupNext, reconnect |
| G01 | Valid Parentheses | `O(n)` | `O(n)` | Push opening brackets on stack and match each closer with stack top |
| G02 | Implement Queue using Stacks | `O(1) amortized` | `O(n)` | Two stacks (inStack/outStack) transferring lazily only when outStack is empty |
| G03 | Implement Stack using Queues | `O(n) push, O(1) pop/top` | `O(n)` | Single queue rotating previous elements behind newly pushed element |
| G04 | Next Greater Element I | `O(n1 + n2)` | `O(n2)` | Monotonic decreasing stack over nums2 populating next-greater map for nums1 queries |
| G05 | Min Stack | `O(1) per op` | `O(n)` | Store {val, runningMin} pairs on a single stack for O(1) getMin without overflow risk. |
| G06 | Next Greater Element II | `O(n)` | `O(n)` | Monotonic decreasing stack of indices over a 2n virtual circular traversal using i % n. |
| G07 | Daily Temperatures | `O(n)` | `O(n)` | Monotonic decreasing stack of day indices; pop and record i - prevDay when a warmer day arrives. |
| G08 | Online Stock Span | `O(1) amortized per call` | `O(n)` | Streaming monotonic decreasing stack of {price, span} pairs, absorbing popped spans. |
| G09 | Asteroid Collision | `O(n)` | `O(n)` | Simulate collisions with a stack, resolving only (+, -) pairs when incoming asteroid moves left. |
| G10 | Evaluate Reverse Polish Notation | `O(n)` | `O(n)` | Evaluate postfix tokens left-to-right using a long long operand stack. |
| G11 | Basic Calculator II | `O(n)` | `O(1)` | Single-pass evaluation tracking running result and lastNum to handle * and / precedence in O(1) space. |
| G12 | Decode String | `O(L)` | `O(L)` | Maintain a stack of {prevStr, repeatCount} pairs for nested bracket scopes. |
| G13 | Remove K Digits | `O(n)` | `O(n)` | Greedy monotonic non-decreasing stack on a string, skipping leading zeros and trimming leftover k. |
| G14 | Sum of Subarray Minimums | `O(n)` | `O(n)` | Contribution counting via a single-pass monotonic increasing stack with a sentinel at n. |
| G15 | Design Circular Queue | `O(1) per op` | `O(k)` | Fixed-size ring buffer tracking head index, current count, and capacity with modulo indexing. |
| G16 | Largest Rectangle in Histogram | `O(n)` | `O(n)` | Monotonic increasing stack of indices with a 0-height sentinel at i = n to flush remaining bars. |
| G17 | Maximal Rectangle | `O(rows * cols)` | `O(cols)` | Build row-by-row histogram heights of consecutive '1's and run the monotonic stack histogram solver. |
| G18 | Basic Calculator | `O(n)` | `O(n)` | Single pass tracking running result, sign, and number, pushing (result, sign) onto a stack on '('. |
| G19 | Longest Valid Parentheses | `O(n)` | `O(1)` | Two-pass left-to-right and right-to-left paren counters resetting when unmatched closers/openers exceed. |
| H01 | Fibonacci Number | `O(n)` | `O(1)` | Bottom-up iterative DP with two rolling variables (prev2, prev1). |
| H02 | Power of Three | `O(1)` | `O(1)` | Check n > 0 and 3^19 (1162261467) % n == 0 using primality of 3 in 32-bit signed int range. |
| H03 | Sum of All Subset XOR Totals | `O(n)` | `O(1)` | Bitwise OR of all elements multiplied by 2^(n - 1) via bit-symmetry across subsets. |
| H04 | Subsets | `O(n * 2^n)` | `O(n) auxiliary` | Start-indexed backtracking (choose/explore/unchoose), recording a copy of path at each node. |
| H05 | Subsets II | `O(n * 2^n)` | `O(n) auxiliary` | Sort nums and backtrack with start index, skipping same-level duplicates (i > start && nums[i] == nums[i-1]). |
| H06 | Combinations | `O(k * C(n, k))` | `O(k) auxiliary, O(k * C(n, k)) total` | Forward-only backtracking with remaining-elements upper bound pruning (n - needed + 1). |
| H07 | Combination Sum | `O(N^(T/M + 1))` | `O(T / M) auxiliary` | Sort candidates, then backtrack with forward-only index i (reusable) and early break when candidate > remaining. |
| H08 | Combination Sum II | `O(2^N * N)` | `O(N) auxiliary, O(2^N * N) total` | Sort candidates, backtrack with i + 1, skip same-level duplicates (i > start && candidates[i] == candidates[i - 1]), and break when candidate > remaining. |
| H09 | Permutations | `O(n! * n)` | `O(n) auxiliary, O(n! * n) total` | Backtrack over all indices 0..n-1 using a used[] boolean array to track elements in the current permutation. |
| H10 | Permutations II | `O(n! * n)` | `O(n) auxiliary, O(n! * n) total` | Sort nums and backtrack with used[] array, skipping i > 0 && nums[i] == nums[i - 1] && !used[i - 1] to prune same-level duplicates. |
| H11 | Letter Combinations of a Phone Number | `O(4^N * N)` | `O(N) auxiliary, O(4^N * N) total` | Index-driven choose-explore-unchoose backtracking over a constexpr keypad mapping. |
| H12 | Generate Parentheses | `O(4^n / sqrt(n))` | `O(n) auxiliary, O(4^n / sqrt(n)) total` | Backtrack with openCount < n and closeCount < openCount pruning so only valid prefixes are explored. |
| H13 | Palindrome Partitioning | `O(n * 2^n)` | `O(n^2) auxiliary, O(n * 2^n) total` | Precompute O(n^2) palindrome DP table, then backtrack over valid palindrome prefixes from start to n-1. |
| H14 | Word Search | `O(m * n * 3^L)` | `O(L) auxiliary, O(m*n + L) total` | Frequency and rarest-end word reversal pruning followed by 4-directional DFS with in-place '#' mark/unmark. |
| H15 | Partition to K Equal Sum Subsets | `O(n * 2^n)` | `O(2^n)` | Sort descending, prune empty-subset failures and same-level duplicates, and memoize failed bitmasks at subset boundaries. |
| H16 | Sort an Array | `O(n log n)` | `O(n)` | Top-down Merge Sort with a single pre-allocated temporary buffer and an already-sorted early-exit check. |
| H17 | N-Queens | `O(n!)` | `O(n) auxiliary` | Row-by-row backtracking with O(1) boolean arrays tracking occupied columns, main diagonals, and anti-diagonals. |
| H18 | Sudoku Solver | `Exponential (O(9^E) worst-case, fast with MRV)` | `O(1)` | Backtracking with 9-bit row/column/box constraint masks and Minimum Remaining Values (MRV) cell selection. |
| H19 | Expression Add Operators | `O(4^n * n)` | `O(n) auxiliary` | Backtracking with running evaluated value and prevOperand tracking for O(1) multiplication precedence, plus leading-zero pruning. |
| H20 | Reverse Pairs | `O(n log n)` | `O(n)` | Merge Sort with a linear two-pointer pass before each merge to count nums[i] > 2LL * nums[j] across halves. |
| I01 | Maximum Depth of Binary Tree | `O(n)` | `O(h)` | Bottom-up recursion returning 1 + max(maxDepth(left), maxDepth(right)) with 0 for nullptr. |
| I02 | Invert Binary Tree | `O(n)` | `O(h)` | Recursive DFS swapping left and right child pointers at each non-null node and recursing on both subtrees. |
| I03 | Same Tree | `O(min(n_p, n_q))` | `O(min(h_p, h_q))` | Parallel recursive DFS checking null-symmetry, node values, and both left/right subtrees simultaneously. |
| I04 | Symmetric Tree | `O(n)` | `O(h)` | Parallel mirror recursion comparing (left->left, right->right) and (left->right, right->left). |
| I05 | Binary Tree Inorder Traversal | `O(n)` | `O(h) auxiliary` | Iterative explicit-stack inorder traversal: push left spine, pop and record value, then move to right child. |
| I06 | Diameter of Binary Tree | `O(n)` | `O(h)` | Return subtree height from DFS while updating global maxDiameter with leftHeight + rightHeight at each node. |
| I07 | Balanced Binary Tree | `O(n)` | `O(h)` | Bottom-up post-order DFS returning subtree height or -1 as an unbalanced sentinel. |
| I08 | Path Sum | `O(n)` | `O(h)` | Pass remaining targetSum down in DFS and verify remaining == 0 at leaf nodes. |
| I09 | Binary Tree Level Order Traversal | `O(n)` | `O(n)` | BFS queue with a per-level loop over the snapshotted queue size. |
| I10 | Binary Tree Zigzag Level Order Traversal | `O(n)` | `O(n)` | BFS level-order traversal with a leftToRight flag to place values at forward or mirrored indices. |
| I11 | Binary Tree Right Side View | `O(n)` | `O(n)` | BFS level-order traversal collecting the last node of each level. |
| I12 | Path Sum II | `O(n^2) worst case` | `O(h) auxiliary, O(n^2) output` | DFS backtracking with a mutable path vector and remaining sum check at leaves. |
| I13 | Path Sum III | `O(n)` | `O(h)` | DFS with prefix sum frequency hash map and backtracking cleanup. |
| I14 | Lowest Common Ancestor of a Binary Tree | `O(n)` | `O(h)` | Post-order DFS returning current node if both left and right calls return non-null. |
| I15 | Lowest Common Ancestor of a BST | `O(h)` | `O(1)` | Iterative BST walk using value comparisons until p and q split or match current node. |
| I16 | Validate Binary Search Tree | `O(n)` | `O(h)` | Top-down DFS passing strict (low, high) long long bounds down the tree. |
| I17 | Kth Smallest Element in a BST | `O(h + k)` | `O(h)` | Inorder traversal with a visit counter and early exit once k nodes are visited. |
| I18 | Delete Node in a BST | `O(h)` | `O(h)` | BST search followed by 0/1/2-child deletion using inorder successor for the 2-child case. |
| I19 | Construct Binary Tree from Preorder and Inorder Traversal | `O(n)` | `O(n)` | Pick root from preorder, split inorder via an O(1) index hash map, and recurse on index ranges. |
| I20 | Flatten Binary Tree to Linked List | `O(n)` | `O(1)` | Morris-style threading linking rightmost node of left subtree to right child in O(1) space. |
| I21 | House Robber III | `O(n)` | `O(h)` | Bottom-up Tree DP returning {rob, skip} state pairs per node. |
| I22 | Recover Binary Search Tree | `O(n)` | `O(1)` | Morris inorder traversal in O(1) space to detect the 1 or 2 inversions and swap the misplaced pair. |
| I23 | Binary Tree Maximum Path Sum | `O(n)` | `O(h)` | Postorder Tree DP clamping negative child gains to 0, updating global peak sum and returning single-branch gain. |
| I24 | Serialize and Deserialize Binary Tree | `O(n)` | `O(n)` | Preorder traversal with '#' null markers and space delimiters using string streams. |
| I25 | Vertical Order Traversal of a Binary Tree | `O(n log n)` | `O(n)` | DFS assigning (row, col) coordinates grouped in a sorted map by col and sorted by (row, val). |
| I26 | Binary Tree Cameras | `O(n)` | `O(h)` | Bottom-up post-order 3-state greedy DFS (uncovered, has camera, covered) placing cameras only when a child is uncovered. |
| J01 | Last Stone Weight | `O(n log n)` | `O(n)` | Max-heap simulation repeatedly smashing the two heaviest stones and pushing their positive difference. |
| J02 | Kth Largest Element in a Stream | `O(n log k) init, O(log k) add` | `O(k)` | Size-k min-heap storing the k largest elements seen in the stream; root is the kth largest. |
| J03 | Relative Ranks | `O(n log n)` | `O(n)` | Max-heap of (score, index) pairs popping athletes in descending score order to assign medals and ranks. |
| J04 | Kth Largest Element in an Array | `O(n log k)` | `O(k)` | Size-k min-heap maintaining the k largest elements; evict root when a larger element arrives. |
| J05 | Top K Frequent Elements | `O(n)` | `O(n)` | Frequency hash map combined with bucket sort indexed by frequency from n down to 1. |
| J06 | Top K Frequent Words | `O(n log k)` | `O(n)` | Frequency map with a size-k min-heap using a custom comparator (lowest freq, then lexicographically largest at top). |
| J07 | K Closest Points to Origin | `O(n log k)` | `O(k)` | Size-k max-heap keyed by squared Euclidean distance to keep the k closest points. |
| J08 | Reorganize String | `O(n)` | `O(1)` | Max-heap of (count, char) greedily placing the most frequent character while holding out the previous character for one step. |
| J09 | Task Scheduler | `O(N)` | `O(1)` | Greedy frame formula max(tasks.size(), (maxFreq - 1) * (n + 1) + countMax) based on the most frequent tasks. |
| J10 | Meeting Rooms II | `O(n log n)` | `O(n)` | Sort intervals by start time and use a min-heap of end times to reuse the earliest-freeing room. |
| J11 | Find K Pairs with Smallest Sums | `O(k log min(n1, k))` | `O(min(n1, k))` | Seed a min-heap with (nums1[i]+nums2[0], i, 0) for i < min(n1, k) and expand k times along nums2. |
| J12 | Find Median from Data Stream | `O(log n) addNum, O(1) findMedian` | `O(n)` | Maintain a max-heap for the lower half and a min-heap for the upper half balanced within 1 element. |
| J13 | Sliding Window Median | `O(n log n)` | `O(n)` | Two balanced heaps (max-heap + min-heap) with lazy deletion using an unordered_map and logical size tracking. |
| J14 | IPO | `O((n + k) log n)` | `O(n)` | Sort projects by required capital ascending and use a max-heap of profits for all currently affordable projects. |
| J15 | Course Schedule III | `O(n log n)` | `O(n)` | Sort courses by deadline ascending; use a max-heap of durations to evict the longest course when over deadline. |
| K01 | Assign Cookies | `O(n log n + m log m)` | `O(log n + log m)` | Sort greed factors and cookie sizes ascending, then greedily match with two pointers. |
| K02 | Lemonade Change | `O(n)` | `O(1)` | Track counts of $5 and $10 bills; prefer giving 10 + 5 over 5 + 5 + 5 when making change for $20. |
| K03 | Maximum Units on a Truck | `O(n log n)` | `O(log n)` | Sort boxTypes by units per box descending and greedily load boxes up to truckSize. |
| K04 | Best Time to Buy and Sell Stock II | `O(n)` | `O(1)` | Accumulate every positive adjacent price difference prices[i] - prices[i - 1]. |
| K05 | Jump Game | `O(n)` | `O(1)` | Single-pass greedy tracking farthest reachable index maxReach; return false if i > maxReach, true once maxReach >= n - 1. |
| K06 | Jump Game II | `O(n)` | `O(1)` | Implicit BFS layers tracking currentEnd and farthest; increment jumps and advance currentEnd = farthest whenever i == currentEnd. |
| K07 | Gas Station | `O(n)` | `O(1)` | Track totalTank and currTank; whenever currTank < 0, reset start = i + 1 and currTank = 0. Return start if totalTank >= 0 else -1. |
| K08 | Non-overlapping Intervals | `O(n log n)` | `O(log n)` | Sort intervals by end time ascending, greedily count maximum compatible intervals (start >= prevEnd), return n - kept. |
| K09 | Minimum Number of Arrows to Burst Balloons | `O(n log n)` | `O(log n)` | Sort balloons by x_end ascending (using < to avoid overflow); shoot at arrowPos = x_end and start a new arrow whenever x_start > arrowPos. |
| K10 | Partition Labels | `O(n)` | `O(1)` | Precompute last occurrence of each character; scan left-to-right extending partition end = max(end, last[s[i]]) and cut whenever i == end. |
| K11 | Hand of Straights | `O(n log n)` | `O(n)` | Count card frequencies in a sorted std::map; repeatedly take the smallest remaining card and decrement need copies of [start .. start + groupSize - 1]. |
| K12 | Queue Reconstruction by Height | `O(n^2)` | `O(log n)` | Sort people by height descending then k ascending, and insert each person at index k into the result vector. |
| K13 | Minimum Platforms | `O(n log n)` | `O(log n)` | Sort arrival and departure arrays independently and sweep with two pointers, incrementing platforms when arr[i] <= dep[j] and tracking the maximum. |
| K14 | Fractional Knapsack | `O(n log n)` | `O(n)` | Sort item indices by value/weight ratio descending using exact long long cross-multiplication; greedily take full items and a fraction of the last fitting item. |
| K15 | Job Sequencing Problem | `O(n log n)` | `O(n)` | Sort jobs by deadline ascending and use a min-heap to greedily keep the highest-profit schedulable subset. |
| K16 | Candy | `O(n)` | `O(n)` | Two-pass greedy (left-to-right then right-to-left with max) to satisfy both neighbor rating constraints. |
| K17 | Huffman Encoding | `O(N log N)` | `O(N)` | Repeatedly merge the two lowest-frequency nodes in a min-heap and collect codes via preorder traversal. |
| L01 | Flood Fill | `O(m * n)` | `O(m * n)` | 4-directional grid DFS from (sr, sc) recoloring connected pixels of the original color in-place. |
| L02 | Find if Path Exists in Graph | `O(V + E)` | `O(V + E)` | Build undirected adjacency list and run BFS from source, marking visited when enqueuing. |
| L03 | Keys and Rooms | `O(V + E)` | `O(V)` | Run DFS starting from room 0 with a visited array and check if all n rooms are visited. |
| L04 | Number of Islands | `O(m * n)` | `O(min(m, n))` | Scan grid and launch iterative BFS from each unvisited '1', sinking connected land cells and counting launches. |
| L05 | Max Area of Island | `O(m * n)` | `O(m * n)` | Run 4-directional DFS from each unvisited 1 to compute component size and track the maximum area. |
| L06 | Clone Graph | `O(V + E)` | `O(V)` | DFS with an old-to-new Node* hash map, inserting each clone before recursing on neighbors to handle cycles. |
| L07 | Rotting Oranges | `O(m * n)` | `O(m * n)` | Multi-source BFS pushing all initially rotten oranges at minute 0 and tracking remaining fresh count. |
| L08 | 01 Matrix | `O(m*n)` | `O(m*n)` | Multi-source BFS starting simultaneously from all 0 cells at distance 0. |
| L09 | Pacific Atlantic Water Flow | `O(m*n)` | `O(m*n)` | Reverse multi-source BFS uphill from Pacific and Atlantic borders and intersect reachable cells. |
| L10 | Shortest Path in Binary Matrix | `O(n^2)` | `O(n^2)` | 8-directional level-order BFS from (0,0) to (n-1,n-1) marking visited cells in place. |
| L11 | Course Schedule | `O(V+E)` | `O(V+E)` | 3-color DFS on the directed prerequisite graph to detect any back-edge cycle. |
| L12 | Course Schedule II | `O(V+E)` | `O(V+E)` | Kahn's BFS topological sort using in-degree counts; return empty if fewer than V nodes are processed. |
| L13 | Is Graph Bipartite? | `O(V+E)` | `O(V+E)` | BFS 2-coloring across all connected components; any same-color edge indicates a non-bipartite graph. |
| L14 | Number of Provinces | `O(n^2)` | `O(n)` | Launch DFS from every unvisited node in the adjacency matrix and count connected components. |
| L15 | Redundant Connection | `O(n * alpha(n))` | `O(n)` | Union-Find with path compression and union by size; return the first edge whose endpoints already share a root. |
| L16 | Accounts Merge | `O(M * L * alpha(N) + M log M * L)` | `O(M * L)` | Map each email to its first account index, union accounts sharing any email via DSU, then group and sort emails per component. |
| L17 | Network Delay Time | `O((V+E) log V)` | `O(V+E)` | Dijkstra's algorithm with a min-heap of (dist, node), skipping stale entries, and taking the max shortest distance. |
| L18 | Path With Minimum Effort | `O(R * C * log(R * C))` | `O(R * C)` | Modified Dijkstra on grid with min-heap tracking max edge effort. |
| L19 | Cheapest Flights Within K Stops | `O(k * E)` | `O(V)` | Run k+1 Bellman-Ford relaxation passes using previous iteration's dist array. |
| L20 | Find the City With the Smallest Number of Neighbors at a Threshold Distance | `O(V^3)` | `O(V^2)` | Floyd-Warshall all-pairs shortest paths then count neighbors within threshold. |
| L21 | Min Cost to Connect All Points | `O(V^2)` | `O(V)` | Dense Prim's MST algorithm on complete Manhattan-distance graph. |
| L22 | Word Ladder | `O(N * L^2)` | `O(N * L)` | Bidirectional BFS over implicit 1-char mutation graph. |
| L23 | Alien Dictionary | `O(C)` | `O(U^2)` | Extract character edges from adjacent words and run Kahn's topological sort. |
| L24 | Making A Large Island | `O(n^2 * alpha(n^2))` | `O(n^2)` | Union adjacent 1s with DSU, then evaluate flipping each 0 by summing distinct neighbor component sizes. |
| L25 | Critical Connections in a Network | `O(V + E)` | `O(V + E)` | Tarjan's DFS computing discovery and low-link values to identify bridges. |
| L26 | Minimum Obstacle Removal to Reach Corner | `O(m * n)` | `O(m * n)` | 0-1 BFS on grid with deque. |
| L27 | Reconstruct Itinerary | `O(E log E)` | `O(E)` | Hierholzer's algorithm using min-heaps per airport and post-order reversal. |
| L28 | Longest Increasing Path in a Matrix | `O(m * n)` | `O(m * n)` | Memoized DFS on DAG formed by strictly increasing grid neighbors |
| L29 | Flight Routes Check (CSES 1682) | `O(n + m)` | `O(n + m)` | Check reachability from node 1 in both G and reversed graph G^T using iterative BFS |
| M01 | Climbing Stairs | `O(n)` | `O(1)` | Space-optimized 1D DP with two rolling variables (dp[i] = dp[i-1] + dp[i-2]) |
| M02 | Min Cost Climbing Stairs | `O(n)` | `O(1)` | Space-optimized 1D DP tracking min cost to reach each step |
| M03 | N-th Tribonacci Number | `O(n)` | `O(1)` | Space-optimized 1D DP using three rolling variables for T_n |
| M04 | House Robber | `O(n)` | `O(1)` | Space-optimized 1D take/skip DP: max(prev1, prev2 + nums[i]) |
| M05 | House Robber II | `O(n)` | `O(1)` | Split circular array into two linear ranges [0..n-2] and [1..n-1] and take max |
| M06 | Decode Ways | `O(n)` | `O(1)` | Space-optimized 1D DP summing valid 1-char ('1'-'9') and 2-char ('10'-'26') transitions |
| M07 | Unique Paths | `O(m * n)` | `O(min(m, n))` | 1D rolling-row Grid DP accumulating top + left paths in O(min(m, n)) space |
| M08 | Unique Paths II | `O(m * n)` | `O(n)` | 1D rolling-row Grid DP using long long and resetting obstacle cells to 0 |
| M09 | Minimum Path Sum | `O(m * n)` | `O(n)` | 1D space-optimized Grid DP computing min path sum row by row from top and left neighbors |
| M10 | Triangle | `O(n^2)` | `O(n)` | Bottom-up 1D DP starting from the last row and folding upward in O(n) space |
| M11 | Maximal Square | `O(m * n)` | `O(n)` | 1D DP with prevDiag tracking min(top, left, top-left) + 1 for maximal all-1s square side length |
| M12 | Coin Change | `O(n * amount)` | `O(amount)` | 1D Unbounded Knapsack DP iterating amount upward with INF = amount + 1 |
| M13 | Coin Change II | `O(n * amount)` | `O(amount)` | 1D Unbounded Knapsack counting combinations with coins in outer loop and amount iterated upward |
| M14 | Perfect Squares | `O(n * sqrt(n))` | `O(n)` | Unbounded Knapsack / Coin Change DP where coin denominations are perfect squares i*i <= n |
| M15 | Partition Equal Subset Sum | `O(n * target)` | `O(target)` | Parity check followed by 1D 0/1 Subset Sum boolean DP iterating capacity downward |
| M16 | Target Sum | `O(n * subsetTarget)` | `O(subsetTarget)` | Algebraic reduction to 0/1 Subset Sum count for (totalSum + target) / 2 iterating downward |
| M17 | Ones and Zeroes | `O(L * m * n + total_chars)` | `O(m * n)` | 2D 0/1 Knapsack DP iterating both zero and one capacities downward |
| M18 | Longest Increasing Subsequence | `O(n log n)` | `O(n)` | Patience sorting tails array with std::lower_bound binary search for strictly increasing LIS |
| M19 | Longest Common Subsequence | `O(m * n)` | `O(min(m, n))` | Space-optimized 1D DP over prefixes with prev_diag tracking LCS(i-1, j-1). |
| M20 | Longest Palindromic Subsequence | `O(n^2)` | `O(n)` | Space-optimized 1D interval DP iterating i backwards and j forwards with prev_diag. |
| M21 | Edit Distance | `O(m * n)` | `O(min(m, n))` | Space-optimized 1D Levenshtein DP over the shorter string using prev_diag. |
| M22 | Interleaving String | `O(m * n)` | `O(min(m, n))` | Length check followed by 1D rolling boolean DP over the shorter string. |
| M23 | Word Break | `O(D * L + n * L^2)` | `O(n + D)` | Prefix partition DP with unordered_set<string_view> and max_len pruning. |
| M24 | Unique Binary Search Trees | `O(n)` | `O(1)` | Iterative Catalan number recurrence using 64-bit arithmetic to avoid overflow. |
| M25 | Best Time to Buy and Sell Stock with Cooldown | `O(n)` | `O(1)` | 3-state (hold, sold, rest) finite state-machine DP in O(1) space. |
| M26 | Best Time to Buy and Sell Stock with Transaction Fee | `O(n)` | `O(1)` | 2-state (hold, cash) state-machine DP in O(1) space with 64-bit accumulators. |
| M27 | Minimum Number of Work Sessions to Finish the Tasks | `O(n * 2^n)` | `O(2^n)` | Bitmask DP over 2^n subsets minimizing {sessions_used, current_session_time}. |
| M28 | Russian Doll Envelopes | `O(n log n)` | `O(n)` | Sort by (width asc, height desc) and compute strictly increasing LIS with lower_bound. |
| M29 | Distinct Subsequences | `O(m*n)` | `O(n)` | 1D space-optimized prefix DP iterating target index backwards |
| M30 | Palindrome Partitioning II | `O(n^2)` | `O(n)` | Expand around centers integrated with 1D partition DP |
| M31 | Burst Balloons | `O(n^3)` | `O(n^2)` | Interval DP over increasing lengths choosing last balloon to burst |
| M32 | Regular Expression Matching | `O(m*n)` | `O(n)` | Rolling 1D prefix DP with 0-or-more '*' transitions |
| M33 | Best Time to Buy and Sell Stock III | `O(n)` | `O(1)` | Constant-space 4-state DP tracking two sequential transactions |
| M34 | Best Time to Buy and Sell Stock IV | `O(n * min(k, n))` | `O(min(k, n))` | State-machine DP over k transactions with greedy shortcut for k >= n/2 |
| M35 | Dungeon Game | `O(m*n)` | `O(n)` | Reverse-direction 1D Grid DP from destination to start |
| M36 | Shortest Path Visiting All Nodes | `O(2^n * n^2)` | `O(n * 2^n)` | Multi-source BFS over (node, visited_mask) states |
| M37 | Numbers At Most N Given Digit Set | `O(D * log10(n))` | `O(log10(n))` | Sum shorter-length combinations plus left-to-right tight-bound Digit DP |
| M38 | Number of Digit One | `O(log10(n))` | `O(1)` | Position-wise counting of digit 1 at each decimal place |
| M39 | Hamiltonian Flights (CSES 1690) | `O(2^n * n^2)` | `O(2^n * n)` | Bitmask DP over visited city subsets and current city with parallel-edge compression and start/end pruning. |
| N01 | Number of 1 Bits | `O(set bits)` | `O(1)` | Brian Kernighan's algorithm: repeatedly clear the lowest set bit via n &= (n - 1). |
| N02 | Power of Two | `O(1)` | `O(1)` | Check n > 0 and (n & (n - 1)) == 0 to verify exactly one bit is set. |
| N03 | Counting Bits | `O(n)` | `O(n)` | 1D DP on bits using ans[i] = ans[i & (i - 1)] + 1. |
| N04 | Reverse Bits | `O(1)` | `O(1)` | Shift-and-mask loop over all 32 bits using uint32_t. |
| N05 | Single Number | `O(n)` | `O(1)` | XOR all elements so paired numbers cancel out, leaving the unique element. |
| N06 | Single Number II | `O(n)` | `O(1)` | Count set bits at each of the 32 bit positions modulo 3 using unsigned shifts. |
| N07 | Single Number III | `O(n)` | `O(1)` | XOR all elements, isolate lowest differing bit safely in uint32_t, and partition into two XOR groups. |
| N08 | Sum of Two Integers | `O(1)` | `O(1)` | Iterative XOR sum and uint32_t shifted AND carry until carry becomes 0. |
| N09 | Bitwise AND of Numbers Range | `O(log n)` | `O(1)` | Clear the lowest set bit of right via right &= (right - 1) while left < right to find the common binary prefix. |
| N10 | Divide Two Integers | `O(1)` | `O(1)` | Binary long division via shift-and-subtract from bit 31 down to 0 |
| N11 | Maximum Product of Word Lengths | `O(N * L + N^2)` | `O(N)` | Encode each word as a 26-bit character mask and check pairs with (mask[i] & mask[j]) == 0 |
| N12 | Maximum XOR With an Element From Array | `O(N log N + Q log Q + (N + Q) * 30)` | `O(N * 30 + Q)` | Sort nums and queries by m_i, incrementally insert into a Binary Trie, and greedily query max XOR |
| N13 | Smallest Sufficient Team | `O(P * 2^M)` | `O(2^M + P + M)` | 0/1 Bitmask DP over skill subsets (m <= 16) with parent pointers for team reconstruction |
| O01 | Palindrome Number | `O(log10(x))` | `O(1)` | Reverse the second half of the digits until x <= reversedHalf and compare halves |
| O02 | Fizz Buzz | `O(n)` | `O(1) auxiliary` | Iterate 1..n and concatenate Fizz/Buzz on modulo 3 and 5, else to_string(i) |
| O03 | Plus One | `O(n)` | `O(1) auxiliary (O(n) if all 9s)` | Propagate carry right-to-left, returning early at the first digit < 9 |
| O04 | Greatest Common Divisor of Strings | `O(N + M)` | `O(N + M)` | Verify str1 + str2 == str2 + str1, then return prefix of length gcd(\|str1\|, \|str2\|) |
| O05 | Ugly Number | `O(log n)` | `O(1)` | Strip all factors of 2, 3, and 5 from positive n and check if remainder equals 1 |
| O06 | Pascal's Triangle | `O(numRows^2)` | `O(1) auxiliary` | Construct each row from the previous row using triangle[i][j] = triangle[i-1][j-1] + triangle[i-1][j] |
| O07 | Nim Game | `O(1)` | `O(1)` | Return n % 4 != 0 based on P-position/N-position invariant |
| O08 | Count Primes | `O(n log log n)` | `O(n)` | Sieve of Eratosthenes marking multiples starting at p^2 using uint8_t array |
| O09 | Reverse Integer | `O(log10 \|x\|)` | `O(1)` | Digit-by-digit reversal with pre-operation INT_MAX/10 and INT_MIN/10 overflow checks |
| O10 | Pow(x, n) | `O(log \|n\|)` | `O(1)` | Iterative binary exponentiation using long long exponent to handle INT_MIN |
| O11 | Factorial Trailing Zeroes | `O(log5 n)` | `O(1)` | Legendre's formula: repeatedly divide n by 5 and accumulate quotients |
| O12 | Super Pow | `O(\|b\|)` | `O(1)` | Horner-style digit-by-digit modular exponentiation modulo 1337 |
| O13 | Stone Game | `O(1)` | `O(1)` | Even/odd index parity strategy guarantees Alice can always win |
| O14 | Rectangle Area | `O(1)` | `O(1)` | Inclusion-exclusion with 1D interval intersection on x and y axes |
| O15 | Distinct Prime Factors of Product of Array | `O(n + U * sqrt(M))` | `O(M)` | Deduplicate values in [2..1000] and factorize each via trial division up to sqrt(x) |
| O16 | Knight Probability in Chessboard | `O(k * n^2)` | `O(n^2)` | Space-optimized 2D probability DP propagating 1/8 probability across k steps |
| O17 | Max Points on a Line | `O(n^2 log M)` | `O(n)` | Anchor each point and count canonical reduced-fraction slopes (dx/g, dy/g) packed into 64-bit keys in a hash map. |
| O18 | Number of Ways to Reorder Array to Get Same BST | `O(n)` | `O(n)` | Build BST in O(n) via monotonic-stack Cartesian tree on insertion indices, then bottom-up DP with nCr mod 1e9+7 using precomputed factorials and modular inverses. |
| X01 | Design HashMap | `O(1) average per op` | `O(B + K)` | Separate chaining with 10007 prime buckets of vector<pair<int,int>> and O(1) swap-and-pop removal. |
| X02 | Range Sum Query - Mutable | `O(n) build, O(log n) update/query` | `O(n)` | 1-indexed Fenwick Tree (BIT) with O(n) build, O(log n) point update, and O(log n) range sum query. |
| X03 | My Calendar I | `O(log n) per book` | `O(n)` | Maintain disjoint intervals in std::map<int,int> and check predecessor and successor via lower_bound. |
| X04 | LRU Cache | `O(1) average per op` | `O(capacity)` | Doubly linked list (std::list) for recency order paired with unordered_map<int, list::iterator> for O(1) lookup and splice. |
| X05 | Insert Delete GetRandom O(1) | `O(1) average per op` | `O(n)` | Store elements in a vector with an unordered_map of indices; remove via swap-with-last and pop_back. |
| X06 | Random Pick with Weight | `O(n) init, O(log n) pickIndex` | `O(n)` | Build 64-bit prefix sums in O(n), sample uniformly in [1, total], and binary search with lower_bound in O(log n). |
| X07 | Shuffle an Array | `O(n)` | `O(n)` | Store original and current arrays; shuffle in-place using unbiased Fisher-Yates from n-1 down to 1. |
| X08 | Dynamic Range Sum Queries (CSES 1648) | `O(n + q log n)` | `O(n)` | 64-bit 1-indexed Fenwick Tree with O(n) build, fast I/O, and delta point updates. |
| X09 | Count of Smaller Numbers After Self | `O(n log n)` | `O(n)` | Coordinate-compress nums and iterate right-to-left using a 1-indexed Fenwick Tree to count strictly smaller elements. |
| X10 | The Skyline Problem | `O(n log n)` | `O(n)` | Convert buildings to (left, -H) and (right, +H) events, sort, and sweep with a multiset to track the active max height. |
| X11 | My Calendar III | `O(Q log C)` | `O(Q log C)` | Dynamic Segment Tree with lazy propagation over [0, 10^9] incrementing [startTime, endTime - 1] and returning root maxVal. |
| X12 | LFU Cache | `O(1) per op` | `O(capacity)` | Maintain frequency-indexed doubly linked lists (std::list), a key-to-iterator hash map, and minFreq for O(1) get/put. |
| X13 | Stream of Characters | `O(L) per query` | `O(26 * sum(\|w\|) + L)` | Insert reversed words into a Trie, buffer the last maxLen queried chars, and walk backwards on each query. |
| X14 | Number of Flowers in Full Bloom | `O(n log n + q log q)` | `O(n + q)` | Sort flowers by start and people offline by arrival time, sweeping with a min-heap of active end times. |
| X15 | Kth Ancestor of a Tree Node | `O(n log n) build, O(log n) query` | `O(n log n)` | Precompute 2^j-th ancestors in O(n log n) and decompose k into powers of 2 for O(log n) queries. |
| X16 | Closest Subsequence Sum | `O(n * 2^(n/2))` | `O(2^(n/2))` | Split nums into two halves, enumerate subset sums for each, sort both, and find the closest pair via two pointers. |
| X17 | Static Range Minimum Queries (CSES 1647) | `O(n log n + q)` | `O(n log n)` | Precompute 2^k-length range minima in a Sparse Table and answer each [a, b] query in O(1) using two overlapping blocks. |