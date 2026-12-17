#include <stack>
#include <unordered_map>
#include <vector>

using namespace std;

class Solution {
public:
    vector<int> nextGreaterElement(vector<int>& nums1, vector<int>& nums2) {
        unordered_map<int, int> nextGreater;
        stack<int> st; // Monotonically decreasing stack of values from nums2

        for (int num : nums2) {
            while (!st.empty() && st.top() < num) {
                nextGreater[st.top()] = num;
                st.pop();
            }
            st.push(num);
        }

        vector<int> ans;
        ans.reserve(nums1.size());
        for (int num : nums1) {
            auto it = nextGreater.find(num);
            ans.push_back(it != nextGreater.end() ? it->second : -1);
        }

        return ans;
    }
};
