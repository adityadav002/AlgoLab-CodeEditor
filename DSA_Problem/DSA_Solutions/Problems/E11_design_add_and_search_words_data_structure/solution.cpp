#include <array>
#include <string>
#include <vector>

using namespace std;

class WordDictionary {
private:
    struct Node {
        array<int, 26> next;
        bool isEnd = false;
        Node() { next.fill(-1); }
    };

    vector<Node> nodes;

    bool dfs(int nodeIdx, const string& word, int pos) const {
        if (pos == static_cast<int>(word.size())) {
            return nodes[nodeIdx].isEnd;
        }
        char c = word[pos];
        if (c == '.') {
            for (int i = 0; i < 26; ++i) {
                int nxt = nodes[nodeIdx].next[i];
                if (nxt != -1 && dfs(nxt, word, pos + 1)) {
                    return true;
                }
            }
            return false;
        }
        int nxt = nodes[nodeIdx].next[c - 'a'];
        return nxt != -1 && dfs(nxt, word, pos + 1);
    }

public:
    WordDictionary() {
        nodes.emplace_back();
    }

    void addWord(string word) {
        int cur = 0;
        for (char c : word) {
            int idx = c - 'a';
            if (nodes[cur].next[idx] == -1) {
                nodes[cur].next[idx] = static_cast<int>(nodes.size());
                nodes.emplace_back();
            }
            cur = nodes[cur].next[idx];
        }
        nodes[cur].isEnd = true;
    }

    bool search(string word) {
        return dfs(0, word, 0);
    }
};
