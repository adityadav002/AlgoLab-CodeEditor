// Definition provided by LeetCode
struct ListNode {
    int val;
    ListNode* next;
    ListNode() : val(0), next(nullptr) {}
    ListNode(int x) : val(x), next(nullptr) {}
    ListNode(int x, ListNode* next) : val(x), next(next) {}
};

class Solution {
private:
    // Splits the list after `size` nodes, terminates the prefix, and returns the rest.
    ListNode* split(ListNode* head, int size) {
        if (!head) return nullptr;
        for (int i = 1; i < size && head->next; ++i) {
            head = head->next;
        }
        ListNode* rest = head->next;
        head->next = nullptr;
        return rest;
    }

    // Merges two sorted lists and returns {mergedHead, mergedTail}.
    struct MergeResult {
        ListNode* head;
        ListNode* tail;
    };

    MergeResult merge(ListNode* l1, ListNode* l2) {
        ListNode dummy(0);
        ListNode* tail = &dummy;

        while (l1 && l2) {
            if (l1->val <= l2->val) {
                tail->next = l1;
                l1 = l1->next;
            } else {
                tail->next = l2;
                l2 = l2->next;
            }
            tail = tail->next;
        }

        tail->next = l1 ? l1 : l2;
        while (tail->next) {
            tail = tail->next;
        }

        return {dummy.next, tail};
    }

public:
    ListNode* sortList(ListNode* head) {
        if (!head || !head->next) {
            return head;
        }

        int n = 0;
        for (ListNode* curr = head; curr; curr = curr->next) {
            ++n;
        }

        ListNode dummy(0, head);
        for (int step = 1; step < n; step *= 2) {
            ListNode* prev = &dummy;
            ListNode* curr = dummy.next;

            while (curr) {
                ListNode* left = curr;
                ListNode* right = split(left, step);
                curr = split(right, step);

                MergeResult merged = merge(left, right);
                prev->next = merged.head;
                prev = merged.tail;
            }
        }

        return dummy.next;
    }
};
