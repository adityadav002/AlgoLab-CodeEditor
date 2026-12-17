#include <algorithm>
#include <set>
#include <utility>
#include <vector>

class Solution {
public:
    std::vector<std::vector<int>> getSkyline(std::vector<std::vector<int>>& buildings) {
        std::vector<std::pair<int, int>> events;
        events.reserve(buildings.size() * 2);

        for (const auto& b : buildings) {
            events.emplace_back(b[0], -b[2]); // Start event: negative height
            events.emplace_back(b[1], b[2]);  // End event: positive height
        }

        // Sort by x ascending; on ties, smaller (more negative) height comes first:
        // - Starts (-H) before ends (+H)
        // - Taller starts (-H) before shorter starts
        // - Shorter ends (+H) before taller ends
        std::sort(events.begin(), events.end());

        std::multiset<int> activeHeights;
        activeHeights.insert(0);

        std::vector<std::vector<int>> skyline;
        int prevMax = 0;

        for (const auto& ev : events) {
            int x = ev.first;
            int h = ev.second;
            if (h < 0) {
                activeHeights.insert(-h);
            } else {
                activeHeights.erase(activeHeights.find(h));
            }

            int curMax = *activeHeights.rbegin();
            if (curMax != prevMax) {
                skyline.push_back({x, curMax});
                prevMax = curMax;
            }
        }

        return skyline;
    }
};
