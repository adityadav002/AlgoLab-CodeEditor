#include <algorithm>
#include <vector>

using namespace std;

class Solution {
public:
    int leastInterval(vector<char>& tasks, int n) {
        int freq[26] = {0};
        int maxFreq = 0;
        for (char t : tasks) {
            int f = ++freq[t - 'A'];
            maxFreq = max(maxFreq, f);
        }

        int countMax = 0;
        for (int f : freq) {
            if (f == maxFreq) {
                ++countMax;
            }
        }

        int intervals = (maxFreq - 1) * (n + 1) + countMax;
        return max(static_cast<int>(tasks.size()), intervals);
    }
};
