#include <iterator>
#include <map>

using namespace std;

class MyCalendar {
    // Maps interval start -> end for half-open intervals [start, end).
    map<int, int> intervals;

public:
    MyCalendar() = default;

    bool book(int startTime, int endTime) {
        auto it = intervals.lower_bound(startTime);

        // Check overlap with the next interval starting at or after startTime.
        if (it != intervals.end() && it->first < endTime) {
            return false;
        }

        // Check overlap with the previous interval starting before startTime.
        if (it != intervals.begin() && std::prev(it)->second > startTime) {
            return false;
        }

        intervals[startTime] = endTime;
        return true;
    }
};
