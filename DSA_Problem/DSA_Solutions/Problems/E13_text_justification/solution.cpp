#include <string>
#include <vector>

using namespace std;

class Solution {
public:
    vector<string> fullJustify(vector<string>& words, int maxWidth) {
        vector<string> result;
        int n = static_cast<int>(words.size());
        int i = 0;

        while (i < n) {
            int lineChars = static_cast<int>(words[i].size());
            int j = i + 1;
            while (j < n && lineChars + 1 + static_cast<int>(words[j].size()) <= maxWidth) {
                lineChars += 1 + static_cast<int>(words[j].size());
                ++j;
            }

            int numWords = j - i;
            int wordChars = lineChars - (numWords - 1);
            int totalSpaces = maxWidth - wordChars;

            string line;
            line.reserve(maxWidth);

            if (numWords == 1 || j == n) {
                line += words[i];
                for (int k = i + 1; k < j; ++k) {
                    line.push_back(' ');
                    line += words[k];
                }
                line.append(maxWidth - static_cast<int>(line.size()), ' ');
            } else {
                int gaps = numWords - 1;
                int baseSpace = totalSpaces / gaps;
                int extraSpace = totalSpaces % gaps;

                for (int k = i; k < j; ++k) {
                    line += words[k];
                    if (k < j - 1) {
                        int spaces = baseSpace + ((k - i) < extraSpace ? 1 : 0);
                        line.append(spaces, ' ');
                    }
                }
            }

            result.push_back(std::move(line));
            i = j;
        }

        return result;
    }
};
