// Definition provided by LeetCode
class MountainArray {
public:
    int get(int index);
    int length();
};

class Solution {
public:
    int findInMountainArray(int target, MountainArray& mountainArr) {
        int n = mountainArr.length();

        // 1. Find peak index
        int lo = 0;
        int hi = n - 1;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (mountainArr.get(mid) < mountainArr.get(mid + 1)) {
                lo = mid + 1;
            } else {
                hi = mid;
            }
        }
        int peak = lo;

        // 2. Binary search on ascending left side [0, peak]
        int leftIdx = binarySearch(mountainArr, 0, peak, target, true);
        if (leftIdx != -1) {
            return leftIdx;
        }

        // 3. Binary search on descending right side [peak + 1, n - 1]
        return binarySearch(mountainArr, peak + 1, n - 1, target, false);
    }

private:
    int binarySearch(MountainArray& arr, int lo, int hi, int target, bool ascending) {
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            int val = arr.get(mid);
            if (val == target) {
                return mid;
            }
            if (ascending) {
                if (val < target) {
                    lo = mid + 1;
                } else {
                    hi = mid - 1;
                }
            } else {
                if (val > target) {
                    lo = mid + 1;
                } else {
                    hi = mid - 1;
                }
            }
        }
        return -1;
    }
};
