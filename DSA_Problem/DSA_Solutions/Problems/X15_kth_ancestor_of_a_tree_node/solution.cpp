#include <vector>

class TreeAncestor {
public:
    TreeAncestor(int n, std::vector<int>& parent) {
        log_ = 1;
        while ((1 << log_) <= n) {
            ++log_;
        }

        up_.assign(log_, std::vector<int>(n, -1));
        up_[0] = parent;

        for (int j = 1; j < log_; ++j) {
            for (int v = 0; v < n; ++v) {
                int mid = up_[j - 1][v];
                if (mid != -1) {
                    up_[j][v] = up_[j - 1][mid];
                }
            }
        }
    }

    int getKthAncestor(int node, int k) {
        for (int j = 0; j < log_ && node != -1; ++j) {
            if ((k >> j) & 1) {
                node = up_[j][node];
            }
        }
        return node;
    }

private:
    int log_;
    std::vector<std::vector<int>> up_;
};
