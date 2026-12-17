#include <vector>

using namespace std;

class Solution {
public:
    vector<int> asteroidCollision(vector<int>& asteroids) {
        vector<int> st;
        for (int ast : asteroids) {
            bool alive = true;
            // Only a right-moving asteroid on the stack can collide with a left-moving incoming one
            while (alive && !st.empty() && st.back() > 0 && ast < 0) {
                if (st.back() < -ast) {
                    st.pop_back();
                } else if (st.back() == -ast) {
                    st.pop_back();
                    alive = false;
                } else {
                    alive = false;
                }
            }
            if (alive) {
                st.push_back(ast);
            }
        }
        return st;
    }
};
