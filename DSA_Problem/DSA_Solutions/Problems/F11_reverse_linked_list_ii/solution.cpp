// Definition provided by LeetCode
struct ListNode {
    int val;
    ListNode* next;
    ListNode() : val(0), next(nullptr) {}
    ListNode(int x) : val(x), next(nullptr) {}
    ListNode(int x, ListNode* next) : val(x), next(next) {}
};

class Solution {
public:
    ListNode* reverseBetween(ListNode* head, int left, int right) {
        if (!head || left == right) {
            return head;
        }

        ListNode dummy(0, head);
        ListNode* prev = &dummy;

        // Move prev to the node immediately before position `left`
        for (int i = 1; i < left; ++i) {
            prev = prev->next;
        }

        // `curr` stays at the start of the original sublist (which becomes its tail)
        ListNode* curr = prev->next;

        // Repeatedly extract `curr->next` and insert it right after `prev`
        for (int i = 0; i < right - left; ++i) {
            ListNode* nextNode = curr->next;
            curr->next = nextNode->next;
            nextNode->next = prev->next;
            prev->next = nextNode;
        }

        return dummy.next;
    }
};
