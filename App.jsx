import { useState, useMemo } from "react";

// ═══════════════════════ TRANSLATIONS ═══════════════════════
const T = {
  fr: {
    tagline: "Analyse Stratégique · Options (Calls) · V4",
    title: "Proxies Anthropic : AMZN · CRM · SKM",
    subtitle: "15 avril 2026 · Curseur de valorisation dynamique & comptage d'articles",
    valLabel: "VALORISATION ANTHROPIC",
    valUnit: "Mds $",
    scenCurrent: "Actuel", scenSecondary: "Secondaire",
    leverageLabel: "Levier Anthropic / Market Cap @",
    mediaTitle: "INDICE DE COUVERTURE MÉDIATIQUE — \"X + Anthropic\"",
    mediaDesc: "Plus d'articles = plus \"priced-in\". Moins d'articles = plus d'alpha potentiel.",
    mediaConcl: "AMZN saturé (347). CRM quasi-invisible (28) → le marché n'a PAS pricé Claude/Agentforce. SKM émergent (42), re-rating en cours.",
    conclusion: "Conclusion :",
    dynTitle: "Valeurs dynamiques @ Anthropic =",
    stakeHeld: "Part détenue", stakeValue: "Valeur de la part",
    pctMktCap: "% du Market Cap", roiLabel: "ROI vs investi",
    scenTitle: "Scénarios de valorisation",
    keyPoints: "Points clés",
    mediaSection: "Couverture Médiatique & \"Priced-In\"",
    articles: "articles",
    catShort: "Court terme (1-3m)", catMed: "Moyen terme (3-6m)", catLong: "Long terme (LEAPS)",
    compTable: "TABLEAU COMPARATIF @",
    colCriteria: "Critère", colMktCap: "Market Cap", colStake: "Part Anthropic",
    colInvested: "Investi", colValue: "Valeur @", colLeverage: "LEVIER (% mkt cap)",
    colRoi: "ROI vs investi", colArticles: "Articles", colCallsST: "Calls CT",
    colCallsMT: "Calls MT", colLeaps: "LEAPS LT",
    recoTitle: "RECOMMANDATION FINALE",
    recoSKM: "LEVIER MAXIMUM", recoCRM: "MEILLEUR RISK/REWARD", recoAMZN: "CONSERVATEUR",
    recoSKMDesc: (v, val, lev, r) => `Asymétrie incomparable. À ${v}, la participation vaut ${val}, soit ${lev}% du market cap. ROI de ${r} sur 100 M$. Dividende ~4%, PEG 0,45.`,
    recoCRMDesc: (v, val, lev) => `Le proxy le plus invisible : 28 articles. À ${v}, la part vaut ${val} (${lev}% du mkt cap). PEG 0,80, Fwd P/E 14x. Claude = cerveau d'Agentforce 360.`,
    recoAMZNDesc: (v, val, lev) => `Le plus sûr mais 347 articles = pas d'alpha. À ${v}, la part vaut ${val} mais seulement ${lev}% du market cap. Le vrai play AMZN est les revenus AWS.`,
    disclaimer: "Ceci n'est pas un conseil en investissement. Les options comportent un risque de perte totale. Les estimations de participation sont basées sur des données publiques. Consultez un conseiller financier agréé.",
    footer: "Analyse V4 · 15 avril 2026 · Sources : SEC, Bloomberg, FT, The Information, Seeking Alpha, Seoul Economic Daily",
    ofMktCap: "du mkt cap",
    billion: "Mds",
  },
  en: {
    tagline: "Strategic Analysis · Call Options · V4",
    title: "Anthropic Proxies: AMZN · CRM · SKM",
    subtitle: "April 15, 2026 · Dynamic valuation slider & article count methodology",
    valLabel: "ANTHROPIC VALUATION",
    valUnit: "B$",
    scenCurrent: "Current", scenSecondary: "Secondary",
    leverageLabel: "Anthropic Leverage / Market Cap @",
    mediaTitle: "MEDIA COVERAGE INDEX — \"X + Anthropic\"",
    mediaDesc: "More articles = more \"priced-in\". Fewer articles = more upside alpha potential.",
    mediaConcl: "AMZN saturated (347). CRM nearly invisible (28) → market has NOT priced Claude/Agentforce. SKM emerging (42), re-rating underway.",
    conclusion: "Conclusion:",
    dynTitle: "Dynamic values @ Anthropic =",
    stakeHeld: "Stake held", stakeValue: "Stake value",
    pctMktCap: "% of Market Cap", roiLabel: "ROI vs invested",
    scenTitle: "Valuation scenarios",
    keyPoints: "Key highlights",
    mediaSection: "Media Coverage & \"Priced-In\"",
    articles: "articles",
    catShort: "Short-term (1-3mo)", catMed: "Medium-term (3-6mo)", catLong: "Long-term (LEAPS)",
    compTable: "COMPARISON TABLE @",
    colCriteria: "Criteria", colMktCap: "Market Cap", colStake: "Anthropic Stake",
    colInvested: "Invested", colValue: "Value @", colLeverage: "LEVERAGE (% mkt cap)",
    colRoi: "ROI vs invested", colArticles: "Articles", colCallsST: "ST Calls",
    colCallsMT: "MT Calls", colLeaps: "LT LEAPS",
    recoTitle: "FINAL RECOMMENDATION",
    recoSKM: "MAXIMUM LEVERAGE", recoCRM: "BEST RISK/REWARD", recoAMZN: "CONSERVATIVE",
    recoSKMDesc: (v, val, lev, r) => `Unmatched asymmetry. At ${v}, the stake is worth ${val}, i.e. ${lev}% of market cap. ROI of ${r} on $100M invested. ~4% dividend yield, PEG 0.45.`,
    recoCRMDesc: (v, val, lev) => `The most invisible proxy: only 28 articles. At ${v}, the stake is worth ${val} (${lev}% of mkt cap). PEG 0.80, Fwd P/E 14x. Claude powers Agentforce 360.`,
    recoAMZNDesc: (v, val, lev) => `Safest bet but 347 articles = no alpha. At ${v}, the stake is worth ${val} but only ${lev}% of market cap. The real AMZN play is AWS revenue, not the stake.`,
    disclaimer: "This is not investment advice. Options carry a risk of total capital loss. Stake estimates are based on public data and may vary with dilution. Consult a licensed financial advisor.",
    footer: "Analysis V4 · April 15, 2026 · Sources: SEC, Bloomberg, FT, The Information, Seeking Alpha, Seoul Economic Daily",
    ofMktCap: "of mkt cap",
    billion: "B",
  }
};

// ═══════════════════════ PROXY DATA (bilingual) ═══════════════════════
const proxies = [
  {
    ticker: "AMZN", name: "Amazon", color: "#FF9900",
    marketCapB: 2560, stakeMin: 0.078, stakeMax: 0.078, investedB: 8,
    pe: 33.25, forwardPe: 30.80, peg: 1.64, priceTarget: "+17%",
    consensus: "Strong Buy", stockPrice: "~252 $", articleCount: 347,
    articleDetail: { fr: "~150 Seeking Alpha · ~85 Motley Fool · ~60 Bloomberg · ~52 CNBC/Reuters", en: "~150 Seeking Alpha · ~85 Motley Fool · ~60 Bloomberg · ~52 CNBC/Reuters" },
    highlights: {
      fr: ["Partenaire cloud PRINCIPAL d'Anthropic (AWS Bedrock)", "Project Rainier : 30 data centers dédiés, 2,2 GW", "Chips Trainium2/Inferentia pour inférence Claude", "Gain comptable de 9,5 Mds $ au T3 2025", "Anthropic paiera ~80 Mds $ aux partenaires cloud d'ici 2029"],
      en: ["PRIMARY cloud partner for Anthropic (AWS Bedrock)", "Project Rainier: 30 dedicated data centers, 2.2 GW", "Trainium2/Inferentia chips for Claude inference", "$9.5B accounting gain in Q3 2025 from Anthropic", "Anthropic will pay ~$80B to cloud partners through 2029"]
    },
    sentiment: {
      fr: { coverage: "MASSIVE", pricedIn: "LARGEMENT INTÉGRÉ", detail: "347+ articles. Chaque guide « Comment investir dans Anthropic » cite Amazon en premier. L'IPO est partiellement pricée mais les revenus AWS récurrents restent sous-estimés." },
      en: { coverage: "MASSIVE", pricedIn: "LARGELY PRICED IN", detail: "347+ articles. Every 'How to invest in Anthropic' guide lists Amazon first. The IPO is partially priced in, but recurring AWS revenue remains underestimated." }
    },
    catalysts: {
      fr: { short: ["Résultats T1 2026 (30 avril) — effet sur AWS", "Annonce Claude Mythos / Project Glasswing", "Croissance AWS AI en accélération"], medium: ["Filing S-1 Anthropic (été 2026)", "Project Rainier pleine charge", "Anthropic 30 Mds $ annualisé → AWS"], long: ["IPO Anthropic (oct. 2026)", "Intégration Claude dans Alexa, Prime Video", "AWS hub IA grâce à Claude"] },
      en: { short: ["Q1 2026 earnings (Apr 30) — Anthropic effect on AWS", "Claude Mythos / Project Glasswing announcement", "AWS AI revenue accelerating"], medium: ["Anthropic S-1 filing (summer 2026)", "Project Rainier at full capacity", "Anthropic $30B annualized → AWS spend"], long: ["Anthropic IPO (Oct 2026) → crystallization", "Claude integration in Alexa, Prime Video", "AWS as dominant AI hub via Claude"] }
    },
    verdict: { short: "★★★☆☆", medium: "★★★★☆", long: "★★★☆☆" },
    verdictComment: { fr: "Trop couvert médiatiquement → faible alpha. Marché déjà pricé.", en: "Over-covered by media → low alpha. Market already priced in." }
  },
  {
    ticker: "CRM", name: "Salesforce", color: "#00A1E0",
    marketCapB: 158, stakeMin: 0.01, stakeMax: 0.01, investedB: 0.33,
    pe: 22.16, forwardPe: 14.02, peg: 0.80, priceTarget: "+30%",
    consensus: "Buy", stockPrice: "~172 $", articleCount: 28,
    articleDetail: { fr: "~8 Seeking Alpha · ~6 Motley Fool · ~5 Bloomberg · ~9 autres", en: "~8 Seeking Alpha · ~6 Motley Fool · ~5 Bloomberg · ~9 others" },
    highlights: {
      fr: ["Claude = MODÈLE FONDATEUR d'Agentforce 360", "Investissement ~330 M$ → ~1% d'Anthropic", "Intégration Claude ↔ Slack ↔ Agentforce via MCP", "Premier LLM dans le Trust Boundary Salesforce", "Pipeline : DocuSign, Gmail, Tableau → par Claude", "Correction -42% depuis les sommets (296$ → 172$)"],
      en: ["Claude = FOUNDATIONAL MODEL of Agentforce 360", "~$330M invested → ~1% of Anthropic", "Bidirectional Claude ↔ Slack ↔ Agentforce via MCP", "First LLM fully inside Salesforce Trust Boundary", "Pipeline: DocuSign, Gmail, Tableau → Claude-powered", "-42% correction from highs ($296 → $172)"]
    },
    sentiment: {
      fr: { coverage: "TRÈS FAIBLE", pricedIn: "QUASI INVISIBLE ✓", detail: "~28 articles seulement. Le narratif est 100% focalisé sur Agentforce et le ralentissement SaaS. PERSONNE ne parle de la participation de 330 M$ ni de Claude comme cerveau d'Agentforce." },
      en: { coverage: "VERY LOW", pricedIn: "NEARLY INVISIBLE ✓", detail: "Only ~28 articles. The narrative is 100% focused on Agentforce and SaaS slowdown. NOBODY discusses the $330M stake or Claude as the brain of Agentforce 360." }
    },
    catalysts: {
      fr: { short: ["Résultats Q1 FY2027 — adoption Agentforce", "Rebond après -42% de correction", "Forward P/E 14x = plus bas historique"], medium: ["Filing S-1 Anthropic → redécouverte de la part", "Agentforce 360 en déploiement (4000+ deals)", "Claude Cowork dans Slack"], long: ["IPO Anthropic → cristallisation de la valeur", "CRM plateforme agentic #1 par Claude", "Marge en expansion + AI revenue premium"] },
      en: { short: ["Q1 FY2027 earnings — Agentforce adoption", "Technical bounce after -42% correction", "Forward P/E 14x = all-time low for CRM"], medium: ["Anthropic S-1 filing → stake rediscovery", "Agentforce 360 mass deployment (4000+ deals)", "Claude Cowork in Slack integration"], long: ["Anthropic IPO → stake value crystallization", "CRM as #1 agentic platform powered by Claude", "Expanding margins + AI revenue premium"] }
    },
    verdict: { short: "★★★★☆", medium: "★★★★★", long: "★★★★☆" },
    verdictComment: { fr: "Meilleur prix d'entrée. PEG 0,80. Effet Anthropic invisible au marché.", en: "Best entry price. PEG 0.80. Anthropic effect invisible to the market." }
  },
  {
    ticker: "SKM", name: "SK Telecom", color: "#E4002B",
    marketCapB: 14, stakeMin: 0.004, stakeMax: 0.007, investedB: 0.1,
    pe: 25.09, forwardPe: 12.0, peg: 0.45, priceTarget: "+14%",
    consensus: "Buy", stockPrice: "~36 $ (ADR)", articleCount: 42,
    articleDetail: { fr: "~12 Seeking Alpha · ~3 Motley Fool · ~8 Seoul Economic Daily · ~19 autres", en: "~12 Seeking Alpha · ~3 Motley Fool · ~8 Seoul Economic Daily · ~19 others" },
    highlights: {
      fr: ["LEVIER MAX : 100 M$ investi → valeur explosive", "ROI spectaculaire sur l'investissement initial", "Partenariat LLM telco multilingue co-développé", "Dividende ~4% : payé pour attendre l'IPO", "Stock +40% YTD, décoté vs pairs globaux", "Brèche cyber 2025 a masqué la valeur"],
      en: ["MAX LEVERAGE: $100M invested → explosive value", "Spectacular ROI on initial investment", "Strategic telco multilingual LLM co-developed", "~4% dividend: getting paid to wait for the IPO", "Stock +40% YTD, still discounted vs global peers", "2025 cyber breach masked underlying value"]
    },
    sentiment: {
      fr: { coverage: "ÉMERGENTE", pricedIn: "PARTIELLEMENT DÉCOUVERT", detail: "~42 articles, concentrés en Corée. Le marché US reste ignorant. Le +40% YTD montre le début du re-rating, loin d'être terminé." },
      en: { coverage: "EMERGING", pricedIn: "PARTIALLY DISCOVERED", detail: "~42 articles, concentrated in Korea. The US market remains largely unaware. +40% YTD shows re-rating has begun, far from complete." }
    },
    catalysts: {
      fr: { short: ["Momentum : +40% YTD, signaux achat", "Résultats T1 2026 (mai) — normalisation", "Reprise dividende → ~4%"], medium: ["Filing S-1 Anthropic → cristallisation", "Objectif profit 2,2 T KRW en 2026", "Plateforme AIX en Corée"], long: ["IPO Anthropic → monétisation massive", "Vente partielle, dividende spécial", "Re-rating telecom coréen par l'IA"] },
      en: { short: ["Momentum: +40% YTD, buy signals on all MAs", "Q1 2026 earnings (May) — normalization", "Dividend restoration → ~4% yield"], medium: ["Anthropic S-1 filing → crystallization", "Profit target 2.2T KRW for 2026", "AIX platform deployment in Korea"], long: ["Anthropic IPO → massive monetization", "Partial sale possible, special dividend", "Korean telecom re-rating via AI"] }
    },
    verdict: { short: "★★★★★", medium: "★★★★★", long: "★★★★★" },
    verdictComment: { fr: "ASYMÉTRIE MAX. 100 M$ investi → levier gigantesque sur le market cap.", en: "MAX ASYMMETRY. $100M invested → massive leverage on market cap." }
  }
];

const SCENARIOS_DATA = [
  { val: 200, fr: "Bear", en: "Bear", emoji: "🐻" },
  { val: 380, fr: "Actuel", en: "Current", emoji: "📍" },
  { val: 500, fr: "S-1", en: "S-1", emoji: "📄" },
  { val: 688, fr: "Secondaire", en: "Secondary", emoji: "📈" },
  { val: 800, fr: "IPO Bull", en: "IPO Bull", emoji: "🚀" },
  { val: 1000, fr: "Moon", en: "Moon", emoji: "🌙" },
];

function fmt(n, lang) {
  const u = lang === "en" ? "B" : "Mds $";
  const tu = lang === "en" ? "T" : "T$";
  if (n >= 1000) return (n / 1000).toFixed(1) + " " + tu;
  if (n >= 1) return n.toFixed(1) + " " + u;
  return (n * 1000).toFixed(0) + (lang === "en" ? " M" : " M$");
}
function pct(n) { return n.toFixed(2) + "%"; }
function roi(v, inv) { return "×" + (v / inv).toFixed(1); }

function Badge({ text, color }) {
  return <span style={{ display: "inline-block", padding: "2px 8px", borderRadius: 4, fontSize: 10, fontWeight: 700, color: "#fff", background: color, textTransform: "uppercase", whiteSpace: "nowrap", letterSpacing: 0.3 }}>{text}</span>;
}
function ArticleBar({ count, max, color, label }) {
  return (
    <div style={{ marginBottom: 5 }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, marginBottom: 2 }}>
        <span style={{ fontWeight: 600 }}>{label}</span>
        <span style={{ color, fontWeight: 800, fontFamily: "monospace" }}>{count}</span>
      </div>
      <div style={{ background: "var(--border)", borderRadius: 4, height: 7, overflow: "hidden" }}>
        <div style={{ width: `${Math.min((count / max) * 100, 100)}%`, height: "100%", background: color, borderRadius: 4, transition: "width 0.4s" }} />
      </div>
    </div>
  );
}
function GaugeBar({ value, max, color, label, suffix = "" }) {
  const w = Math.min((value / max) * 100, 100);
  return (
    <div style={{ marginBottom: 3 }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10 }}>
        <span style={{ color: "var(--muted)", fontWeight: 600 }}>{label}</span>
        <span style={{ color, fontWeight: 800, fontFamily: "'JetBrains Mono', monospace", fontSize: 11 }}>{value.toFixed(1)}{suffix}</span>
      </div>
      <div style={{ background: "var(--border)", borderRadius: 4, height: 10, overflow: "hidden" }}>
        <div style={{ width: `${w}%`, height: "100%", borderRadius: 4, background: `linear-gradient(90deg, ${color}88, ${color})`, transition: "width 0.5s cubic-bezier(.4,0,.2,1)", boxShadow: w > 20 ? `0 0 8px ${color}66` : "none" }} />
      </div>
    </div>
  );
}

function ProxyCard({ proxy, valuation, isExpanded, onToggle, lang }) {
  const t = T[lang];
  const stakeAvg = (proxy.stakeMin + proxy.stakeMax) / 2;
  const stakeValueB = stakeAvg * valuation;
  const leveragePct = (stakeValueB / proxy.marketCapB) * 100;
  const sent = proxy.sentiment[lang];
  const scens = SCENARIOS_DATA.map(s => ({ ...s, label: s[lang] }));

  return (
    <div style={{ background: "var(--card-bg)", border: `2px solid ${isExpanded ? proxy.color : "var(--border)"}`, borderRadius: 12, marginBottom: 16, overflow: "hidden", transition: "border-color 0.3s" }}>
      <div onClick={onToggle} style={{ padding: "14px 18px", cursor: "pointer", display: "flex", alignItems: "center", gap: 12, justifyContent: "space-between", flexWrap: "wrap" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 42, height: 42, borderRadius: 10, background: proxy.color, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 900, fontSize: 13, fontFamily: "'JetBrains Mono', monospace" }}>{proxy.ticker}</div>
          <div>
            <div style={{ fontSize: 17, fontWeight: 800 }}>{proxy.name}</div>
            <div style={{ fontSize: 11, color: "var(--muted)" }}>Cap: {fmt(proxy.marketCapB, lang)} · P/E: {proxy.pe}</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
          <Badge text={fmt(stakeValueB, lang)} color={proxy.color} />
          <Badge text={`${leveragePct.toFixed(1)}% ${t.ofMktCap}`} color={leveragePct > 10 ? "#22c55e" : leveragePct > 2 ? "#f59e0b" : "#64748b"} />
          <Badge text={roi(stakeValueB, proxy.investedB)} color={stakeValueB / proxy.investedB > 20 ? "#22c55e" : "#8b5cf6"} />
          <span style={{ fontSize: 16, color: "var(--muted)", transition: "transform 0.3s", transform: isExpanded ? "rotate(180deg)" : "rotate(0)" }}>▼</span>
        </div>
      </div>
      {isExpanded && (
        <div style={{ padding: "0 18px 18px", borderTop: "1px solid var(--border)" }}>
          {/* Dynamic metrics */}
          <div style={{ margin: "14px 0", padding: 14, borderRadius: 10, background: "linear-gradient(135deg, rgba(139,92,246,0.06), rgba(34,197,94,0.04))", border: "1px solid var(--border)" }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: "#8b5cf6", textTransform: "uppercase", letterSpacing: 1, marginBottom: 10 }}>📐 {t.dynTitle} {fmt(valuation, lang)}</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(125px, 1fr))", gap: 10 }}>
              {[
                { label: t.stakeHeld, value: `${(stakeAvg * 100).toFixed(1)}%`, accent: proxy.color },
                { label: t.stakeValue, value: fmt(stakeValueB, lang), accent: proxy.color },
                { label: t.pctMktCap, value: pct(leveragePct), accent: leveragePct > 10 ? "#22c55e" : proxy.color },
                { label: t.roiLabel, value: roi(stakeValueB, proxy.investedB), accent: "#22c55e" },
                { label: "P/E (TTM)", value: String(proxy.pe), sub: `Fwd: ${proxy.forwardPe}` },
                { label: "PEG", value: String(proxy.peg), accent: proxy.peg < 1 ? "#22c55e" : "var(--text)" },
              ].map((m, i) => (
                <div key={i} style={{ background: "var(--card-bg)", border: "1px solid var(--border)", borderRadius: 8, padding: "10px 12px" }}>
                  <div style={{ fontSize: 9, color: "var(--muted)", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.4, marginBottom: 2 }}>{m.label}</div>
                  <div style={{ fontSize: 18, fontWeight: 800, color: m.accent || "var(--text)", fontFamily: "'JetBrains Mono', monospace" }}>{m.value}</div>
                  {m.sub && <div style={{ fontSize: 9, color: "var(--muted)" }}>{m.sub}</div>}
                </div>
              ))}
            </div>
            <div style={{ marginTop: 12 }}>
              <GaugeBar value={leveragePct} max={40} color={proxy.color} label={`${t.pctMktCap}`} suffix="%" />
            </div>
          </div>
          {/* Scenarios */}
          <div style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: proxy.color, textTransform: "uppercase", letterSpacing: 1, marginBottom: 6 }}>{t.scenTitle}</div>
            <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
              {scens.map(s => {
                const sv = stakeAvg * s.val;
                const lv = (sv / proxy.marketCapB) * 100;
                const active = Math.abs(s.val - valuation) < 10;
                return (
                  <div key={s.val} style={{ flex: "1 1 75px", minWidth: 72, padding: "5px 6px", borderRadius: 6, background: active ? `${proxy.color}22` : "var(--bg)", border: `1.5px solid ${active ? proxy.color : "var(--border)"}`, textAlign: "center", transition: "all 0.3s" }}>
                    <div style={{ fontSize: 8, color: "var(--muted)" }}>{s.emoji} {s.label}</div>
                    <div style={{ fontSize: 10, fontWeight: 800, fontFamily: "'JetBrains Mono', monospace" }}>{s.val}{t.billion}</div>
                    <div style={{ fontSize: 11, fontWeight: 800, color: proxy.color, fontFamily: "'JetBrains Mono', monospace" }}>{fmt(sv, lang)}</div>
                    <div style={{ fontSize: 9, fontWeight: 700, color: lv > 10 ? "#22c55e" : "var(--muted)" }}>{lv.toFixed(1)}%</div>
                  </div>
                );
              })}
            </div>
          </div>
          {/* Highlights */}
          <div style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: proxy.color, textTransform: "uppercase", letterSpacing: 1, marginBottom: 5 }}>{t.keyPoints}</div>
            {proxy.highlights[lang].map((h, i) => (
              <div key={i} style={{ fontSize: 11, padding: "3px 0", borderBottom: "1px solid var(--border)", display: "flex", gap: 6 }}>
                <span style={{ color: proxy.color, fontWeight: 700 }}>→</span> {h}
              </div>
            ))}
          </div>
          {/* Media */}
          <div style={{ background: "var(--bg)", borderRadius: 8, padding: 12, marginBottom: 14, border: "1px solid var(--border)" }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: "#8b5cf6", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>📊 {t.mediaSection}</div>
            <ArticleBar count={proxy.articleCount} max={347} color={proxy.color} label={`${proxy.ticker} + Anthropic`} />
            <div style={{ fontSize: 10, color: "var(--muted)", marginBottom: 6 }}>{proxy.articleDetail[lang]}</div>
            <div style={{ display: "flex", gap: 6, marginBottom: 6, flexWrap: "wrap" }}>
              <Badge text={sent.coverage} color={proxy.color} />
              <Badge text={sent.pricedIn} color={sent.pricedIn.includes("INVISIBLE") || sent.pricedIn.includes("NEARLY") ? "#22c55e" : sent.pricedIn.includes("LARGEMENT") || sent.pricedIn.includes("LARGELY") ? "#ef4444" : "#f59e0b"} />
            </div>
            <p style={{ fontSize: 11, lineHeight: 1.55, margin: 0 }}>{sent.detail}</p>
          </div>
          {/* Catalysts */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(185px, 1fr))", gap: 8, marginBottom: 14 }}>
            {[
              { label: t.catShort, items: proxy.catalysts[lang].short, icon: "⚡" },
              { label: t.catMed, items: proxy.catalysts[lang].medium, icon: "📈" },
              { label: t.catLong, items: proxy.catalysts[lang].long, icon: "🎯" }
            ].map((c, ci) => (
              <div key={ci} style={{ background: "var(--bg)", borderRadius: 8, padding: 10, border: "1px solid var(--border)" }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: proxy.color, marginBottom: 4 }}>{c.icon} {c.label}</div>
                {c.items.map((it, ii) => <div key={ii} style={{ fontSize: 10, padding: "2px 0", lineHeight: 1.45 }}>• {it}</div>)}
              </div>
            ))}
          </div>
          {/* Verdict */}
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", padding: "8px 0", borderTop: `2px solid ${proxy.color}`, alignItems: "center" }}>
            {[[t.catShort.split(" (")[0], proxy.verdict.short], [t.catMed.split(" (")[0], proxy.verdict.medium], [t.catLong.split(" (")[0], proxy.verdict.long]].map(([l, v], i) => (
              <div key={i} style={{ flex: 1, minWidth: 90 }}>
                <div style={{ fontSize: 9, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase" }}>{l}</div>
                <span style={{ letterSpacing: 2, fontSize: 14 }}>{v}</span>
              </div>
            ))}
            <div style={{ flex: 2, minWidth: 170, fontSize: 10, color: "var(--muted)", fontStyle: "italic" }}>{proxy.verdictComment[lang]}</div>
          </div>
        </div>
      )}
    </div>
  );
}

// ═══════════════════════ MAIN APP ═══════════════════════
export default function App() {
  const [lang, setLang] = useState("fr");
  const [valuation, setValuation] = useState(380);
  const [expanded, setExpanded] = useState({ AMZN: false, CRM: true, SKM: true });
  const toggle = (tk) => setExpanded(p => ({ ...p, [tk]: !p[tk] }));
  const t = T[lang];
  const scens = SCENARIOS_DATA.map(s => ({ ...s, label: s[lang] }));

  const computed = useMemo(() => proxies.map(p => {
    const sa = (p.stakeMin + p.stakeMax) / 2;
    const sv = sa * valuation;
    const lv = (sv / p.marketCapB) * 100;
    return { ...p, stakeValueB: sv, leveragePct: lv, roiX: sv / p.investedB };
  }), [valuation]);

  return (
    <div style={{ "--bg": "#0a0f1a", "--card-bg": "#111827", "--border": "#1e293b", "--text": "#e2e8f0", "--muted": "#64748b", fontFamily: "'Instrument Sans', -apple-system, sans-serif", background: "var(--bg)", color: "var(--text)", minHeight: "100vh", padding: "20px 14px" }}>
      <link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;600;700&family=JetBrains+Mono:wght@400;700;800&display=swap" rel="stylesheet" />
      <div style={{ maxWidth: 920, margin: "0 auto" }}>

        {/* ═══ LANGUAGE TOGGLE ═══ */}
        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 10 }}>
          <div style={{ display: "flex", borderRadius: 8, overflow: "hidden", border: "1.5px solid var(--border)" }}>
            {[["fr", "🇫🇷 FR"], ["en", "🇬🇧 EN"]].map(([code, label]) => (
              <button key={code} onClick={() => setLang(code)} style={{
                padding: "7px 16px", border: "none", cursor: "pointer",
                fontWeight: 700, fontSize: 12, letterSpacing: 0.5,
                fontFamily: "'JetBrains Mono', monospace",
                background: lang === code ? "#8b5cf6" : "var(--card-bg)",
                color: lang === code ? "#fff" : "var(--muted)",
                transition: "all 0.2s"
              }}>{label}</button>
            ))}
          </div>
        </div>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 20 }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: "#8b5cf6", letterSpacing: 3, textTransform: "uppercase", marginBottom: 4 }}>{t.tagline}</div>
          <h1 style={{ fontSize: 22, fontWeight: 800, margin: "0 0 4px", lineHeight: 1.2, fontFamily: "'JetBrains Mono', monospace" }}>{t.title}</h1>
          <p style={{ fontSize: 11, color: "var(--muted)", margin: 0 }}>{t.subtitle}</p>
        </div>

        {/* ═══ VALUATION SLIDER ═══ */}
        <div style={{ background: "linear-gradient(135deg, #111827, #1a1033)", border: "2px solid #8b5cf6", borderRadius: 14, padding: "18px 20px", marginBottom: 22 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 6 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#8b5cf6", letterSpacing: 0.5 }}>📐 {t.valLabel}</div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 28, fontWeight: 900, color: "#fff" }}>
              {valuation} <span style={{ fontSize: 14, color: "var(--muted)" }}>{t.valUnit}</span>
            </div>
          </div>
          <input type="range" min={100} max={1200} step={10} value={valuation} onChange={e => setValuation(Number(e.target.value))}
            style={{ width: "100%", height: 8, appearance: "none", WebkitAppearance: "none", background: "linear-gradient(90deg, #ef4444 0%, #f59e0b 25%, #22c55e 45%, #8b5cf6 70%, #ec4899 100%)", borderRadius: 4, outline: "none", cursor: "pointer", margin: "10px 0 6px" }} />
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 8 }}>
            {scens.map(s => (
              <button key={s.val} onClick={() => setValuation(s.val)} style={{
                flex: "1 1 70px", padding: "6px 4px", borderRadius: 6, cursor: "pointer",
                border: `1.5px solid ${Math.abs(valuation - s.val) < 10 ? "#8b5cf6" : "var(--border)"}`,
                background: Math.abs(valuation - s.val) < 10 ? "#8b5cf622" : "var(--card-bg)",
                color: Math.abs(valuation - s.val) < 10 ? "#8b5cf6" : "var(--muted)",
                fontWeight: 700, fontSize: 10, fontFamily: "'JetBrains Mono', monospace", transition: "all 0.2s"
              }}>{s.emoji} {s.val}{t.billion}<br /><span style={{ fontSize: 8, fontWeight: 400 }}>{s.label}</span></button>
            ))}
          </div>
          <div style={{ marginTop: 14, padding: "12px 14px", background: "rgba(139,92,246,0.08)", borderRadius: 8 }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: "var(--muted)", marginBottom: 8, textTransform: "uppercase", letterSpacing: 0.5 }}>{t.leverageLabel} {valuation} {t.valUnit}</div>
            {computed.map(c => <GaugeBar key={c.ticker} value={c.leveragePct} max={Math.max(50, ...computed.map(x => x.leveragePct * 1.2))} color={c.color} label={`${c.ticker} — ${fmt(c.stakeValueB, lang)} (${roi(c.stakeValueB, c.investedB)})`} suffix="%" />)}
          </div>
        </div>

        {/* Article count */}
        <div style={{ background: "var(--card-bg)", border: "1px solid #8b5cf6", borderRadius: 10, padding: "14px 16px", marginBottom: 18 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: "#8b5cf6", marginBottom: 8 }}>📰 {t.mediaTitle}</div>
          <div style={{ fontSize: 10, color: "var(--muted)", marginBottom: 10 }}>{t.mediaDesc}</div>
          {proxies.map(p => <ArticleBar key={p.ticker} count={p.articleCount} max={347} color={p.color} label={p.ticker} />)}
          <div style={{ marginTop: 8, padding: "8px 10px", background: "rgba(34,197,94,0.08)", borderRadius: 6, border: "1px solid rgba(34,197,94,0.2)" }}>
            <p style={{ fontSize: 10, margin: 0, lineHeight: 1.5 }}><strong style={{ color: "#22c55e" }}>{t.conclusion}</strong> {t.mediaConcl}</p>
          </div>
        </div>

        {/* Cards */}
        {proxies.map(p => <ProxyCard key={p.ticker} proxy={p} valuation={valuation} isExpanded={expanded[p.ticker]} onToggle={() => toggle(p.ticker)} lang={lang} />)}

        {/* Comparison Table */}
        <div style={{ background: "var(--card-bg)", border: "2px solid #8b5cf6", borderRadius: 12, padding: 18, marginBottom: 18 }}>
          <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 12, color: "#8b5cf6", fontFamily: "'JetBrains Mono', monospace" }}>{t.compTable} {valuation} {t.valUnit}</div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11 }}>
              <thead><tr style={{ borderBottom: "2px solid var(--border)" }}>
                {[t.colCriteria, "AMZN", "CRM", "SKM"].map((h, i) => (
                  <th key={i} style={{ padding: "7px 8px", textAlign: i === 0 ? "left" : "center", fontWeight: 700, color: ["var(--muted)", "#FF9900", "#00A1E0", "#E4002B"][i], fontSize: 11 }}>{h}</th>
                ))}
              </tr></thead>
              <tbody>
                {[
                  [t.colMktCap, ...computed.map(c => fmt(c.marketCapB, lang))],
                  [t.colStake, ...computed.map(c => `${((c.stakeMin + c.stakeMax) / 2 * 100).toFixed(1)}%`)],
                  [t.colInvested, ...computed.map(c => fmt(c.investedB, lang))],
                  [`${t.colValue} ${valuation}${t.billion}`, ...computed.map(c => fmt(c.stakeValueB, lang))],
                  [t.colLeverage, ...computed.map(c => c.leveragePct.toFixed(1) + "%" + (c.leveragePct > 10 ? " ✓✓✓" : c.leveragePct > 2 ? " ✓" : ""))],
                  [t.colRoi, ...computed.map(c => roi(c.stakeValueB, c.investedB))],
                  ["P/E (TTM)", ...proxies.map(p => String(p.pe))],
                  ["Forward P/E", ...proxies.map(p => String(p.forwardPe) + (p.forwardPe < 15 ? " ✓" : ""))],
                  ["PEG", ...proxies.map(p => String(p.peg) + (p.peg < 1 ? " ✓✓" : ""))],
                  [t.colArticles, ...proxies.map(p => String(p.articleCount) + (p.articleCount < 35 ? " ✓✓✓" : p.articleCount > 100 ? " ⚠️" : " ✓"))],
                  [t.colCallsST, "★★★☆☆", "★★★★☆", "★★★★★"],
                  [t.colCallsMT, "★★★★☆", "★★★★★", "★★★★★"],
                  [t.colLeaps, "★★★☆☆", "★★★★☆", "★★★★★"],
                ].map((row, ri) => (
                  <tr key={ri} style={{ borderBottom: "1px solid var(--border)" }}>
                    {row.map((cell, ci) => (
                      <td key={ci} style={{ padding: "6px 8px", textAlign: ci === 0 ? "left" : "center", fontWeight: ci === 0 ? 600 : 400, color: ci === 0 ? "var(--muted)" : "var(--text)", fontFamily: ci > 0 ? "'JetBrains Mono', monospace" : "inherit", fontSize: ci > 0 ? 10 : 11, background: String(cell).includes("✓✓✓") ? "rgba(34,197,94,0.1)" : String(cell).includes("✓✓") ? "rgba(34,197,94,0.05)" : String(cell).includes("⚠️") ? "rgba(239,68,68,0.06)" : "transparent" }}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Final Reco */}
        <div style={{ background: "linear-gradient(135deg, rgba(139,92,246,0.12), rgba(34,197,94,0.08))", border: "2px solid #8b5cf6", borderRadius: 12, padding: 18 }}>
          <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 10, color: "#8b5cf6", fontFamily: "'JetBrains Mono', monospace" }}>🎯 {t.recoTitle}</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 12 }}>
            {[
              { ticker: "SKM", color: "#E4002B", title: `⚡ ${t.recoSKM}`, desc: t.recoSKMDesc(`${valuation}${t.billion}`, fmt(computed[2].stakeValueB, lang), computed[2].leveragePct.toFixed(1), roi(computed[2].stakeValueB, 0.1)) },
              { ticker: "CRM", color: "#00A1E0", title: `📈 ${t.recoCRM}`, desc: t.recoCRMDesc(`${valuation}${t.billion}`, fmt(computed[1].stakeValueB, lang), computed[1].leveragePct.toFixed(1)) },
              { ticker: "AMZN", color: "#FF9900", title: `🏦 ${t.recoAMZN}`, desc: t.recoAMZNDesc(`${valuation}${t.billion}`, fmt(computed[0].stakeValueB, lang), computed[0].leveragePct.toFixed(1)) },
            ].map((r, i) => (
              <div key={i} style={{ background: "var(--card-bg)", borderRadius: 10, padding: 14, border: `2px solid ${r.color}` }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: r.color, letterSpacing: 1, marginBottom: 3 }}>{r.title}</div>
                <div style={{ fontSize: 18, fontWeight: 900, color: r.color, fontFamily: "'JetBrains Mono', monospace", marginBottom: 6 }}>{r.ticker}</div>
                <p style={{ fontSize: 10, lineHeight: 1.55, margin: 0 }}>{r.desc}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 12, padding: "10px 12px", background: "rgba(139,92,246,0.1)", borderRadius: 8, border: "1px solid rgba(139,92,246,0.25)" }}>
            <p style={{ fontSize: 10, lineHeight: 1.5, color: "var(--muted)", margin: 0 }}><strong style={{ color: "#8b5cf6" }}>⚠️</strong> {t.disclaimer}</p>
          </div>
        </div>
        <div style={{ textAlign: "center", marginTop: 14, fontSize: 9, color: "var(--muted)" }}>{t.footer}</div>
      </div>
    </div>
  );
}
