#include <algorithm>
#include <array>
#include <deque>
#include <string>
#include <vector>

class StreamChecker {
public:
    explicit StreamChecker(std::vector<std::string>& words) {
        nodes_.push_back(TrieNode{});
        for (const std::string& w : words) {
            maxLen_ = std::max(maxLen_, static_cast<int>(w.size()));
            int cur = 0;
            for (int i = static_cast<int>(w.size()) - 1; i >= 0; --i) {
                int c = w[i] - 'a';
                if (nodes_[cur].next[c] == -1) {
                    nodes_[cur].next[c] = static_cast<int>(nodes_.size());
                    nodes_.push_back(TrieNode{});
                }
                cur = nodes_[cur].next[c];
            }
            nodes_[cur].isEnd = true;
        }
    }

    bool query(char letter) {
        stream_.push_back(letter);
        if (static_cast<int>(stream_.size()) > maxLen_) {
            stream_.pop_front();
        }

        int cur = 0;
        for (int i = static_cast<int>(stream_.size()) - 1; i >= 0; --i) {
            int c = stream_[i] - 'a';
            cur = nodes_[cur].next[c];
            if (cur == -1) {
                return false;
            }
            if (nodes_[cur].isEnd) {
                return true;
            }
        }
        return false;
    }

private:
    struct TrieNode {
        std::array<int, 26> next;
        bool isEnd = false;
        TrieNode() { next.fill(-1); }
    };

    std::vector<TrieNode> nodes_;
    std::deque<char> stream_;
    int maxLen_ = 0;
};
