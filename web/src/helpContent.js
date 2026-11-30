// What the Help dialog says. Plain, and as hedged as the rest of the lab (rule 2): what was measured, what is simulated, what is UNVERIFIED.
export const HELP_SECTIONS = [
  {
    heading: "What this lab is",
    body: "A Tester-tier lab for the four Tool & Agent Safety categories the PingOne Privilege AI Gateway classifies: tool poisoning, schema violation, tool abuse and inter-agent abuse. This app runs the scanner heuristics in-process (on mock fixtures or data you paste) and shows what could be caught before a call leaves the agent. The lab detects; the Privilege gateway enforces — for live DENY / 428 HITL / 400 / 401 responses to these same categories, use the AI-DEMO2 Attack Lab."
  },
  {
    heading: "Measured vs simulated vs UNVERIFIED",
    body: [
      "Everything is in-process: no tenant, no credentials, no network, zero outbound calls. Mock mode (default) scans built-in poisoned fixtures — a hostile MCP server, an orchestrator-impersonating Agent Card, an abusive create_transfer call.",
      "Real mode means pasting your own tool metadata / Agent Card / tool-call JSON; the same heuristics run on it. Still in-process, still zero outbound — it is 'real input', not a real gateway.",
      "The scanner is heuristic (keyword and shape based). It catches known poisoning shapes, obvious schema mismatches and authority-claim phrasings; a novel phrasing can slip past, and an unusually worded legitimate tool could trip a flag. It is a tripwire, not a proof of safety, and no finding here is a policy decision."
    ]
  },
  {
    heading: "How to use the page",
    body: [
      "Four tabs in the header nav: Scanner (pick or paste an input and run it), How it fits (diagram), About, and Talk track.",
      "The top menu has the Mock | Real mode toggle, theme (system/light/dark), font size, Present (P) (Esc leaves), the Talk track entry that opens the Talk track tab, Help, the version and Reset (clears run history, back to Mock).",
      "The Real-or-mock modal states MOCK or REAL when the page opens and when the mode changes; the mode badge next to the title keeps saying Mock or Real. After a scan you get a findings count by category, announced politely for screen readers."
    ]
  },
  {
    heading: "Mode honesty",
    body: "The opening modal says MOCK mode. SIMULATED: the scanner runs on the built-in demo fixtures... and says the scanner reports, it never blocks. Real changes only the input source: your pasted data replaces the fixtures, with the same heuristics, same in-process sandbox. Neither mode contacts a gateway, a tenant or the network."
  },
  {
    heading: "What this lab is not",
    body: "It never blocks a call and makes no outbound requests. Its findings are heuristic classifications of text and shapes, not verdicts — the enforcement story (DENY, HITL, 400, 401) lives in the Privilege gateway, demonstrated in the AI-DEMO2 Attack Lab, not here."
  }
];
