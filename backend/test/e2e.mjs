const BASE_URL = process.env.API_URL || "http://127.0.0.1:4000";

async function main() {
  const health = await fetch(`${BASE_URL}/health`).then((r) => r.json());
  console.log("HEALTH:", health);
  if (health.status !== "healthy") process.exit(1);

  const cases = [
    {
      lang: "cpp",
      code: '#include <iostream>\nint main(){ int x; std::cin >> x; std::cout << x * 2 << "\\n"; }',
      input: "21\n",
      expect: "42",
    },
    {
      lang: "python",
      code: "x = int(input())\nprint(x + 10)",
      input: "5\n",
      expect: "15",
    },
    {
      lang: "javascript",
      code: 'const fs = require("fs"); console.log(fs.readFileSync(0, "utf8").trim().toUpperCase());',
      input: "algo\n",
      expect: "ALGO",
    },
    {
      lang: "java",
      code: "import java.util.*; public class Main { public static void main(String[] a){ Scanner s = new Scanner(System.in); System.out.println(s.nextInt() * 3); } }",
      input: "7\n",
      expect: "21",
    },
  ];

  for (const c of cases) {
    const sub = await fetch(`${BASE_URL}/run`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(c),
    }).then((r) => r.json());

    let res;
    for (let i = 0; i < 30; i++) {
      await new Promise((r) => setTimeout(r, 500));
      res = await fetch(`${BASE_URL}/result/${sub.jobId}`).then((r) => r.json());
      if (res.state === "completed" || res.state === "failed") break;
    }

    console.log(c.lang, "=>", res.state, JSON.stringify(res.result));
    if (res.state !== "completed" || res.result?.stdout?.trim() !== c.expect) {
      process.exit(1);
    }
  }
}

main();

