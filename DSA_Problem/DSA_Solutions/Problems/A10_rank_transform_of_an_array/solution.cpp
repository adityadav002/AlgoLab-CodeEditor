#include <algorithm>
#include <vector>

using namespace std;

class Solution {
public:
    vector<int> arrayRankTransform(vector<int>& arr) {
        vector<int> sorted = arr;
        sort(sorted.begin(), sorted.end());
        sorted.erase(unique(sorted.begin(), sorted.end()), sorted.end());

        vector<int> result(arr.size());
        for (size_t i = 0; i < arr.size(); ++i) {
            auto it = lower_bound(sorted.begin(), sorted.end(), arr[i]);
            result[i] = static_cast<int>(it - sorted.begin()) + 1;
        }
        return result;
    }
};
