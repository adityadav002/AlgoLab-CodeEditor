// Definition provided by LeetCode
class Node {
public:
    int val;
    Node* next;
    Node* random;

    Node(int _val) {
        val = _val;
        next = nullptr;
        random = nullptr;
    }
};

class Solution {
public:
    Node* copyRandomList(Node* head) {
        if (!head) {
            return nullptr;
        }

        // Pass 1: Interleave each copied node immediately after its original node
        for (Node* curr = head; curr != nullptr; curr = curr->next->next) {
            Node* copy = new Node(curr->val);
            copy->next = curr->next;
            curr->next = copy;
        }

        // Pass 2: Assign random pointers for the copied nodes
        for (Node* curr = head; curr != nullptr; curr = curr->next->next) {
            if (curr->random) {
                curr->next->random = curr->random->next;
            }
        }

        // Pass 3: Separate the interleaved list into original and copied lists
        Node* newHead = head->next;
        for (Node* curr = head; curr != nullptr; curr = curr->next) {
            Node* copy = curr->next;
            curr->next = copy->next;
            if (copy->next) {
                copy->next = copy->next->next;
            }
        }

        return newHead;
    }
};
