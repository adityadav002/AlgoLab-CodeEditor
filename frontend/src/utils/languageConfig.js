export const LANGUAGE_CONFIG = {
  cpp: {
    id: 'cpp',
    name: 'C++ (GCC 12)',
    extension: '.cpp',
    monacoLang: 'cpp',
    defaultTemplate: `#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n\n    return 0;\n}`,
  },
  python: {
    id: 'python',
    name: 'Python 3',
    extension: '.py',
    monacoLang: 'python',
    defaultTemplate: `def main():\n    pass\n\nif __name__ == "__main__":\n    main()`,
  },
  javascript: {
    id: 'javascript',
    name: 'Node.js',
    extension: '.js',
    monacoLang: 'javascript',
    defaultTemplate: `function main(){\n\n}\n\nmain();`,
  },
  java: {
    id: 'java',
    name: 'Java (OpenJDK 17)',
    extension: '.java',
    monacoLang: 'java',
    defaultTemplate: `public class Main {\n\n    public static void main(String[] args) {\n\n    }\n\n}`,
  }
};

export const INITIAL_SNIPPETS = [
  // C++ snippets
  { id: '1', langId: 'cpp', title: 'For Loop', code: 'for(int i = 0; i < n; i++) {\n    \n}' },
  { id: '2', langId: 'cpp', title: 'Fast I/O', code: 'ios_base::sync_with_stdio(false);\ncin.tie(NULL);' },
  // Python snippets
  { id: '3', langId: 'python', title: 'For Loop', code: 'for i in range(n):\n    pass' },
  // JavaScript snippets
  { id: '4', langId: 'javascript', title: 'For Loop', code: 'for(let i = 0; i < n; i++) {\n    \n}' },
  // Java snippets
  { id: '10', langId: 'java', title: 'For Loop', code: 'for (int i = 0; i < n; i++) {\n    \n}' },
  { id: '11', langId: 'java', title: 'Enhanced For', code: 'for (int item : array) {\n    System.out.println(item);\n}' },
  { id: '12', langId: 'java', title: 'Scanner Input', code: 'import java.util.Scanner;\n\nScanner sc = new Scanner(System.in);\nint n = sc.nextInt();\nString s = sc.nextLine();' },
  { id: '13', langId: 'java', title: 'Fast Output', code: 'import java.io.*;\n\nPrintWriter out = new PrintWriter(new BufferedOutputStream(System.out));\nout.println("Hello");\nout.flush();' },
  { id: '14', langId: 'java', title: 'Array', code: 'int[] arr = new int[n];\nfor (int i = 0; i < n; i++) {\n    arr[i] = sc.nextInt();\n}' },
  { id: '15', langId: 'java', title: 'ArrayList', code: 'import java.util.ArrayList;\n\nArrayList<Integer> list = new ArrayList<>();\nlist.add(1);\nlist.get(0);' },
  { id: '16', langId: 'java', title: 'HashMap', code: 'import java.util.HashMap;\n\nHashMap<String, Integer> map = new HashMap<>();\nmap.put("key", 1);\nmap.get("key");' },
  { id: '17', langId: 'java', title: 'Binary Search', code: 'int lo = 0, hi = n - 1;\nwhile (lo <= hi) {\n    int mid = lo + (hi - lo) / 2;\n    if (arr[mid] == target) return mid;\n    else if (arr[mid] < target) lo = mid + 1;\n    else hi = mid - 1;\n}' },
  { id: '18', langId: 'java', title: 'DFS (Graph)', code: 'void dfs(int node, boolean[] visited, List<List<Integer>> adj) {\n    visited[node] = true;\n    for (int neighbor : adj.get(node)) {\n        if (!visited[neighbor]) {\n            dfs(neighbor, visited, adj);\n        }\n    }\n}' },
  { id: '19', langId: 'java', title: 'BFS (Graph)', code: 'Queue<Integer> queue = new LinkedList<>();\nqueue.add(start);\nvisited[start] = true;\nwhile (!queue.isEmpty()) {\n    int node = queue.poll();\n    for (int neighbor : adj.get(node)) {\n        if (!visited[neighbor]) {\n            visited[neighbor] = true;\n            queue.add(neighbor);\n        }\n    }\n}' },
];
