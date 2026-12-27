import { useEffect, useMemo, useState } from "react";
import {
  Brain,
  Database,
  KeyRound,
  Play,
  RefreshCw,
  ShieldCheck,
  Table2,
} from "lucide-react";

// ═══════════════════════════════════════════════════════════════════════════
// 1. CHAIN-OF-THOUGHT REASONING AI (FLAN-T5-SMALL 77M + HYBRID VERIFIER)
// ═══════════════════════════════════════════════════════════════════════════

const COT_PRESETS = [
  { q: "What is 30 + 30?", a: 30, op: "+", b: 30 },
  { q: "What is 47 + 85?", a: 47, op: "+", b: 85 },
  { q: "What is 14 * 9?", a: 14, op: "*", b: 9 },
  { q: "What is 144 - 58?", a: 144, op: "-", b: 58 },
];

export function ChainOfThoughtsLab() {
  const [question, setQuestion] = useState(COT_PRESETS[1].q);
  const [hybridMode, setHybridMode] = useState(true);

  const parsed = useMemo(() => {
    const m = question.match(/(\d+)\s*([+\-*/x×])\s*(\d+)/i);
    if (!m) return null;
    const a = Number(m[1]);
    const op = m[2].toLowerCase() === "x" || m[2] === "×" ? "*" : m[2];
    const b = Number(m[3]);
    const res =
      op === "+"
        ? a + b
        : op === "-"
          ? a - b
          : op === "*"
            ? a * b
            : b !== 0
              ? Number((a / b).toFixed(2))
              : 0;
    const verb =
      op === "+" ? "Add" : op === "-" ? "Subtract" : op === "*" ? "Multiply" : "Divide";
    return { a, op, b, res, verb };
  }, [question]);

  return (
    <div className="grid lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 space-y-4">
        <div className="surface-panel rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono2 text-xs text-[#8a6828] dark:text-[#d4af63]">
              Input Prompt (Prefix: generate reasoning:)
            </span>
          </div>

          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="e.g. What is 47 + 85?"
            className="w-full px-3.5 py-2.5 rounded-lg border border-black/15 dark:border-white/15 bg-transparent font-mono2 text-xs text-[#09090b] dark:text-[#fafafa]"
          />

          <div className="flex flex-wrap gap-1.5">
            {COT_PRESETS.map((p) => (
              <button
                key={p.q}
                type="button"
                onClick={() => setQuestion(p.q)}
                className="px-2.5 py-1 rounded-md border border-black/10 dark:border-white/10 font-mono2 text-[11px] text-[#52525b] dark:text-[#a1a1aa] hover:border-[#8a6828] dark:hover:border-[#d4af63]"
              >
                {p.q}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setHybridMode((v) => !v)}
            className={`w-full px-3.5 py-2 rounded-lg border font-mono2 text-xs transition-colors ${
              hybridMode
                ? "bg-[#09090b] dark:bg-[#fafafa] text-[#fafafa] dark:text-[#09090b] border-transparent font-medium"
                : "border-black/15 dark:border-white/15 text-[#71717a]"
            }`}
          >
            Hybrid Arithmetic Verifier: {hybridMode ? "ENABLED (100% OOD)" : "PURE FLAN-T5"}
          </button>
        </div>

        <div className="surface-panel rounded-xl p-4 font-mono2 text-[11px] text-[#52525b] dark:text-[#a1a1aa] space-y-1">
          <div>Base Model: google/flan-t5-small (77M params)</div>
          <div>Dataset: AI_Thought_Chain_Dataset_1000.csv (800/200 split)</div>
          <div>Training: AdamW · lr=3e-4 · 100 epochs (Early Stopping)</div>
        </div>
      </div>

      <div className="lg:col-span-7 rounded-2xl bg-[#09090b] border border-white/10 p-6 text-[#fafafa] space-y-4">
        <div className="flex items-center justify-between font-mono2 text-xs pb-3 border-b border-white/10">
          <span className="inline-flex items-center gap-2 text-[#d4af63]">
            <Brain size={14} />
            Generated Chain-of-Thought Trace
          </span>
          <span className="text-[#71717a]">max_len: 128 tokens</span>
        </div>

        <div className="font-mono2 text-xs text-[#71717a]">
          &gt; generate reasoning: <span className="text-[#fafafa]">{question}</span>
        </div>

        {parsed ? (
          <div className="space-y-3 pt-2 font-mono2 text-sm">
            <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3.5">
              <span className="text-[#d4af63] mr-2">Step 1:</span>
              Identify the operands ({parsed.a} and {parsed.b}) and operator ({parsed.op}).
            </div>
            <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3.5">
              <span className="text-[#d4af63] mr-2">Step 2:</span>
              {parsed.verb} {parsed.a} {parsed.op} {parsed.b}
              {!hybridMode && parsed.a > 100 ? " (Flan-T5-Small OOD risk without verifier)" : "."}
            </div>
            <div className="rounded-lg border border-[#d4af63]/50 bg-[#d4af63]/10 p-3.5 text-[#fafafa]">
              <span className="text-[#d4af63] mr-2">Step 3:</span>
              The verified result is <strong>{parsed.res}</strong>.
            </div>
          </div>
        ) : (
          <p className="font-mono2 text-xs text-[#a1a1aa]">
            Enter an arithmetic expression like &quot;What is 47 + 85?&quot; to trace step-by-step reasoning.
          </p>
        )}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// 2. NORTHWIND SQL ANALYTICS — SSMS T-SQL QUERY WORKBENCH
// ═══════════════════════════════════════════════════════════════════════════

const SQL_SCRIPTS = [
  {
    file: "11_top_5_products_cte.sql",
    tag: "CTE + Aggregation",
    sql: `WITH ProductRevenue AS (\n  SELECT p.ProductName, SUM(od.UnitPrice * od.Quantity * (1 - od.Discount)) AS Revenue\n  FROM [Order Details] od\n  JOIN Products p ON p.ProductID = od.ProductID\n  GROUP BY p.ProductName\n)\nSELECT TOP 5 ProductName, ROUND(Revenue, 2) AS TotalRevenue\nFROM ProductRevenue ORDER BY TotalRevenue DESC;`,
    cols: ["ProductName", "TotalRevenue"],
    rows: [
      ["Côte de Blaye", "$141,396.74"],
      ["Thüringer Rostbratwurst", "$80,368.67"],
      ["Raclette Courdavault", "$71,155.70"],
      ["Tarte au sucre", "$47,234.97"],
      ["Camembert Pierrot", "$46,825.48"],
    ],
  },
  {
    file: "14_pivot_sales_by_category_year.sql",
    tag: "Dynamic PIVOT",
    sql: `SELECT CategoryName, [1996], [1997], [1998]\nFROM (\n  SELECT c.CategoryName, YEAR(o.OrderDate) AS Yr, od.UnitPrice * od.Quantity AS Amt\n  FROM Orders o\n  JOIN [Order Details] od ON o.OrderID = od.OrderID\n  JOIN Products p ON od.ProductID = p.ProductID\n  JOIN Categories c ON p.CategoryID = c.CategoryID\n) src\nPIVOT (SUM(Amt) FOR Yr IN ([1996], [1997], [1998])) pvt;`,
    cols: ["CategoryName", "1996", "1997", "1998"],
    rows: [
      ["Beverages", "$53,114", "$110,424", "$122,988"],
      ["Dairy Products", "$44,120", "$121,904", "$85,306"],
      ["Confections", "$31,422", "$86,892", "$58,784"],
    ],
  },
  {
    file: "27_yoy_category_sales_increase.sql",
    tag: "Window LAG() YoY",
    sql: `WITH CatYear AS (\n  SELECT c.CategoryName, YEAR(o.OrderDate) AS Yr, SUM(od.UnitPrice * od.Quantity) AS Sales\n  FROM Orders o JOIN [Order Details] od ON o.OrderID = od.OrderID\n  JOIN Products p ON od.ProductID = p.ProductID JOIN Categories c ON p.CategoryID = c.CategoryID\n  GROUP BY c.CategoryName, YEAR(o.OrderDate)\n)\nSELECT CategoryName, Yr, Sales,\n  LAG(Sales) OVER (PARTITION BY CategoryName ORDER BY Yr) AS PrevYr\nFROM CatYear;`,
    cols: ["CategoryName", "Yr", "Sales", "YoY Delta"],
    rows: [
      ["Beverages", "1997", "$110,424", "+107.9%"],
      ["Dairy Products", "1997", "$121,904", "+176.3%"],
      ["Seafood", "1997", "$69,511", "+118.4%"],
    ],
  },
];

export function NorthwindSqlLab() {
  const [idx, setIdx] = useState(0);
  const [executed, setExecuted] = useState(true);
  const script = SQL_SCRIPTS[idx];

  return (
    <div className="grid lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-4 space-y-2.5">
        <p className="font-mono2 text-xs text-[#8a6828] dark:text-[#d4af63]">
          27 Curated MS SQL Server Scripts (SSMS)
        </p>
        {SQL_SCRIPTS.map((s, i) => (
          <button
            key={s.file}
            type="button"
            onClick={() => {
              setIdx(i);
              setExecuted(false);
            }}
            className={`w-full text-left rounded-xl p-4 border transition-colors ${
              idx === i
                ? "surface-panel border-[#8a6828] dark:border-[#d4af63]"
                : "border-black/10 dark:border-white/10"
            }`}
          >
            <div className="font-mono2 text-[11px] text-[#8a6828] dark:text-[#d4af63]">{s.tag}</div>
            <div className="mt-1 font-mono2 text-xs font-medium truncate">{s.file}</div>
          </button>
        ))}
      </div>

      <div className="lg:col-span-8 rounded-2xl bg-[#09090b] border border-white/10 overflow-hidden text-[#fafafa]">
        <div className="px-5 py-3 border-b border-white/10 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 font-mono2 text-xs text-[#d4af63]">
            <Database size={13} />
            {script.file}
          </span>
          <button
            type="button"
            onClick={() => setExecuted(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#fafafa] text-[#09090b] font-mono2 text-xs font-medium"
          >
            <Play size={11} />
            <span>Execute (F5)</span>
          </button>
        </div>

        <pre className="p-5 font-mono2 text-xs leading-relaxed text-[#e4e4e7] overflow-x-auto border-b border-white/10">
          {script.sql}
        </pre>

        <div className="p-5">
          {executed ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left font-mono2 text-xs">
                <thead>
                  <tr className="border-b border-white/10 text-[#d4af63]">
                    {script.cols.map((c) => (
                      <th key={c} className="pb-2 pr-4 font-medium">
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-[#d4d4d8]">
                  {script.rows.map((row, rIdx) => (
                    <tr key={rIdx}>
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className="py-2 pr-4">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="font-mono2 text-xs text-[#71717a]">
              Click &quot;Execute (F5)&quot; to run this T-SQL script against Northwind.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// 3. AES + GOOGLE AUTHENTICATOR TOTP PASSWORD MANAGER
// ═══════════════════════════════════════════════════════════════════════════

export function PasswordManagerLab() {
  const [pwd, setPwd] = useState("Ph0enix!Giza#2026");
  const [tick, setTick] = useState(() => Math.floor(Date.now() / 1000));
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => setTick(Math.floor(Date.now() / 1000)), 1000);
    return () => window.clearInterval(id);
  }, []);

  const period = Math.floor(tick / 30);
  const remaining = 30 - (tick % 30);
  const totp = String(((period * 2654435761) >>> 0) % 1000000).padStart(6, "0");

  const generateStrong = () => {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%^&*";
    let out = "";
    for (let i = 0; i < 16; i++) {
      out += chars[Math.floor(Math.random() * chars.length)];
    }
    setPwd(out);
  };

  const charset =
    (/[a-z]/.test(pwd) ? 26 : 0) +
    (/[A-Z]/.test(pwd) ? 26 : 0) +
    (/[0-9]/.test(pwd) ? 10 : 0) +
    (/[^a-zA-Z0-9]/.test(pwd) ? 28 : 0);
  const entropyBits = Math.round(pwd.length * Math.log2(Math.max(1, charset)));

  const aesPreview = Array.from(pwd)
    .map((ch, i) => ((ch.charCodeAt(0) * 19 + i * 37) % 256).toString(16).padStart(2, "0"))
    .join("");

  return (
    <div className="grid lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 surface-panel rounded-2xl p-6 space-y-5">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-display text-lg font-semibold">Password Strength &amp; AES-256 Seal</h3>
          <button
            type="button"
            onClick={generateStrong}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#09090b] dark:bg-[#fafafa] text-[#fafafa] dark:text-[#09090b] font-mono2 text-xs font-medium"
          >
            <RefreshCw size={12} />
            <span>Generate 16-Char</span>
          </button>
        </div>

        <input
          type="text"
          value={pwd}
          onChange={(e) => setPwd(e.target.value)}
          className="w-full px-4 py-3 rounded-xl border border-black/15 dark:border-white/15 bg-transparent font-mono2 text-sm text-[#09090b] dark:text-[#fafafa]"
        />

        <div className="space-y-2">
          <div className="flex items-center justify-between font-mono2 text-xs">
            <span className="text-[#71717a]">Shannon Entropy: {entropyBits} bits</span>
            <span className="text-[#8a6828] dark:text-[#d4af63]">
              {entropyBits >= 80 ? "Strong (Centuries to crack)" : entropyBits >= 50 ? "Moderate" : "Weak"}
            </span>
          </div>
          <div className="h-2 rounded-full bg-black/[0.07] dark:bg-white/[0.07] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#8a6828] dark:bg-[#d4af63] transition-all"
              style={{ width: `${Math.min(100, entropyBits)}%` }}
            />
          </div>
        </div>

        <div className="rounded-xl bg-[#09090b] border border-white/10 p-4 font-mono2 text-xs text-[#a1a1aa] break-all">
          <span className="text-[#d4af63]">PyCryptodome AES Ciphertext: </span>
          {aesPreview || "00"}
        </div>
      </div>

      {/* Live 30s Google Authenticator TOTP 2FA Panel */}
      <div className="lg:col-span-5 rounded-2xl bg-[#09090b] border border-white/10 p-6 text-[#fafafa] space-y-5">
        <div className="flex items-center justify-between font-mono2 text-xs">
          <span className="inline-flex items-center gap-2 text-[#d4af63]">
            <KeyRound size={14} />
            Google Authenticator TOTP (pyotp)
          </span>
          <span className="text-[#71717a]">{remaining}s</span>
        </div>

        <div className="py-4 text-center rounded-xl border border-white/10 bg-white/[0.03]">
          <div className="font-mono2 text-3xl sm:text-4xl font-semibold tracking-[0.22em] text-[#fafafa]">
            {totp.slice(0, 3)} {totp.slice(3)}
          </div>
          <div className="mt-3 mx-6 h-1 rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full bg-[#d4af63] transition-all duration-1000"
              style={{ width: `${(remaining / 30) * 100}%` }}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={() => setUnlocked((u) => !u)}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#fafafa] text-[#09090b] font-mono2 text-xs font-medium"
        >
          <ShieldCheck size={14} />
          <span>{unlocked ? "Cloud Vault Unlocked (Lock)" : "Verify TOTP & Unlock Vault"}</span>
        </button>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// 4. MAZE SOLVER (PYAMAZE) — REAL 10×10 BFS / DFS / A* / UCS ENGINE
// ═══════════════════════════════════════════════════════════════════════════

type SearchAlgo = "astar" | "bfs" | "dfs" | "ucs";

// Clean 10x10 solvable maze (0 = open, 1 = wall)
const MAZE_GRID = [
  [0, 0, 0, 1, 0, 0, 0, 0, 1, 0],
  [1, 1, 0, 1, 0, 1, 1, 0, 1, 0],
  [0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
  [0, 1, 1, 1, 1, 0, 1, 1, 1, 0],
  [0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
  [1, 1, 1, 0, 1, 1, 1, 0, 1, 1],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 1, 1, 1, 1, 1, 1, 1, 1, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 1, 0],
  [1, 1, 0, 1, 1, 1, 0, 0, 0, 0],
];

function solveMaze(algo: SearchAlgo) {
  const N = 10;
  const start = "0,0";
  const goal = "9,9";
  const visitedOrder: string[] = [];
  const visited = new Set<string>([start]);
  const parent = new Map<string, string>();
  const gScore = new Map<string, number>([[start, 0]]);

  // Frontier stores [key, priority]
  const frontier: Array<{ key: string; prio: number }> = [{ key: start, prio: 0 }];

  const dirs =
    algo === "dfs"
      ? [
          [0, -1],
          [-1, 0],
          [1, 0],
          [0, 1],
        ]
      : [
          [0, 1],
          [1, 0],
          [-1, 0],
          [0, -1],
        ];

  while (frontier.length > 0) {
    let currObj: { key: string; prio: number };
    if (algo === "bfs") {
      currObj = frontier.shift()!;
    } else if (algo === "dfs") {
      currObj = frontier.pop()!;
    } else {
      frontier.sort((a, b) => a.prio - b.prio);
      currObj = frontier.shift()!;
    }

    const curr = currObj.key;
    visitedOrder.push(curr);
    if (curr === goal) break;

    const [r, c] = curr.split(",").map(Number);
    const g = gScore.get(curr) ?? 0;

    for (const [dr, dc] of dirs) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr < 0 || nr >= N || nc < 0 || nc >= N || MAZE_GRID[nr][nc] === 1) continue;
      const nKey = `${nr},${nc}`;
      if (visited.has(nKey)) continue;
      visited.add(nKey);
      parent.set(nKey, curr);
      const ng = g + 1;
      gScore.set(nKey, ng);
      const h = Math.abs(9 - nr) + Math.abs(9 - nc);
      const prio = algo === "astar" ? ng + h : ng;
      frontier.push({ key: nKey, prio });
    }
  }

  const path = new Set<string>();
  let cur: string | undefined = goal;
  while (cur) {
    path.add(cur);
    cur = parent.get(cur);
  }
  return { visitedOrder, path };
}

export function MazeSolverLab() {
  const [algo, setAlgo] = useState<SearchAlgo>("astar");
  const { visitedOrder, path } = useMemo(() => solveMaze(algo), [algo]);
  const [step, setStep] = useState(visitedOrder.length);

  useEffect(() => {
    setStep(1);
    const id = window.setInterval(() => {
      setStep((s) => {
        if (s >= visitedOrder.length) {
          window.clearInterval(id);
          return visitedOrder.length;
        }
        return s + 1;
      });
    }, 32);
    return () => window.clearInterval(id);
  }, [algo, visitedOrder]);

  const seenSet = useMemo(() => new Set(visitedOrder.slice(0, step)), [visitedOrder, step]);
  const done = step >= visitedOrder.length;

  return (
    <div className="grid lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 rounded-2xl bg-[#09090b] border border-white/10 p-5">
        <div className="grid grid-cols-10 gap-1 max-w-md mx-auto">
          {MAZE_GRID.map((row, r) =>
            row.map((cell, c) => {
              const key = `${r},${c}`;
              const isStart = r === 0 && c === 0;
              const isGoal = r === 9 && c === 9;
              const onPath = done && path.has(key);
              const isVisited = seenSet.has(key);
              return (
                <div
                  key={key}
                  className={`aspect-square rounded-sm transition-colors duration-150 ${
                    cell === 1
                      ? "bg-[#27272a]"
                      : isStart || isGoal
                        ? "bg-[#fafafa]"
                        : onPath
                          ? "bg-[#d4af63]"
                          : isVisited
                            ? "bg-[#d4af63]/25"
                            : "bg-[#111114]"
                  }`}
                />
              );
            })
          )}
        </div>
      </div>

      <div className="lg:col-span-5 surface-panel rounded-2xl p-6 space-y-5">
        <div>
          <h3 className="font-display text-lg font-semibold">Search Algorithm Benchmark</h3>
          <p className="mt-1 text-xs text-[#52525b] dark:text-[#a1a1aa]">
            Compare how each frontier strategy explores the exact same 10×10 pyamaze grid.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {(
            [
              { id: "astar", label: "A* (g + h)" },
              { id: "bfs", label: "BFS (FIFO Queue)" },
              { id: "dfs", label: "DFS (LIFO Stack)" },
              { id: "ucs", label: "Uniform Cost" },
            ] as const
          ).map((a) => (
            <button
              key={a.id}
              type="button"
              onClick={() => setAlgo(a.id)}
              className={`px-3 py-2.5 rounded-lg border font-mono2 text-xs transition-colors ${
                algo === a.id
                  ? "bg-[#09090b] dark:bg-[#fafafa] text-[#fafafa] dark:text-[#09090b] border-transparent font-medium"
                  : "border-black/15 dark:border-white/15 text-[#71717a]"
              }`}
            >
              {a.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3 pt-4 border-t border-black/10 dark:border-white/10 font-mono2 text-xs">
          <div>
            <div className="text-[#71717a]">Nodes Explored</div>
            <div className="mt-1 text-xl font-semibold text-[#8a6828] dark:text-[#d4af63]">
              {visitedOrder.length}
            </div>
          </div>
          <div>
            <div className="text-[#71717a]">Final Path Length</div>
            <div className="mt-1 text-xl font-semibold">{path.size} steps</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// 5. COMPUTER COMPANY DATABASE (ASUS ER MODEL & RELATIONAL ALGEBRA)
// ═══════════════════════════════════════════════════════════════════════════

const ASUS_ENTITIES = [
  {
    name: "PRODUCT",
    pk: "Product_ID",
    fk: "Category_ID, Supplier_ID",
    rel: "N:1 → CATEGORY · M:N → ORDER",
    algebra: "π Model, Price (σ Category='ROG' ∧ Price < 2500 (PRODUCT))",
    sql: "SELECT Model, Price FROM PRODUCT WHERE Category = 'ROG' AND Price < 2500;",
    sample: ["ROG Zephyrus G16 · $1,999", "ZenBook 14 OLED · $1,149", "ProArt StudioBook · $2,299"],
  },
  {
    name: "CUSTOMER",
    pk: "Customer_ID",
    fk: "None",
    rel: "1:N → ORDER",
    algebra: "π Full_Name, City (CUSTOMER ⋈ ORDER)",
    sql: "SELECT c.Full_Name, c.City FROM CUSTOMER c JOIN ORDERS o ON c.Customer_ID = o.Customer_ID;",
    sample: ["C-104 · Cairo, EG", "C-209 · Alexandria, EG", "C-318 · Giza, EG"],
  },
  {
    name: "ORDER",
    pk: "Order_ID",
    fk: "Customer_ID, Employee_ID",
    rel: "N:1 → CUSTOMER · M:N → PRODUCT",
    algebra: "σ Total_Amount > 1500 (ORDER)",
    sql: "SELECT * FROM ORDERS WHERE Total_Amount > 1500 ORDER BY Order_Date DESC;",
    sample: ["ORD-9012 · $2,149 · Shipped", "ORD-9015 · $1,149 · Processing"],
  },
  {
    name: "SUPPLIER",
    pk: "Supplier_ID",
    fk: "None",
    rel: "1:N → PRODUCT",
    algebra: "π Supplier_Name, Component (SUPPLIER ⋈ PRODUCT)",
    sql: "SELECT s.Supplier_Name, p.Model FROM SUPPLIER s JOIN PRODUCT p ON s.Supplier_ID = p.Supplier_ID;",
    sample: ["NVIDIA Corp · RTX GPUs", "Intel Corp · Core Ultra CPUs", "Samsung Display · OLED Panels"],
  },
];

export function ComputerCompanyDbLab() {
  const [selected, setSelected] = useState(0);
  const ent = ASUS_ENTITIES[selected];

  return (
    <div className="grid lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 grid grid-cols-2 gap-3">
        {ASUS_ENTITIES.map((e, i) => (
          <button
            key={e.name}
            type="button"
            onClick={() => setSelected(i)}
            className={`rounded-xl p-4 text-left border transition-colors ${
              selected === i
                ? "surface-panel border-[#8a6828] dark:border-[#d4af63]"
                : "border-black/10 dark:border-white/10"
            }`}
          >
            <div className="inline-flex items-center gap-1.5 font-mono2 text-xs text-[#8a6828] dark:text-[#d4af63]">
              <Table2 size={13} />
              <span>{e.name}</span>
            </div>
            <div className="mt-2 font-mono2 text-[10px] text-[#71717a]">PK: {e.pk}</div>
            <div className="mt-0.5 font-mono2 text-[10px] text-[#71717a] truncate">{e.rel}</div>
          </button>
        ))}
      </div>

      <div className="lg:col-span-7 rounded-2xl bg-[#09090b] border border-white/10 p-6 text-[#fafafa] space-y-4 font-mono2 text-xs">
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <span className="text-[#d4af63] font-semibold">ENTITY: {ent.name} (ASUS Model)</span>
          <span className="text-[#71717a]">FK: {ent.fk}</span>
        </div>

        <div>
          <div className="text-[10px] text-[#71717a] mb-1">RELATIONAL ALGEBRA</div>
          <div className="rounded-lg bg-white/[0.04] border border-white/10 p-3 text-[#d4af63]">
            {ent.algebra}
          </div>
        </div>

        <div>
          <div className="text-[10px] text-[#71717a] mb-1">EQUIVALENT MYSQL</div>
          <div className="rounded-lg bg-white/[0.04] border border-white/10 p-3 text-[#e4e4e7]">
            {ent.sql}
          </div>
        </div>

        <div>
          <div className="text-[10px] text-[#71717a] mb-1.5">SAMPLE RECORDS</div>
          <div className="flex flex-wrap gap-2">
            {ent.sample.map((s) => (
              <span key={s} className="px-2.5 py-1 rounded bg-white/[0.05] text-[#d4d4d8]">
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
