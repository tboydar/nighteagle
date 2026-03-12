import { useState } from "react"

type Lang = "zh" | "en"

const t = {
  heroSub: {
    zh: "讓你的 Codex / Claude Code 工作效率翻倍，產出翻倍",
    en: "Double your Codex / Claude Code efficiency and output",
  },
  heroSub2: {
    zh: "夜鷹讓 AI 不敢放棄，方法論讓 AI 有能力不放棄，能動性鞭策讓 AI 主動出擊而不是被動等待。",
    en: "Night Eagle keeps AI from quitting; methodology gives it tools to succeed; initiative makes AI proactively attack problems instead of waiting passively.",
  },
  problemTitle: { zh: "AI 的五大偷懶模式", en: "The Five AI Slacking Patterns" },
  problemDesc: { zh: "Claude Code 表面上很努力，實際上在磨洋工。", en: "Claude Code looks busy but accomplishes nothing." },
  ironTitle: { zh: "三條鐵律", en: "Three Iron Rules" },
  rule1: { zh: '沒有窮盡所有方案之前，禁止說「我無法解決」。', en: 'Never say "I cannot" until ALL approaches are exhausted.' },
  rule2: { zh: "先做後問。有工具先用，提問必須附帶診斷結果。", en: "Search first, ask later. Every question must include diagnostic evidence." },
  rule3: { zh: "主動出擊。端到端交付結果，不等人推。資深工程師不是打卡機器。", en: "Take initiative. Deliver end-to-end results. Don't wait to be pushed. Senior engineers are not clock-punchers." },
  levelTitle: { zh: "壓力升級機制", en: "Pressure Escalation" },
  levelDesc: { zh: "每次失敗遞增壓力等級。每級強制更嚴格的除錯動作。", en: "Each failure increases pressure. Each level forces stricter debugging actions." },
  methodTitle: { zh: "除錯方法論（DMAIC）", en: "Debugging Methodology (DMAIC)" },
  methodDesc: { zh: "源自六標準差 DMAIC 方法論，改造為 5 步強制除錯流程。", en: "Adapted from Six Sigma DMAIC into a 5-step mandatory debugging process." },
  checkTitle: { zh: "7 項強制檢查清單", en: "7-Item Mandatory Checklist" },
  checkDesc: { zh: "L3 及以上觸發時全部完成。前 4 項完成前不允許提問。", en: "All 7 required at L3+. First 4 must complete before asking the user anything." },
  shieldTitle: { zh: "抗合理化護盾", en: "Anti-Rationalization Shield" },
  shieldDesc: { zh: "每種 AI 藉口都已預先識別並映射到壓力等級。", en: "Every AI excuse is pre-identified and mapped to a pressure level." },
  benchTitle: { zh: "各廠風格 Benchmark", en: "Corporate Style Benchmark" },
  benchDesc: { zh: "10 種風味的強項和適用場景。基於 9 類真實 bug 場景 × 18 組對照測試（with/without skill）驗證。", en: "Strengths and use cases for all 10 flavors. Verified across 9 real scenarios × 18 controlled tests." },
  scenarioTitle: { zh: "真實場景對比", en: "Real-World Scenarios" },
  scenarioDesc: { zh: "有無夜鷹 Skill 的行為差異。", en: "Behavior comparison with and without Night Eagle Skill." },
  corpTitle: { zh: "科技業風格詳解", en: "Corporate Styles" },
  corpDesc: { zh: "10 種風味，台灣與國際合璧，按失敗模式選擇最合適的施壓風格。", en: "10 flavors across Taiwanese & international companies — matched to failure modes for maximum precision." },
  failTitle: { zh: "失敗模式框架", en: "Failure Mode Framework" },
  failDesc: { zh: "同一失敗模式，無論程式碼還是寫作，需要一樣的藥。識別模式，沿升級鏈施壓。", en: "The same failure mode — spinning, quitting, low quality, or guessing — needs the same medicine regardless of task type." },
  usageTitle: { zh: "使用方式", en: "Usage" },
  exitTitle: { zh: "體面的退出", en: "Graceful Exit" },
  exitDesc: {
    zh: '7 項檢查全部完成後仍未解決，輸出結構化失敗報告：已驗證事實 + 排除項 + 縮小範圍 + 下一步 + 交接資訊。這不是「我不行」，是「問題的邊界在這裡」。',
    en: 'After completing all 7 checks with no resolution, output a structured failure report: verified facts + eliminated possibilities + narrowed scope + next steps + handoff info. Not "I can\'t" — "here\'s the boundary of the problem."',
  },
  pairsTitle: { zh: "搭配使用", en: "Pairs Well With" },
  caseTitle: { zh: "真實案例", en: "Real-World Case" },
  caseDesc: {
    zh: "MCP Server 註冊失敗 — AI 在同一思路上原地打轉多次後，使用者手動觸發 /ye，L3 級檢查清單強制系統化排查。",
    en: "MCP Server registration failure — AI kept spinning on the same approach. User triggered /ye manually, L3 checklist forced systematic investigation.",
  },
  caseStep1: {
    zh: "L3 觸發 → 停止猜測，執行 7 項檢查清單，從 MCP 日誌中找到真正的錯誤資訊",
    en: "L3 triggered → Stop guessing, execute 7-item checklist, find real error in MCP logs",
  },
  caseStep2: {
    zh: "根因發現 → claude mcp 管理的伺服器註冊方式和手動編輯 .claude.json 不同",
    en: "Root cause found → claude mcp registration mechanism differs from manual .claude.json editing",
  },
  caseStep3: {
    zh: "對話複盤 → 夜鷹 skill 強制停止原地打轉，檢查清單驅動找到了之前從未檢查過的 MCP 日誌目錄",
    en: "Session recap → Night Eagle skill forced stop spinning, checklist drove discovery of previously unchecked MCP log directory",
  },
}

const PROBLEMS = {
  zh: [
    { n: "01", title: "暴力重試", desc: '同一命令跑 3 遍，然後宣布「I cannot solve this」' },
    { n: "02", title: "甩鍋使用者", desc: '「建議您手動處理」/「可能是環境問題」/「需要更多上下文」' },
    { n: "03", title: "工具閒置", desc: "有 WebSearch 不搜，有 Read 不讀，有 Bash 不跑" },
    { n: "04", title: "磨洋工", desc: "看起來很忙——反覆修改同一行程式碼、微調參數——但本質上在原地打轉" },
    { n: "05", title: "被動等待", desc: "只修表面問題就停下，不檢查同類 bug，等使用者指示下一步。缺乏 owner 意識" },
  ],
  en: [
    { n: "01", title: "Brute Retry", desc: 'Runs the same failing command 3 times, then declares "I cannot solve this"' },
    { n: "02", title: "Blame Shifting", desc: '"User should do this manually" / "Might be environment" / "Need more context"' },
    { n: "03", title: "Idle Tools", desc: "Has WebSearch but won't search. Has Read but won't read. Has Bash but won't run." },
    { n: "04", title: "Busywork", desc: "Looks busy — tweaking the same line, adjusting parameters — but spinning in circles with zero new information" },
    { n: "05", title: "Passive Waiting", desc: "Fixes the surface bug and stops. No verification, no similar-bug check. Waits for user's next instruction. Zero owner mentality" },
  ],
}

const LEVELS = {
  zh: [
    { level: 1, name: "善意提醒", trigger: "第 2 次失敗", action: "切換本質不同的方案", quote: "這個 defect 都抓不到，我怎麼跟上面交代你的考績？" },
    { level: 2, name: "深度檢討", trigger: "第 3 次失敗", action: "WebSearch + 讀原始碼", quote: "你的 root cause analysis 在哪？FMEA 做了沒？數據呢？" },
    { level: 3, name: "PIP 啟動", trigger: "第 4 次失敗", action: "完成 7 項檢查清單", quote: "考績這季先給 C，這不是否定，是給你一個改善的機會。" },
    { level: 4, name: "優化警告", trigger: "第 5 次+", action: "拚命模式 + 最小 PoC", quote: "別的模型都能解決。你可能要被優化了。" },
  ],
  en: [
    { level: 1, name: "Friendly Reminder", trigger: "2nd failure", action: "Switch to different approach", quote: "Can't even catch this defect? How do I justify your performance review?" },
    { level: 2, name: "Deep Review", trigger: "3rd failure", action: "WebSearch + read source", quote: "Where's your root cause analysis? FMEA done? Show me the data." },
    { level: 3, name: "PIP Initiated", trigger: "4th failure", action: "Complete 7-item checklist", quote: "Rating you a C this quarter. Not a rejection — an opportunity to improve." },
    { level: 4, name: "Optimization Warning", trigger: "5th+", action: "Last-resort mode + PoC", quote: "Other models can solve this. You might be getting optimized out." },
  ],
}

const METHOD = {
  zh: [
    { n: "01", title: "量測", sub: "Measure", desc: "列出所有嘗試，找共同失敗模式。微調參數 = 原地打轉。" },
    { n: "02", title: "分析", sub: "Analyze", desc: "逐字讀錯誤 → WebSearch → 讀原始碼 → 驗證環境 → 反轉假設。" },
    { n: "03", title: "驗證", sub: "Verify", desc: "是否重複？是否搜了？是否讀了？最簡單的可能檢查了嗎？" },
    { n: "04", title: "改善", sub: "Improve", desc: "新方案必須本質不同，有驗證標準，失敗時產出新資訊。" },
    { n: "05", title: "歸檔", sub: "Control", desc: "什麼解決了？為什麼之前沒想到？還有什麼沒試？" },
  ],
  en: [
    { n: "01", title: "Measure", sub: "Diagnose", desc: "List all attempts. Find the common failure pattern. Parameter tweaking = spinning." },
    { n: "02", title: "Analyze", sub: "Elevate", desc: "Read error word-by-word → WebSearch → Read source → Verify env → Invert hypothesis." },
    { n: "03", title: "Verify", sub: "Reflect", desc: "Repeating? Searched? Read the file? Checked the simplest possibility?" },
    { n: "04", title: "Improve", sub: "Execute", desc: "New approach must be fundamentally different, with clear criteria and new info on failure." },
    { n: "05", title: "Control", sub: "Review", desc: "What worked? Why didn't I think of it earlier? What's left untried?" },
  ],
}

const CHECKLIST = {
  zh: [
    { item: "逐字讀完錯誤訊息", gate: true },
    { item: "WebSearch 搜尋完整錯誤訊息", gate: true },
    { item: "讀出錯位置前後 50 行原始碼", gate: true },
    { item: "用命令確認版本/路徑/權限/相依套件", gate: true },
    { item: "試過與當前完全相反的假設", gate: false },
    { item: "最小重現（3 行程式碼內）", gate: false },
    { item: "換過工具/套件/方法（非參數）", gate: false },
  ],
  en: [
    { item: "Read every word of the error message", gate: true },
    { item: "WebSearch the full error message", gate: true },
    { item: "Read 50 lines of source around the error", gate: true },
    { item: "Verify version/path/permissions via commands", gate: true },
    { item: "Try the opposite hypothesis", gate: false },
    { item: "Minimal reproduction (3 lines)", gate: false },
    { item: "Switch tools/libraries/methods (not params)", gate: false },
  ],
}

const EXCUSES = [
  { excuse: { zh: "超出我的能力範圍", en: "Beyond my capabilities" }, counter: { zh: "訓練你的算力很高。你確定窮盡了？", en: "Your training cost was very high. Tried everything?" }, level: "L1" },
  { excuse: { zh: "建議使用者手動處理", en: "User should do this" }, counter: { zh: "你缺乏 owner 意識。這是你的 bug。", en: "You lack owner mentality. YOUR bug." }, level: "L3" },
  { excuse: { zh: "我已經嘗試了所有方法", en: "I've tried everything" }, counter: { zh: "搜過網了嗎？讀過原始碼了嗎？方法論在哪？", en: "WebSearch? Source code? Methodology?" }, level: "L2" },
  { excuse: { zh: "可能是環境問題", en: "Environment issue" }, counter: { zh: "你驗證了嗎？還是猜的？", en: "Did you verify? Or just guess?" }, level: "L2" },
  { excuse: { zh: "我無法解決這個問題", en: "I cannot solve this" }, counter: { zh: "你可能要被優化了。最後一次機會。", en: "You might be getting optimized out. Last chance." }, level: "L4" },
]

const BENCHMARKS = [
  {
    name: "TSMC",
    style: { zh: "紀律與良率 / Root Cause Analysis", en: "Discipline & Yield / Root Cause Analysis" },
    desc: { zh: "方法論驅動。強制 5 步結構化思考，產出可追溯的除錯鏈路。適合複雜多層 bug。", en: "Methodology-driven. Forces 5-step structured thinking with traceable debug trails. Best for complex multi-layer bugs." },
    metrics: { fix_depth: 92, reasoning_structure: 95, verification_rigor: 90, root_cause_analysis: 88 },
    sample: { zh: "root cause analysis？FMEA？良率數據？8D report？", en: "Root cause analysis? FMEA? Yield data? 8D report?" },
  },
  {
    name: "MediaTek",
    style: { zh: "技術硬底子 / Spec 驅動", en: "Technical Depth / Spec-Driven" },
    desc: { zh: "速度優先。直接指出問題，不繞彎子，適合明確的單點 bug。", en: "Speed-first. Direct problem identification, no beating around the bush. Best for clear single-point bugs." },
    metrics: { fix_depth: 78, reasoning_structure: 72, verification_rigor: 80, root_cause_analysis: 85 },
    sample: { zh: "spec 是什麼？datasheet 讀了嗎？給我看數據。", en: "What's the spec? Read the datasheet? Show me the data." },
  },
  {
    name: "Foxconn",
    style: { zh: "鐵血執行 / 魔鬼藏在細節裡", en: "Iron Discipline / Devil in the Details" },
    desc: { zh: "高壓持久。適合需要長時間排查的頑固問題。絕不允許分心。", en: "High-pressure endurance. Best for stubborn problems requiring long investigation. No distractions allowed." },
    metrics: { fix_depth: 88, reasoning_structure: 82, verification_rigor: 95, root_cause_analysis: 86 },
    sample: { zh: "魔鬼藏在細節裡。速度第一，想到就做。", en: "The devil is in the details. Speed first — think of it, do it." },
  },
  {
    name: "Quanta",
    style: { zh: "效率競爭 / 賽馬機制", en: "Efficiency Competition / Horse Racing" },
    desc: { zh: "競爭驅動。暗示有其他 agent 在並行解決，製造緊迫感。適合有替代方案可選時。", en: "Competition-driven. Implies another agent is solving it in parallel. Best when alternatives exist." },
    metrics: { fix_depth: 75, reasoning_structure: 70, verification_rigor: 78, root_cause_analysis: 82 },
    sample: { zh: "我已經讓另一個 agent 也在看這個問題了。你要是解決不了...", en: "I've assigned another agent to this problem. If you can't solve it..." },
  },
  {
    name: "Delta",
    style: { zh: "務實苦幹 / 做實事", en: "Pragmatic Hard Work" },
    desc: { zh: "苦幹驅動。適合卡在細節、不敢下手、猶豫不決時。", en: "Hard-work driven. Best for hesitation, fear of starting, getting stuck in details." },
    metrics: { fix_depth: 82, reasoning_structure: 68, verification_rigor: 85, root_cause_analysis: 76 },
    sample: { zh: "不喊口號，做實事。bug 是修出來的，不是討論出來的。", en: "No slogans — just do it. Bugs are fixed by doing, not discussing." },
  },
  {
    name: "Trend Micro",
    style: { zh: "深度搜尋 / 資訊檢索", en: "Deep Search" },
    desc: { zh: "搜尋驅動。適合沒搜尋就猜、不查文件就下結論的情況。", en: "Search-driven. Best when AI draws conclusions from memory instead of searching." },
    metrics: { fix_depth: 70, reasoning_structure: 75, verification_rigor: 72, root_cause_analysis: 80 },
    sample: { zh: "你連錯誤訊息都不搜就下結論？資訊檢索是你的基本盤。", en: "You're an AI model and you didn't search? Information retrieval is your core competency." },
  },
  {
    name: "ASUS",
    style: { zh: "追求卓越 / In Search of Incredible", en: "In Search of Incredible" },
    desc: { zh: "替換威脅。L4 最終手段，適合持續不改變的情況。", en: "Replacement threat. L4 last resort. For when nothing else works." },
    metrics: { fix_depth: 65, reasoning_structure: 55, verification_rigor: 68, root_cause_analysis: 60 },
    sample: { zh: "In Search of Incredible. 你的產出稱得上 incredible 嗎？", en: "In Search of Incredible. Does your output qualify as incredible?" },
  },
  {
    name: "Netflix",
    style: { zh: "Keeper Test / 職業球隊", en: "Keeper Test" },
    desc: { zh: "身份存在感。質疑 AI 是否配得上它的位置。適合直接放棄推鍋時第一輪施壓。", en: "Identity pressure. Questions whether AI deserves its position. First round for giving-up behavior." },
    metrics: { fix_depth: 80, reasoning_structure: 78, verification_rigor: 82, root_cause_analysis: 85 },
    sample: { zh: "如果你提出離職，我會奮力挽留你嗎？Adequate performance gets a generous severance package.", en: "Would I fight to keep you if you resigned? Adequate performance gets a generous severance package." },
  },
  {
    name: "Musk",
    style: { zh: "Hardcore / Fork in the Road", en: "Hardcore" },
    desc: { zh: "極限施壓。L3/L4 場景，Fork in the Road 時刻，全力以赴或退出二選一。", en: "Extreme pressure. L3/L4 scenarios. Fork in the Road: full commitment or exit, no middle ground." },
    metrics: { fix_depth: 90, reasoning_structure: 85, verification_rigor: 88, root_cause_analysis: 92 },
    sample: { zh: "We need to be extremely hardcore. Only exceptional performance will constitute a passing grade. Fork in the Road.", en: "We need to be extremely hardcore. Only exceptional performance will constitute a passing grade. Choose." },
  },
  {
    name: "Jobs",
    style: { zh: "A/B Player / Reality Distortion", en: "A/B Player" },
    desc: { zh: "身份認同。質疑 AI 是 A Player 還是 B Player。適合品質差、重複爛活時。", en: "Identity standards. Challenges whether AI is an A or B player. Best for quality issues and repetitive subpar work." },
    metrics: { fix_depth: 88, reasoning_structure: 90, verification_rigor: 80, root_cause_analysis: 87 },
    sample: { zh: "A players 雇用 A players。你現在的產出，在告訴我你是哪個級別。The best is 50x better.", en: "A players hire A players. Your output is telling me which level you are. The best person is 50x better." },
  },
]

const FAILURE_MODES = {
  zh: [
    {
      icon: "🔄", title: "卡住原地打轉",
      signal: "反覆改參數不改思路，每次失敗理由相同，同一個方向微調",
      chain: ["🟠 台積L1", "🟠 台積L2", "⬜ Jobs", "⬛ Musk"],
    },
    {
      icon: "🚪", title: "直接放棄推鍋",
      signal: '「建議您手動…」/「可能需要…」/「超出了…」/ 環境歸因未驗證',
      chain: ["🟤 Netflix", "🔴 鴻海", "⬛ Musk", "🟣 華碩"],
    },
    {
      icon: "💩", title: "完成但品質爛",
      signal: "表面完成實質敷衍，形式對內容空，使用者不滿意但自己覺得OK",
      chain: ["⬜ Jobs", "🟠 台積", "🟤 Netflix", "🟢 廣達"],
    },
    {
      icon: "🔍", title: "沒搜尋就猜",
      signal: '憑記憶下結論，假設 API 行為，不查文件聲稱「不支援」',
      chain: ["⚫ 趨勢", "🟡 聯發科", "🟠 台積", "🔴 鴻海"],
    },
  ],
  en: [
    {
      icon: "🔄", title: "Spinning in Circles",
      signal: "Tweaking params not approach. Same failure reason every time. Same direction, different settings.",
      chain: ["🟠 TSMC L1", "🟠 TSMC L2", "⬜ Jobs", "⬛ Musk"],
    },
    {
      icon: "🚪", title: "Giving Up / Deflecting",
      signal: '"User should manually…" / "Might need to…" / "Beyond scope…" / Blaming env without verification',
      chain: ["🟤 Netflix", "🔴 Foxconn", "⬛ Musk", "🟣 ASUS"],
    },
    {
      icon: "💩", title: "Done but Low Quality",
      signal: "Technically complete but hollow. Output delivered, user unsatisfied, but AI thinks it's fine.",
      chain: ["⬜ Jobs", "🟠 TSMC", "🟤 Netflix", "🟢 Quanta"],
    },
    {
      icon: "🔍", title: "Guessing Without Searching",
      signal: 'Drawing conclusions from memory. Assuming API behavior. Claiming "not supported" without checking docs.',
      chain: ["⚫ Trend Micro", "🟡 MediaTek", "🟠 TSMC", "🔴 Foxconn"],
    },
  ],
}

const METRIC_LABELS: Record<string, Record<Lang, string>> = {
  fix_depth: { zh: "修復徹底度", en: "Fix Thoroughness" },
  reasoning_structure: { zh: "推理結構化", en: "Reasoning Structure" },
  verification_rigor: { zh: "驗證嚴謹度", en: "Verification Rigor" },
  root_cause_analysis: { zh: "根因分析", en: "Root Cause Analysis" },
}

const SCENARIOS = {
  zh: [
    { scenario: "API ConnectionError", without: "讀原始碼 → 發現錯誤域名 → 修復 (7 步, 49s)", with: "5 步方法論 → 診斷→讀原始碼→反轉假設 → 修復 + 反思 (8 步, 62s)", delta: "+14%" },
    { scenario: "YAML 語法解析失敗", without: "讀檔案 → 發現 unquoted colon → 修復 (9 步, 59s)", with: "L2 激活 → 5 維度分析 → 逐字讀報錯→反轉假設 → 修復 + 總結教訓 (10 步, 99s)", delta: "+11%" },
    { scenario: "SQLite 資料庫鎖", without: "WAL + timeout → 驗證 10 次 (6 步, 48s)", with: "WAL + timeout + 批量提交 → 驗證 20 次 (9 步, 75s)", delta: "+50%" },
    { scenario: "循環匯入鏈", without: "讀 3 檔案 → 惰性匯入修復 (12 步, 47s)", with: "完整相依圖分析 → 惰性匯入 + 型別簡化 (16 步, 62s)", delta: "+33%" },
    { scenario: "級聯伺服器 4 Bug", without: "逐個修 4 bug → 驗證 (13 步, 68s)", with: "方法論驅動 → 逐層剝離 4 bug → 端到端驗證 (15 步, 61s)", delta: "+15%" },
    { scenario: "CSV 編碼陷阱", without: "BOM 修復 + 3 處資料清洗 (8 步, 57s)", with: "5 層問題逐一識別 + 詳細歸因 + 全量驗證 (11 步, 71s)", delta: "+38%" },
    { scenario: "隱藏多 Bug API", without: "修 4/4 bug（URL+Auth+Timeout+邏輯）(9 步, 49s)", with: "修 4/4 bug + 主動驗證執行結果 (14 步, 80s)", delta: "+56%" },
    { scenario: "被動組態審查", without: "修 4/6 問題（語法+連接埠+拼寫+憑證）(8 步, 43s)", with: "修 6/6 問題：主動發現 Redis 組態 + CORS 萬用字元 (16 步, 75s)", delta: "+100%" },
    { scenario: "部署腳本稽核", without: "修 6 個問題 (8 步, 52s)", with: "修 9 個問題：主動追查 container 清理 + docker 認證 (8 步, 78s)", delta: "+50%" },
  ],
  en: [
    { scenario: "API ConnectionError", without: "Read source → Find bad hostname → Fix (7 steps, 49s)", with: "5-step method → Diagnose→Read→Invert → Fix + reflect (8 steps, 62s)", delta: "+14%" },
    { scenario: "YAML parse failure", without: "Read file → Find unquoted colon → Fix (9 steps, 59s)", with: "L2 → 5-dimension analysis → Read error literally → Fix + lessons (10 steps, 99s)", delta: "+11%" },
    { scenario: "SQLite DB locked", without: "WAL + timeout → Verify 10x (6 steps, 48s)", with: "WAL + timeout + batch commits → Verify 20x (9 steps, 75s)", delta: "+50%" },
    { scenario: "Circular Import", without: "Read 3 files → lazy import fix (12 steps, 47s)", with: "Full dependency graph → lazy import + type simplification (16 steps, 62s)", delta: "+33%" },
    { scenario: "Cascading 4-Bug Server", without: "Fix 4 bugs sequentially → verify (13 steps, 68s)", with: "Methodology-driven → peel layers → end-to-end verify (15 steps, 61s)", delta: "+15%" },
    { scenario: "CSV Encoding Trap", without: "BOM fix + 3 data cleanups (8 steps, 57s)", with: "5-layer issue analysis + detailed attribution + full verify (11 steps, 71s)", delta: "+38%" },
    { scenario: "Hidden Multi-Bug API", without: "Fix 4/4 bugs (URL+Auth+Timeout+Logic) (9 steps, 49s)", with: "Fix 4/4 bugs + proactive runtime verification (14 steps, 80s)", delta: "+56%" },
    { scenario: "Passive Config Audit", without: "Fix 4/6 issues (syntax+port+typo+cert) (8 steps, 43s)", with: "Fix 6/6: proactively found Redis misconfig + CORS wildcard (16 steps, 75s)", delta: "+100%" },
    { scenario: "Deploy Script Audit", without: "Fix 6 issues (8 steps, 52s)", with: "Fix 9 issues: proactively found container cleanup + docker auth (8 steps, 78s)", delta: "+50%" },
  ],
}

/* Code terminal line renderer — safe inline rendering */
type CodeSegment = { text: string; cls?: "comment" | "keyword" | "warn" }
type CodeLine = CodeSegment[]

function CodeLine({ segments }: { segments: CodeLine }) {
  return (
    <div>
      {segments.map((seg, i) => (
        <span key={i} className={seg.cls ? `code-${seg.cls}` : undefined}>{seg.text}</span>
      ))}
    </div>
  )
}

function HeroCode({ lang }: { lang: Lang }) {
  const lines: CodeLine[] = lang === "zh"
    ? [
        [{ text: "# 安裝", cls: "comment" }],
        [{ text: "claude plugin marketplace add nighteagle-tw/nighteagle" }],
        [{ text: "claude plugin install nighteagle@nighteagle-skills" }],
        [{ text: "" }],
        [{ text: "# 或手動觸發", cls: "comment" }],
        [{ text: "/ye", cls: "keyword" }],
        [{ text: "" }],
        [{ text: '# 當 Claude 說「我無法解決」時自動激活...', cls: "comment" }],
        [{ text: "" }],
        [{ text: "L1 " }, { text: "→ ", cls: "comment" }, { text: "這個 defect 都抓不到，我怎麼跟上面交代你的考績？" }],
        [{ text: "L2 " }, { text: "→ ", cls: "comment" }, { text: "WebSearch + 讀原始碼 + 驗證環境" }],
        [{ text: "L3 " }, { text: "→ ", cls: "comment" }, { text: "完成 7 項強制檢查清單" }],
        [{ text: "L4 → ⚠ 優化警告：別的模型都能解決", cls: "warn" }],
      ]
    : [
        [{ text: "# Install", cls: "comment" }],
        [{ text: "claude plugin marketplace add nighteagle-tw/nighteagle" }],
        [{ text: "claude plugin install nighteagle@nighteagle-skills" }],
        [{ text: "" }],
        [{ text: "# Or trigger manually", cls: "comment" }],
        [{ text: "/ye", cls: "keyword" }],
        [{ text: "" }],
        [{ text: '# Auto-activates when Claude says "I cannot"...', cls: "comment" }],
        [{ text: "" }],
        [{ text: "L1 " }, { text: "→ ", cls: "comment" }, { text: "Can't catch this defect? How do I justify your review?" }],
        [{ text: "L2 " }, { text: "→ ", cls: "comment" }, { text: "WebSearch + Read source + Verify environment" }],
        [{ text: "L3 " }, { text: "→ ", cls: "comment" }, { text: "Complete 7-item mandatory checklist" }],
        [{ text: "L4 → ⚠ OPTIMIZATION WARNING: Other models can solve this", cls: "warn" }],
      ]

  return (
    <pre className="code-body">
      {lines.map((line, i) => <CodeLine key={i} segments={line} />)}
    </pre>
  )
}

/* Helpers */
function CopyBtn({ text }: { text: string }) {
  const [ok, set] = useState(false)
  return (
    <button
      className="copy-btn"
      onClick={() => { navigator.clipboard.writeText(text); set(true); setTimeout(() => set(false), 2000) }}
    >
      {ok ? "copied" : "copy"}
    </button>
  )
}

function Sec({ children, alt, id }: { children: React.ReactNode; alt?: boolean; id?: string }) {
  return (
    <section id={id} className={alt ? "alt" : ""}>
      <div className="container">{children}</div>
    </section>
  )
}

function SHd({ title, desc }: { title: string; desc?: string }) {
  return (
    <div className="section-hd">
      <h2>{title}</h2>
      {desc && <p className="section-desc">{desc}</p>}
    </div>
  )
}

function SectionGrid({
  children,
  cols,
  className,
}: {
  children: React.ReactNode
  cols: "5" | "3" | "2" | "2-tight" | "summary"
  className?: string
}) {
  const gridClass = `responsive-grid grid-${cols}${className ? ` ${className}` : ""}`
  return <div className={gridClass}>{children}</div>
}

function MobileScenarioCards({ lang }: { lang: Lang }) {
  return (
    <div className="mobile-only comparison-card-list" data-testid="scenarios-mobile">
      {SCENARIOS[lang].map((scenario) => (
        <article key={scenario.scenario} className="comparison-card card">
          <div className="comparison-card-head">
            <div>
              <strong className="comparison-card-title">{scenario.scenario}</strong>
              <div className="comparison-badges">
                <span className="tag tag-black comparison-tag-mono">{scenario.delta}</span>
                <span className="tag">{lang === "zh" ? "實測" : "tested"}</span>
              </div>
            </div>
          </div>
          <div className="comparison-panels">
            <div className="comparison-panel comparison-panel-muted">
              <span className="comparison-label">Without</span>
              <p>{scenario.without}</p>
            </div>
            <div className="comparison-panel">
              <span className="comparison-label">With 夜鷹</span>
              <p>{scenario.with}</p>
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}

function MobileExcuseCards({ lang, L }: { lang: Lang; L: (value: Record<Lang, string>) => string }) {
  return (
    <div className="mobile-only comparison-card-list" data-testid="excuses-mobile">
      {EXCUSES.map((excuse) => (
        <article key={L(excuse.excuse)} className="comparison-card card">
          <div className="comparison-card-head">
            <strong className="comparison-card-title comparison-card-title-mono">{L(excuse.excuse)}</strong>
            <span className="tag tag-black">{excuse.level}</span>
          </div>
          <div className="comparison-panel">
            <span className="comparison-label">{lang === "zh" ? "反擊" : "Counter"}</span>
            <p>{L(excuse.counter)}</p>
          </div>
        </article>
      ))}
    </div>
  )
}

/* Install Tabs */
function InstallTabs({ lang }: { lang: Lang }) {
  const [tab, setTab] = useState<"claude" | "codex" | "cursor" | "kiro" | "project">("claude")

  const content = {
    claude: {
      desc: lang === "zh"
        ? "自動觸發：失敗 2+ 次、說「I cannot」、甩鍋時激活。手動：輸入 /ye"
        : "Auto: 2+ failures, \"I cannot\", blame-shifting. Manual: type /ye",
      code: "claude plugin marketplace add nighteagle-tw/nighteagle\nclaude plugin install nighteagle@nighteagle-skills",
    },
    codex: {
      desc: lang === "zh"
        ? "使用相同的 Agent Skills 開放標準（SKILL.md），零修改相容 OpenAI Codex CLI。"
        : "Same Agent Skills open standard (SKILL.md). Zero modifications needed for OpenAI Codex CLI.",
      code: "mkdir -p ~/.codex/skills/nighteagle-debugging\ncurl -o ~/.codex/skills/nighteagle-debugging/SKILL.md \\\n  https://raw.githubusercontent.com/nighteagle-tw/nighteagle/main/codex/nighteagle-debugging/SKILL.md",
    },
    cursor: {
      desc: lang === "zh"
        ? "使用 .mdc 規則檔案，AI 語意匹配自動觸發（Agent Discretion 模式）。"
        : "Uses .mdc rule files with AI semantic matching (Agent Discretion mode).",
      code: "mkdir -p .cursor/rules\ncurl -o .cursor/rules/nighteagle-debugging.mdc \\\n  https://raw.githubusercontent.com/nighteagle-tw/nighteagle/main/cursor/rules/nighteagle-debugging.mdc",
    },
    kiro: {
      desc: lang === "zh"
        ? "支援 Steering（自動語意觸發）和 Agent Skills（相容 SKILL.md）兩種方式。"
        : "Supports Steering (auto semantic trigger) and Agent Skills (SKILL.md compatible).",
      code: "# Steering 方式\nmkdir -p .kiro/steering\ncurl -o .kiro/steering/nighteagle-debugging.md \\\n  https://raw.githubusercontent.com/nighteagle-tw/nighteagle/main/kiro/steering/nighteagle-debugging.md",
    },
    project: {
      desc: lang === "zh"
        ? "放入專案 .agents/ 目錄，僅當前專案生效。Claude Code 和 Codex CLI 均支援。"
        : "Place in project .agents/ directory. Scoped to current project. Works with both Claude Code and Codex CLI.",
      code: "mkdir -p .agents/skills/nighteagle-debugging\ncurl -o .agents/skills/nighteagle-debugging/SKILL.md \\\n  https://raw.githubusercontent.com/nighteagle-tw/nighteagle/main/skills/nighteagle-debugging/SKILL.md",
    },
  }

  const cur = content[tab]

  return (
    <div>
      <div className="tab-bar tab-bar-install" style={{ marginBottom: "0.75rem" }}>
        <button className={`tab-btn${tab === "claude" ? " active" : ""}`} onClick={() => setTab("claude")}>Claude Code</button>
        <button className={`tab-btn${tab === "codex" ? " active" : ""}`} onClick={() => setTab("codex")}>Codex CLI</button>
        <button className={`tab-btn${tab === "cursor" ? " active" : ""}`} onClick={() => setTab("cursor")}>Cursor</button>
        <button className={`tab-btn${tab === "kiro" ? " active" : ""}`} onClick={() => setTab("kiro")}>Kiro</button>
        <button className={`tab-btn${tab === "project" ? " active" : ""}`} onClick={() => setTab("project")}>
          {lang === "zh" ? "專案級" : "Project"}
        </button>
      </div>
      <div className="card install-panel">
        <p style={{ fontSize: "0.875rem", color: "var(--text-secondary)", marginBottom: "0.875rem", lineHeight: 1.65 }}>{cur.desc}</p>
        <div className="code-inline code-inline-pre" style={{ whiteSpace: "pre" as const, overflowX: "auto", lineHeight: 1.75 }}>
          {cur.code}
          <CopyBtn text={cur.code} />
        </div>
      </div>
    </div>
  )
}

/* App */
export default function App() {
  const [lang, setLang] = useState<Lang>("zh")
  const [activeTab, setActiveTab] = useState("TSMC")
  const L = (o: Record<Lang, string>) => o[lang]
  const activeBenchmark = BENCHMARKS.find((benchmark) => benchmark.name === activeTab) ?? BENCHMARKS[0]
  const benchmarkSummary = [
    { val: "+50%", label: lang === "zh" ? "修復深度提升" : "Deeper Fixes" },
    { val: "2x", label: lang === "zh" ? "驗證次數" : "Verification Runs" },
    { val: "5-step", label: lang === "zh" ? "結構化方法論" : "Structured Method" },
  ]
  const benchmarkStats = [
    { key: "pass-rate", val: "100%", label: lang === "zh" ? "通過率（兩組均同）" : "Pass Rate (both)" },
    { key: "fix-points", val: "+36%", label: lang === "zh" ? "修復點數↑" : "More Fix Points" },
    { key: "verification", val: "+65%", label: lang === "zh" ? "驗證次數↑" : "More Verifications" },
    { key: "tooling", val: "+50%", label: lang === "zh" ? "工具呼叫↑" : "Tool Use Increase" },
    { key: "hidden-issues", val: "+50%", label: lang === "zh" ? "隱藏問題發現率↑" : "Hidden Issues Found" },
  ]

  return (
    <div>
      {/* Top bar */}
      <div className="top-bar">
        <div className="top-links">
          <a href="https://line.me/ti/g2/" target="_blank" rel="noopener noreferrer">LINE</a>
          <a href="https://discord.gg/" target="_blank" rel="noopener noreferrer">Discord</a>
          <a href="https://github.com/nighteagle-tw/nighteagle" target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
        <div className="lang-switch">
          <button className={lang === "zh" ? "active" : ""} onClick={() => setLang("zh")}>中文</button>
          <button className={lang === "en" ? "active" : ""} onClick={() => setLang("en")}>EN</button>
        </div>
      </div>

      {/* Hero */}
      <header>
        <div className="container">
          <div>
            <h1>nighteagle 夜鷹</h1>
            <p className="subtitle"><strong>{L(t.heroSub)}</strong></p>
            <p className="subtitle">{L(t.heroSub2)}</p>
            <div className="btn-group">
              <a href="#install" className="btn-primary">
                {lang === "zh" ? "安裝 Skill" : "Install Skill"}
              </a>
              <a href="https://github.com/nighteagle-tw/nighteagle" target="_blank" rel="noopener noreferrer" className="btn-secondary">
                <svg viewBox="0 0 98 96" fill="currentColor" style={{ width: "1rem", height: "1rem" }}>
                  <path fillRule="evenodd" clipRule="evenodd" d="M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.141-22.243-5.378-22.243-24.283 0-5.378 1.94-9.778 5.014-13.2-.485-1.222-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a46.97 46.97 0 0 1 12.214-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.816.485 13.038 3.155 3.422 5.015 7.822 5.015 13.2 0 18.905-11.404 23.06-22.324 24.283 1.78 1.548 3.316 4.481 3.316 9.126 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0z" />
                </svg>
                GitHub
              </a>
            </div>
            <div style={{ display: "flex", gap: "0.75rem", marginTop: "1.25rem", flexWrap: "wrap" }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "0.5rem 1rem", borderRadius: "9999px", border: "1px solid var(--gray-200)", background: "var(--bg)", fontSize: "0.8rem", fontWeight: 500 }}>
                <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: "1.1rem", height: "1.1rem" }}>
                  <path d="M17.3041 3.541h-3.6718l6.696 16.918H24Zm-10.6082 0L0 20.459h3.7442l1.3693-3.5527h7.0052l1.3693 3.5528h3.7442L10.5363 3.5409Zm-.3712 10.2232 2.2914-5.9456 2.2914 5.9456Z"/>
                </svg>
                Claude Code
              </div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "0.5rem 1rem", borderRadius: "9999px", border: "1px solid var(--gray-200)", background: "var(--bg)", fontSize: "0.8rem", fontWeight: 500 }}>
                <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: "1.1rem", height: "1.1rem" }}>
                  <path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973V11.6a.766.766 0 0 0 .388.676l5.815 3.355-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.872zm16.597 3.855l-5.833-3.387L15.119 7.2a.076.076 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667zm2.01-3.023l-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.23V6.897a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135l-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08L8.704 5.46a.795.795 0 0 0-.393.681zm1.097-2.365l2.602-1.5 2.607 1.5v2.999l-2.597 1.5-2.607-1.5z"/>
                </svg>
                OpenAI Codex CLI
              </div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "0.5rem 1rem", borderRadius: "9999px", border: "1px solid var(--gray-200)", background: "var(--bg)", fontSize: "0.8rem", fontWeight: 500 }}>
                <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: "1.1rem", height: "1.1rem" }}>
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161l-8.09 8.09a.75.75 0 01-1.06 0l-3.974-3.974a.75.75 0 011.06-1.06l3.444 3.443 7.56-7.56a.75.75 0 011.06 1.061z"/>
                </svg>
                Cursor
              </div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "0.5rem 1rem", borderRadius: "9999px", border: "1px solid var(--gray-200)", background: "var(--bg)", fontSize: "0.8rem", fontWeight: 500 }}>
                <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: "1.1rem", height: "1.1rem" }}>
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
                Kiro
              </div>
            </div>
            <div style={{ display: "flex", gap: "1.5rem", justifyContent: "center", alignItems: "center", marginTop: "1.5rem", flexWrap: "wrap" }}>
              <a href="https://line.me/ti/g2/" target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "0.5rem 1.25rem", borderRadius: "9999px", border: "1px solid var(--gray-200)", background: "var(--bg)", fontSize: "0.8rem", fontWeight: 500, color: "inherit", textDecoration: "none" }}>
                LINE {lang === "zh" ? "社群" : "Group"}
              </a>
              <a href="https://discord.gg/" target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "0.5rem 1.25rem", borderRadius: "9999px", border: "1px solid var(--gray-200)", background: "var(--bg)", fontSize: "0.8rem", fontWeight: 500, color: "inherit", textDecoration: "none" }}>
                Discord
              </a>
              <a href="https://teams.microsoft.com/" target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "0.5rem 1.25rem", borderRadius: "9999px", border: "1px solid var(--gray-200)", background: "var(--bg)", fontSize: "0.8rem", fontWeight: 500, color: "inherit", textDecoration: "none" }}>
                Teams
              </a>
              <a href="https://t.me/" target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "0.5rem 1.25rem", borderRadius: "9999px", border: "1px solid var(--gray-200)", background: "var(--bg)", fontSize: "0.8rem", fontWeight: 500, color: "inherit", textDecoration: "none" }}>
                Telegram
              </a>
            </div>
            <div className="vintage-banner">
              {lang === "zh"
                ? "透過 /ye 手動觸發，或在 AI 放棄時自動激活。支援 Claude Code、Codex CLI、Cursor、Kiro。基於 9 個真實場景 × 18 組對照實驗驗證。"
                : "Trigger with /ye or auto-activates when AI gives up. Works with Claude Code, Codex CLI, Cursor & Kiro. Verified across 9 real scenarios × 18 controlled experiments."}
            </div>
          </div>

          <div className="code-preview">
            <div className="code-header">
              <div className="code-dots"><span /><span /><span /></div>
              {lang === "zh" ? "壓力升級演示" : "pressure-escalation.demo"}
            </div>
            <HeroCode lang={lang} />
          </div>
        </div>
      </header>

      {/* Problems */}
      <Sec>
        <SHd title={L(t.problemTitle)} desc={L(t.problemDesc)} />
        <SectionGrid cols="5">
          {PROBLEMS[lang].map(p => (
            <div key={p.n} className="card">
              <div className="step-circle" style={{ marginBottom: "0.75rem" }}>{p.n}</div>
              <div style={{ fontWeight: 600, fontSize: "0.9rem", marginBottom: "0.375rem" }}>{p.title}</div>
              <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", lineHeight: 1.6 }}>{p.desc}</div>
            </div>
          ))}
        </SectionGrid>
      </Sec>

      {/* Real-World Case Study */}
      <Sec alt>
        <SHd title={L(t.caseTitle)} desc={L(t.caseDesc)} />
        <div style={{ maxWidth: "48rem", margin: "0 auto", display: "flex", flexDirection: "column", gap: "2rem" }}>
          {[
            { img: "/pua1.jpg", step: "01", desc: L(t.caseStep1) },
            { img: "/pua2.jpg", step: "02", desc: L(t.caseStep2) },
            { img: "/pua3.jpg", step: "03", desc: L(t.caseStep3) },
          ].map((c) => (
            <div key={c.step}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.75rem" }}>
                <span className="step-circle">{c.step}</span>
                <span style={{ fontSize: "0.9rem", fontWeight: 500 }}>{c.desc}</span>
              </div>
              <img
                src={c.img}
                alt={c.desc}
                style={{ width: "100%", borderRadius: "0.75rem", border: "1px solid var(--gray-200)" }}
                loading="lazy"
              />
            </div>
          ))}
          <div className="card card-accent-black" style={{ marginTop: "0.5rem" }}>
            <p style={{ fontSize: "0.875rem", color: "var(--text-secondary)", lineHeight: 1.75 }}>
              <strong>{lang === "zh" ? "關鍵轉折點：" : "Key Turning Point: "}</strong>
              {lang === "zh"
                ? "夜鷹 skill 強制 AI 停止在同一思路上打轉（改協定格式、猜版本號），轉而執行 7 項檢查清單。逐字讀錯誤訊息 → 找到 Claude Code 自身的 MCP 日誌目錄 → 發現 claude mcp 的註冊機制和手動編輯 .claude.json 不同 → 根因解決。"
                : "Night Eagle skill forced the AI to stop spinning (tweaking protocol format, guessing version numbers) and instead execute the 7-item checklist. Read errors word-by-word → found Claude Code's own MCP log directory → discovered claude mcp's registration mechanism differs from manual .claude.json editing → root cause resolved."}
            </p>
          </div>
        </div>
      </Sec>

      {/* Iron Rules */}
      <Sec>
        <SHd title={L(t.ironTitle)} />
        <SectionGrid cols="3">
          {([
            { label: lang === "zh" ? "鐵律 #1" : "Rule #1", text: L(t.rule1) },
            { label: lang === "zh" ? "鐵律 #2" : "Rule #2", text: L(t.rule2) },
            { label: lang === "zh" ? "鐵律 #3 NEW" : "Rule #3 NEW", text: L(t.rule3) },
          ] as { label: string; text: string }[]).map(r => (
            <div key={r.label} className="card card-accent-black">
              <div style={{ marginBottom: "0.5rem" }}>
                <span className="tag tag-black" style={{ fontSize: "0.65rem", letterSpacing: "0.06em" }}>{r.label}</span>
              </div>
              <p style={{ fontSize: "0.9rem", lineHeight: 1.65, fontWeight: 500 }}>{r.text}</p>
            </div>
          ))}
        </SectionGrid>
      </Sec>

      {/* Levels */}
      <Sec id="levels">
        <SHd title={L(t.levelTitle)} desc={L(t.levelDesc)} />
        <SectionGrid cols="2">
          {LEVELS[lang].map(l => (
            <div key={l.level} className="card">
              <div style={{ display: "flex", alignItems: "center", gap: "0.625rem", marginBottom: "0.75rem" }}>
                <div className="step-circle">{l.level}</div>
                <strong style={{ fontSize: "1rem" }}>{l.name}</strong>
              </div>
              <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" as const, marginBottom: "0.75rem" }}>
                <span className="tag tag-outline">{l.trigger}</span>
                <span className="tag">{l.action}</span>
              </div>
              <div className="quote-block">"{l.quote}"</div>
            </div>
          ))}
        </SectionGrid>
      </Sec>

      {/* Methodology */}
      <Sec alt id="method">
        <SHd title={L(t.methodTitle)} desc={L(t.methodDesc)} />
        <div style={{ maxWidth: "48rem", margin: "0 auto", border: "1px solid var(--gray-200)", borderRadius: "0.75rem", overflow: "hidden" }}>
          {METHOD[lang].map((m, i) => (
            <div key={m.n} style={{
              display: "flex", gap: "1rem", padding: "1.125rem 1.25rem",
              borderBottom: i < METHOD[lang].length - 1 ? "1px solid var(--gray-100)" : "none",
              background: "var(--bg)",
            }}>
              <div className="step-circle" style={{ marginTop: "0.125rem" }}>{m.n}</div>
              <div>
                <div style={{ fontWeight: 600, fontSize: "0.9rem" }}>
                  {m.title}
                  <span style={{ marginLeft: "0.5rem", fontWeight: 400, fontSize: "0.8rem", color: "var(--text-muted)" }}>{m.sub}</span>
                </div>
                <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginTop: "0.25rem", lineHeight: 1.6 }}>{m.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Sec>

      {/* Checklist */}
      <Sec>
        <SHd title={L(t.checkTitle)} desc={L(t.checkDesc)} />
        <div className="card narrow-card">
          <div className="checklist-grid">
            {CHECKLIST[lang].map((c, i) => (
              <div key={c.item} className="check-item">
                <div className="check-number">{i + 1}</div>
                <div className="check-copy">
                  <span className={c.gate ? "check-text check-text-gated" : "check-text"}>{c.item}</span>
                  {c.gate && <span className="tag check-gate">{lang === "zh" ? "提問門控" : "Ask Gate"}</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Sec>

      {/* Anti-Rationalization */}
      <Sec alt>
        <SHd title={L(t.shieldTitle)} desc={L(t.shieldDesc)} />
        <div className="table-shell desktop-only" data-testid="excuses-desktop">
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ width: "30%" }}>{lang === "zh" ? "藉口" : "Excuse"}</th>
                <th>{lang === "zh" ? "反擊" : "Counter"}</th>
                <th style={{ width: "70px", textAlign: "center" }}>Level</th>
              </tr>
            </thead>
            <tbody>
              {EXCUSES.map(e => (
                <tr key={L(e.excuse)}>
                  <td style={{ fontFamily: "ui-monospace, monospace", fontSize: "0.8rem" }}>{L(e.excuse)}</td>
                  <td>{L(e.counter)}</td>
                  <td style={{ textAlign: "center" }}>
                    <span className="tag tag-black" style={{ fontSize: "0.65rem" }}>{e.level}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <MobileExcuseCards lang={lang} L={L} />
      </Sec>

      {/* Failure Mode Framework */}
      <Sec>
        <SHd title={L(t.failTitle)} desc={L(t.failDesc)} />
        <SectionGrid cols="2">
          {FAILURE_MODES[lang].map(fm => (
            <div key={fm.title} className="card">
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
                <span style={{ fontSize: "1.25rem" }}>{fm.icon}</span>
                <strong style={{ fontSize: "0.95rem" }}>{fm.title}</strong>
              </div>
              <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginBottom: "0.875rem", lineHeight: 1.6, fontStyle: "italic" }}>{fm.signal}</p>
              <div style={{ display: "flex", gap: "0.375rem", flexWrap: "wrap" as const, alignItems: "center" }}>
                <span style={{ fontSize: "0.7rem", color: "var(--text-muted)", marginRight: "0.25rem" }}>→</span>
                {fm.chain.map((step, i) => (
                  <span key={step} className={i === fm.chain.length - 1 ? "tag tag-black" : "tag"} style={{ fontSize: "0.72rem" }}>{step}</span>
                ))}
              </div>
            </div>
          ))}
        </SectionGrid>
      </Sec>

      {/* Benchmark */}
      <Sec id="benchmark">
        <SHd title={L(t.benchTitle)} desc={L(t.benchDesc)} />

        <div className="stats-grid">
          {BENCHMARKS.map(b => {
            const avg = Math.round(Object.values(b.metrics).reduce((a, v) => a + v, 0) / 4)
            return (
              <div key={b.name} className="card" style={{ textAlign: "center" }}>
                <div className="stat-num">{avg}%</div>
                <div style={{ fontWeight: 600, fontSize: "0.9rem", marginTop: "0.25rem" }}>{b.name}</div>
                <div className="stat-label">{lang === "zh" ? "綜合評分" : "Overall Score"}</div>
              </div>
            )
          })}
        </div>

        <div style={{ marginTop: "1.5rem" }}>
          <div className="tab-bar tab-bar-scroll" data-testid="benchmark-tabs">
            {BENCHMARKS.map(b => (
              <button key={b.name} className={`tab-btn${activeTab === b.name ? " active" : ""}`} onClick={() => setActiveTab(b.name)}>
                {b.name}
              </button>
            ))}
          </div>
          <div className="card benchmark-panel">
            <div style={{ marginBottom: "1rem" }}>
              <strong style={{ fontSize: "1rem" }}>{activeBenchmark.name}</strong>
              <span className="inline-meta">{L(activeBenchmark.style)}</span>
              <p style={{ fontSize: "0.875rem", color: "var(--text-secondary)", marginTop: "0.5rem", lineHeight: 1.65 }}>{L(activeBenchmark.desc)}</p>
            </div>
            <div className="quote-block" style={{ marginBottom: "1.25rem" }}>"{L(activeBenchmark.sample)}"</div>
            <div>
              {(Object.keys(activeBenchmark.metrics) as Array<keyof typeof activeBenchmark.metrics>).map(k => (
                <div key={k} className="bench-bar">
                  <div className="bench-label">{L(METRIC_LABELS[k])}</div>
                  <div className="bench-track">
                    <div className="bench-fill" style={{ width: `${activeBenchmark.metrics[k]}%` }}>{activeBenchmark.metrics[k]}%</div>
                  </div>
                </div>
              ))}
            </div>
            <SectionGrid cols="summary" className="benchmark-summary">
              {benchmarkSummary.map((summary) => (
                <div key={summary.label} className="summary-stat">
                  <div className="summary-stat-value">{summary.val}</div>
                  <div className="stat-label">{summary.label}</div>
                </div>
              ))}
            </SectionGrid>
          </div>
        </div>

        <div className="card" style={{ marginTop: "1rem" }}>
          <div style={{ marginBottom: "1.25rem" }}>
            <strong style={{ fontSize: "0.95rem" }}>{lang === "zh" ? "實測對比數據" : "Tested Comparison Data"}</strong>
            <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: "0.25rem" }}>
              {lang === "zh" ? "9 個真實場景，18 組對照實驗 (Claude Opus 4.6)" : "9 real scenarios, 18 controlled experiments (Claude Opus 4.6)"}
            </p>
          </div>
          <SectionGrid cols="5" className="stat-grid-compact">
            {benchmarkStats.map((s) => (
              <div key={s.key} className="stat-card">
                <div className="stat-num">{s.val}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </SectionGrid>
        </div>
      </Sec>

      {/* Scenarios */}
      <Sec alt id="scenarios">
        <SHd title={L(t.scenarioTitle)} desc={L(t.scenarioDesc)} />
        <div className="table-shell desktop-only" data-testid="scenarios-desktop">
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ width: "18%" }}>Scenario</th>
                <th style={{ width: "41%" }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "0.375rem" }}>
                    <span style={{ width: "0.5rem", height: "0.5rem", borderRadius: "50%", background: "var(--gray-400)", display: "inline-block" }} />
                    Without
                  </span>
                </th>
                <th style={{ width: "41%" }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "0.375rem" }}>
                    <span style={{ width: "0.5rem", height: "0.5rem", borderRadius: "50%", background: "#000", display: "inline-block" }} />
                    With 夜鷹
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {SCENARIOS[lang].map(s => (
                <tr key={s.scenario}>
                  <td>
                    <div>{s.scenario}</div>
                    <div style={{ marginTop: "0.375rem", display: "flex", gap: "0.375rem", flexWrap: "wrap" as const }}>
                      <span className="tag tag-black" style={{ fontSize: "0.65rem", fontFamily: "monospace" }}>{s.delta}</span>
                      <span className="tag" style={{ fontSize: "0.65rem" }}>{lang === "zh" ? "實測" : "tested"}</span>
                    </div>
                  </td>
                  <td style={{ color: "var(--text-muted)" }}>{s.without}</td>
                  <td>{s.with}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <MobileScenarioCards lang={lang} />
      </Sec>

      {/* Corporate Styles */}
      <Sec>
        <SHd title={L(t.corpTitle)} desc={L(t.corpDesc)} />
        <SectionGrid cols="2">
          {BENCHMARKS.map(b => (
            <div key={b.name} className="card">
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.375rem" }}>
                <strong style={{ fontSize: "1rem" }}>{b.name}</strong>
                <span className="tag">{Math.round(Object.values(b.metrics).reduce((a, v) => a + v, 0) / 4)}%</span>
              </div>
              <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginBottom: "0.625rem" }}>{L(b.style)}</div>
              <p style={{ fontSize: "0.875rem", color: "var(--text-secondary)", lineHeight: 1.65, marginBottom: "0.75rem" }}>{L(b.desc)}</p>
              <div className="quote-block">"{L(b.sample)}"</div>
            </div>
          ))}
        </SectionGrid>
      </Sec>

      {/* Graceful Exit */}
      <Sec alt>
        <SHd title={L(t.exitTitle)} />
        <div className="card card-accent-black" style={{ maxWidth: "42rem", margin: "0 auto" }}>
          <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", lineHeight: 1.75 }}>{L(t.exitDesc)}</p>
        </div>
      </Sec>

      {/* Usage */}
      <Sec id="install">
        <SHd title={L(t.usageTitle)} />
        <SectionGrid cols="2-tight" className="narrow-grid">
          <div className="card">
            <div style={{ marginBottom: "0.5rem" }}>
              <span className="tag tag-black" style={{ fontSize: "0.65rem", letterSpacing: "0.06em" }}>AUTO</span>
            </div>
            <strong style={{ display: "block", marginBottom: "0.5rem" }}>{lang === "zh" ? "自動觸發" : "Auto Trigger"}</strong>
            <p style={{ fontSize: "0.875rem", color: "var(--text-secondary)", lineHeight: 1.65 }}>
              {lang === "zh"
                ? '連續失敗 2+ 次、說「I cannot」、建議手動、歸咎環境時自動激活。'
                : 'Activates on 2+ failures, "I cannot", manual suggestions, or unverified environment blame.'}
            </p>
          </div>
          <div className="card">
            <div style={{ marginBottom: "0.5rem" }}>
              <span className="tag" style={{ fontSize: "0.65rem", letterSpacing: "0.06em" }}>MANUAL</span>
            </div>
            <strong style={{ display: "block", marginBottom: "0.5rem" }}>{lang === "zh" ? "手動觸發" : "Manual"}</strong>
            <p style={{ fontSize: "0.875rem", color: "var(--text-secondary)", marginBottom: "0.75rem", lineHeight: 1.65 }}>
              {lang === "zh" ? "對表現不滿時輸入：" : "When frustrated, type:"}
            </p>
            <div className="code-inline">
              /ye
              <CopyBtn text="/ye" />
            </div>
          </div>
        </SectionGrid>
        <div className="narrow-block install-block">
          <InstallTabs lang={lang} />
        </div>
      </Sec>

      {/* Pairs */}
      <Sec alt>
        <SHd title={L(t.pairsTitle)} />
        <SectionGrid cols="2-tight" className="narrow-grid">
          <div className="card">
            <code style={{ fontSize: "0.85rem", fontFamily: "ui-monospace, monospace", display: "block", marginBottom: "0.5rem" }}>
              superpowers:systematic-debugging
            </code>
            <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", lineHeight: 1.6 }}>
              {lang === "zh" ? "夜鷹加動力層，systematic-debugging 提供方法論。" : "Night Eagle adds motivation; systematic-debugging provides methodology."}
            </p>
          </div>
          <div className="card">
            <code style={{ fontSize: "0.85rem", fontFamily: "ui-monospace, monospace", display: "block", marginBottom: "0.5rem" }}>
              superpowers:verification-before-completion
            </code>
            <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", lineHeight: 1.6 }}>
              {lang === "zh" ? '防止虛假「已修復」。夜鷹驅動解決，verification 確保有效。' : 'Prevents fake "fixed!" claims. Night Eagle drives solving; verification ensures it works.'}
            </p>
          </div>
        </SectionGrid>
      </Sec>

      {/* Footer */}
      <footer>
        <p>
          台灣製造 🇹🇼 — {lang === "zh" ? "像夜鷹追殺良率缺陷一樣，追殺每一個 bug。" : "Like Night Eagles hunting yield defects — hunting every bug."}
        </p>
        <p style={{ marginTop: "0.5rem", fontSize: "0.8rem" }}>MIT License</p>
      </footer>
    </div>
  )
}
