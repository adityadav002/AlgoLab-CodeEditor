#include <string>
#include <vector>

using namespace std;

class Solution {
private:
    void backtrack(const string& num, int target, int index,
                   long long eval, long long prevOperand,
                   string& path, vector<string>& result) {
        int n = static_cast<int>(num.size());
        if (index == n) {
            if (eval == target) {
                result.push_back(path);
            }
            return;
        }

        long long curr = 0;
        size_t origLen = path.size();

        for (int i = index; i < n; ++i) {
            // Disallow multi-digit numbers with leading zeros
            if (i > index && num[index] == '0') {
                break;
            }

            curr = curr * 10 + (num[i] - '0');
            string part = num.substr(index, i - index + 1);

            if (index == 0) {
                path += part;
                backtrack(num, target, i + 1, curr, curr, path, result);
                path.resize(origLen);
            } else {
                // Addition
                path.push_back('+');
                path += part;
                backtrack(num, target, i + 1, eval + curr, curr, path, result);
                path.resize(origLen);

                // Subtraction
                path.push_back('-');
                path += part;
                backtrack(num, target, i + 1, eval - curr, -curr, path, result);
                path.resize(origLen);

                // Multiplication (undo prevOperand, then apply prevOperand * curr)
                path.push_back('*');
                path += part;
                backtrack(num, target, i + 1, eval - prevOperand + prevOperand * curr, prevOperand * curr, path, result);
                path.resize(origLen);
            }
        }
    }

public:
    vector<string> addOperators(string num, int target) {
        vector<string> result;
        string path;
        backtrack(num, target, 0, 0, 0, path, result);
        return result;
    }
};
