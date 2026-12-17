#include <algorithm>
#include <iostream>
#include <string>
#include <utility>
#include <vector>

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);

    std::string s;
    if (!(std::cin >> s)) {
        return 0;
    }

    int n = static_cast<int>(s.size());
    std::string t = s;
    t.push_back('\0');
    int m = n + 1;

    std::vector<int> p(m), c(m);
    std::vector<int> cnt(std::max(256, m), 0);

    for (int i = 0; i < m; ++i) {
        ++cnt[static_cast<unsigned char>(t[i])];
    }
    for (int i = 1; i < 256; ++i) {
        cnt[i] += cnt[i - 1];
    }
    for (int i = m - 1; i >= 0; --i) {
        p[--cnt[static_cast<unsigned char>(t[i])]] = i;
    }

    c[p[0]] = 0;
    int classes = 1;
    for (int i = 1; i < m; ++i) {
        if (t[p[i]] != t[p[i - 1]]) {
            ++classes;
        }
        c[p[i]] = classes - 1;
    }

    std::vector<int> pn(m), cn(m);
    for (int h = 0; (1 << h) < m; ++h) {
        int len = 1 << h;
        for (int i = 0; i < m; ++i) {
            pn[i] = p[i] - len;
            if (pn[i] < 0) {
                pn[i] += m;
            }
        }
        std::fill(cnt.begin(), cnt.begin() + classes, 0);
        for (int i = 0; i < m; ++i) {
            ++cnt[c[pn[i]]];
        }
        for (int i = 1; i < classes; ++i) {
            cnt[i] += cnt[i - 1];
        }
        for (int i = m - 1; i >= 0; --i) {
            p[--cnt[c[pn[i]]]] = pn[i];
        }

        cn[p[0]] = 0;
        classes = 1;
        for (int i = 1; i < m; ++i) {
            std::pair<int, int> cur = {c[p[i]], c[(p[i] + len) % m]};
            std::pair<int, int> prev = {c[p[i - 1]], c[(p[i - 1] + len) % m]};
            if (cur != prev) {
                ++classes;
            }
            cn[p[i]] = classes - 1;
        }
        c.swap(cn);
        if (classes == m) {
            break;
        }
    }

    // p[0] is the sentinel suffix at index n; p[1..n] is the suffix array of s.
    std::vector<int> sa(p.begin() + 1, p.end());
    std::vector<int> rank(n, 0);
    for (int i = 0; i < n; ++i) {
        rank[sa[i]] = i;
    }

    long long lcpSum = 0;
    int k = 0;
    for (int i = 0; i < n; ++i) {
        if (rank[i] == n - 1) {
            k = 0;
            continue;
        }
        int j = sa[rank[i] + 1];
        while (i + k < n && j + k < n && s[i + k] == s[j + k]) {
            ++k;
        }
        lcpSum += k;
        if (k > 0) {
            --k;
        }
    }

    long long totalSubstrings = static_cast<long long>(n) * (n + 1) / 2;
    std::cout << (totalSubstrings - lcpSum) << '\n';

    return 0;
}
