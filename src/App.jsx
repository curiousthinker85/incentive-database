import { useState, useEffect, useRef } from "react";

// ─── MOCK DATA ────────────────────────────────────────────────────────────────
const STORES = [
  { code: "MH001", name: "Mumbai Central", region: "West", target: 1200000, achieved: 1450000 },
  { code: "MH002", name: "Andheri West", region: "West", target: 900000, achieved: 870000 },
  { code: "DL001", name: "Connaught Place", region: "North", target: 1500000, achieved: 1820000 },
  { code: "DL002", name: "Lajpat Nagar", region: "North", target: 800000, achieved: 950000 },
  { code: "KA001", name: "Koramangala", region: "South", target: 1100000, achieved: 1300000 },
  { code: "KA002", name: "Indiranagar", region: "South", target: 750000, achieved: 740000 },
  { code: "TN001", name: "T Nagar", region: "South", target: 1000000, achieved: 1150000 },
  { code: "GJ001", name: "Navrangpura", region: "West", target: 600000, achieved: 720000 },
];

const DESIGNATIONS = ["Store Manager", "Assistant Manager", "Team Leader", "Senior Executive", "Sales Executive"];

const INCENTIVE_SLABS = {
  "Store Manager":     { base: 0.04, excess: 0.06 },
  "Assistant Manager": { base: 0.03, excess: 0.045 },
  "Team Leader":       { base: 0.025, excess: 0.035 },
  "Senior Executive":  { base: 0.02, excess: 0.028 },
  "Sales Executive":   { base: 0.015, excess: 0.022 },
};

function generateEmployees() {
  const names = ["Ravi Kumar","Priya Sharma","Amit Singh","Sunita Patel","Rahul Verma","Neha Gupta","Arun Nair","Divya Menon","Vikas Yadav","Kavita Shah","Suresh Babu","Anita Reddy","Deepak Joshi","Pooja Mishra","Manoj Tiwari","Sneha Pillai","Kiran Desai","Rohit Malhotra","Anjali Sinha","Sanjay Rao","Meera Iyer","Vikram Bose","Lakshmi Nair","Arjun Nayak","Priti Dube","Harsh Kapoor","Swati Chauhan","Rajesh Garg","Fatima Sheikh","Nikhil Agarwal","Tanvi Mehta","Gaurav Jain","Shobha Krishnan","Pavan Reddy","Sonal Shah","Deepa Thomas","Manish Pandey","Ritu Bhatt","Akash Trivedi","Shalini Das"];
  const employees = [];
  let empIdx = 1;
  STORES.forEach(store => {
    DESIGNATIONS.forEach((desig, di) => {
      const count = di === 0 ? 1 : di === 1 ? 2 : di === 2 ? 3 : di === 3 ? 4 : 5;
      for (let i = 0; i < count; i++) {
        const activeDays = Math.floor(Math.random() * 10) + 20; // 20–29 days
        const isActive = activeDays >= 24;
        const achievementPct = store.achieved / store.target;
        let incentiveAmt = 0;
        if (achievementPct >= 1.0 && isActive) {
          const slab = INCENTIVE_SLABS[desig];
          const baseSalaryMap = { "Store Manager":65000,"Assistant Manager":45000,"Team Leader":35000,"Senior Executive":28000,"Sales Executive":22000 };
          const base = baseSalaryMap[desig];
          incentiveAmt = base * slab.base;
          if (achievementPct > 1.0) incentiveAmt += base * slab.excess * (achievementPct - 1);
          incentiveAmt = Math.round(incentiveAmt);
        }
        const statuses = ["Pending", "HR Approved", "Finance Approved", "Disbursed"];
        const statusIdx = Math.floor(Math.random() * 4);
        employees.push({
          id: `EMP${String(empIdx).padStart(4,"0")}`,
          name: names[(empIdx - 1) % names.length],
          designation: desig,
          storeCode: store.code,
          storeName: store.name,
          region: store.region,
          activeDays,
          isActive,
          incentiveType: achievementPct >= 1.2 ? "Super Achiever" : achievementPct >= 1.0 ? "Achiever" : "Non-Achiever",
          incentiveAmount: incentiveAmt,
          approvalStatus: isActive && incentiveAmt > 0 ? statuses[statusIdx] : "Not Eligible",
          achievement: achievementPct,
        });
        empIdx++;
      }
    });
  });
  return employees;
}

const ALL_EMPLOYEES = generateEmployees();

// ─── ICONS ────────────────────────────────────────────────────────────────────
const Icon = ({ name, size = 18, color = "currentColor" }) => {
  const icons = {
    dashboard: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>,
    employees: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
    store: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
    approve: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
    upload: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/></svg>,
    search: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
    filter: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>,
    download: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
    chevron: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>,
    info: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>,
    bell: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>,
    logout: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>,
    chart: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
    settings: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.07 4.93l-1.41 1.41M4.93 4.93l1.41 1.41M4.93 19.07l1.41-1.41M19.07 19.07l-1.41-1.41M12 2v2M12 20v2M2 12h2M20 12h2"/></svg>,
    close: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
    menu: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>,
  };
  return icons[name] || null;
};

// ─── HELPERS ──────────────────────────────────────────────────────────────────
const fmt = (n) => new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(n);
const fmtCur = (n) => `₹${fmt(n)}`;
const pct = (v) => `${(v * 100).toFixed(1)}%`;

const STATUS_COLORS = {
  "Pending":          { bg: "#FFF3CD", text: "#856404", border: "#FFEAA7" },
  "HR Approved":      { bg: "#D1ECF1", text: "#0C5460", border: "#BEE5EB" },
  "Finance Approved": { bg: "#D4EDDA", text: "#155724", border: "#C3E6CB" },
  "Disbursed":        { bg: "#D6EAF8", text: "#1A5276", border: "#AED6F1" },
  "Not Eligible":     { bg: "#F8D7DA", text: "#721C24", border: "#F5C6CB" },
};

const INCENTIVE_COLORS = {
  "Super Achiever": { bg: "#FFF9E6", text: "#B7791F", dot: "#F6AD55" },
  "Achiever":       { bg: "#E6FFED", text: "#276749", dot: "#68D391" },
  "Non-Achiever":   { bg: "#FFF5F5", text: "#9B2C2C", dot: "#FC8181" },
};

// ─── COMPONENTS ───────────────────────────────────────────────────────────────
const Badge = ({ label, type = "status" }) => {
  const cfg = type === "status" ? STATUS_COLORS[label] : INCENTIVE_COLORS[label];
  if (!cfg) return <span>{label}</span>;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 5,
      padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600,
      letterSpacing: "0.04em", background: cfg.bg, color: cfg.text,
      border: `1px solid ${cfg.border || cfg.dot}`,
    }}>
      {type === "incentive" && <span style={{ width: 7, height: 7, borderRadius: "50%", background: cfg.dot, display: "inline-block" }} />}
      {label}
    </span>
  );
};

const StatCard = ({ label, value, sub, accent, icon, trend }) => (
  <div style={{
    background: "#fff", borderRadius: 16, padding: "22px 24px",
    border: "1px solid #EAECF0", boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
    display: "flex", flexDirection: "column", gap: 8, position: "relative", overflow: "hidden",
  }}>
    <div style={{ position: "absolute", top: 0, left: 0, width: 4, height: "100%", background: accent, borderRadius: "16px 0 0 16px" }} />
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
      <span style={{ fontSize: 12, color: "#6B7280", fontWeight: 500, letterSpacing: "0.05em", textTransform: "uppercase" }}>{label}</span>
      <div style={{ background: `${accent}18`, padding: 8, borderRadius: 10 }}>
        <Icon name={icon} size={16} color={accent} />
      </div>
    </div>
    <div style={{ fontSize: 26, fontWeight: 700, color: "#111827", fontFamily: "'DM Mono', monospace" }}>{value}</div>
    {sub && <div style={{ fontSize: 12, color: "#9CA3AF" }}>{sub}</div>}
    {trend !== undefined && (
      <div style={{ fontSize: 12, color: trend >= 0 ? "#10B981" : "#EF4444", fontWeight: 600 }}>
        {trend >= 0 ? "▲" : "▼"} {Math.abs(trend)}% vs last month
      </div>
    )}
  </div>
);

const ProgressBar = ({ value, max, color = "#6366F1" }) => {
  const pctVal = Math.min((value / max) * 100, 100);
  return (
    <div style={{ height: 6, background: "#F3F4F6", borderRadius: 10, overflow: "hidden" }}>
      <div style={{ height: "100%", width: `${pctVal}%`, background: pctVal >= 100 ? "#10B981" : pctVal >= 80 ? color : "#F59E0B", borderRadius: 10, transition: "width 0.8s ease" }} />
    </div>
  );
};

// ─── PAGES ────────────────────────────────────────────────────────────────────

// DASHBOARD PAGE
const Dashboard = ({ employees, currentUser }) => {
  const eligible = employees.filter(e => e.incentiveAmount > 0);
  const totalIncentive = eligible.reduce((s, e) => s + e.incentiveAmount, 0);
  const disbursed = eligible.filter(e => e.approvalStatus === "Disbursed").reduce((s, e) => s + e.incentiveAmount, 0);
  const achievingStores = STORES.filter(s => s.achieved >= s.target).length;

  const byDesig = DESIGNATIONS.map(d => ({
    name: d,
    count: employees.filter(e => e.designation === d && e.incentiveAmount > 0).length,
    amount: employees.filter(e => e.designation === d).reduce((s, e) => s + e.incentiveAmount, 0),
  }));

  const maxAmt = Math.max(...byDesig.map(b => b.amount));

  const byStore = STORES.map(s => ({
    ...s,
    totalIncentive: employees.filter(e => e.storeCode === s.code).reduce((sum, e) => sum + e.incentiveAmount, 0),
    achievementPct: s.achieved / s.target,
    empCount: employees.filter(e => e.storeCode === s.code && e.incentiveAmount > 0).length,
  })).sort((a, b) => b.totalIncentive - a.totalIncentive);

  const approvalPipeline = [
    { label: "Pending", count: eligible.filter(e => e.approvalStatus === "Pending").length, color: "#F59E0B" },
    { label: "HR Approved", count: eligible.filter(e => e.approvalStatus === "HR Approved").length, color: "#06B6D4" },
    { label: "Finance Approved", count: eligible.filter(e => e.approvalStatus === "Finance Approved").length, color: "#10B981" },
    { label: "Disbursed", count: eligible.filter(e => e.approvalStatus === "Disbursed").length, color: "#6366F1" },
  ];
  const pipelineTotal = approvalPipeline.reduce((s, x) => s + x.count, 0);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: "#111827", fontFamily: "'Sora', sans-serif" }}>Incentive Overview</h1>
          <p style={{ margin: 0, fontSize: 13, color: "#6B7280", marginTop: 4 }}>Cycle: January 2025 — Processing in progress</p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <select style={{ padding: "8px 14px", borderRadius: 8, border: "1px solid #E5E7EB", fontSize: 13, color: "#374151", background: "#fff" }}>
            <option>January 2025</option>
            <option>December 2024</option>
            <option>November 2024</option>
          </select>
          <button style={{ padding: "8px 16px", borderRadius: 8, border: "1px solid #E5E7EB", background: "#fff", fontSize: 13, color: "#374151", cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
            <Icon name="download" size={14} /> Export
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
        <StatCard label="Total Incentive Pool" value={fmtCur(totalIncentive)} sub={`${eligible.length} eligible employees`} accent="#6366F1" icon="chart" trend={8.2} />
        <StatCard label="Amount Disbursed" value={fmtCur(disbursed)} sub={`${pct(disbursed / totalIncentive || 0)} of total`} accent="#10B981" icon="approve" trend={12.1} />
        <StatCard label="Achieving Stores" value={`${achievingStores}/${STORES.length}`} sub="Met or exceeded target" accent="#F59E0B" icon="store" trend={-5.0} />
        <StatCard label="Active Employees" value={employees.filter(e => e.isActive).length} sub="≥24 active days" accent="#06B6D4" icon="employees" trend={2.4} />
      </div>

      {/* Middle Row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {/* By Designation */}
        <div style={{ background: "#fff", borderRadius: 16, padding: 24, border: "1px solid #EAECF0", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
          <h3 style={{ margin: "0 0 20px", fontSize: 14, fontWeight: 600, color: "#374151" }}>Incentive by Designation</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {byDesig.map(d => (
              <div key={d.name} style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
                  <span style={{ color: "#374151", fontWeight: 500 }}>{d.name}</span>
                  <span style={{ color: "#6B7280" }}>{fmtCur(d.amount)} <span style={{ fontSize: 11, color: "#9CA3AF" }}>({d.count} emp)</span></span>
                </div>
                <ProgressBar value={d.amount} max={maxAmt} color="#6366F1" />
              </div>
            ))}
          </div>
        </div>

        {/* Approval Pipeline */}
        <div style={{ background: "#fff", borderRadius: 16, padding: 24, border: "1px solid #EAECF0", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
          <h3 style={{ margin: "0 0 20px", fontSize: 14, fontWeight: 600, color: "#374151" }}>Approval Pipeline</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {approvalPipeline.map((s, i) => (
              <div key={s.label} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 32, height: 32, borderRadius: "50%", background: `${s.color}18`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <span style={{ fontSize: 11, fontWeight: 700, color: s.color }}>{i + 1}</span>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4, fontSize: 13 }}>
                    <span style={{ color: "#374151", fontWeight: 500 }}>{s.label}</span>
                    <span style={{ color: "#6B7280" }}>{s.count} employees</span>
                  </div>
                  <div style={{ height: 8, background: "#F3F4F6", borderRadius: 10, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${(s.count / pipelineTotal) * 100}%`, background: s.color, borderRadius: 10 }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 20, padding: "12px 16px", background: "#F9FAFB", borderRadius: 10, display: "flex", justifyContent: "space-between", fontSize: 13 }}>
            <span style={{ color: "#6B7280" }}>Total Eligible</span>
            <span style={{ fontWeight: 700, color: "#111827" }}>{pipelineTotal} employees</span>
          </div>
        </div>
      </div>

      {/* Store Performance */}
      <div style={{ background: "#fff", borderRadius: 16, padding: 24, border: "1px solid #EAECF0", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
        <h3 style={{ margin: "0 0 20px", fontSize: 14, fontWeight: 600, color: "#374151" }}>Store Performance & Incentive</h3>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: "2px solid #F3F4F6" }}>
                {["Store", "Region", "Target", "Achieved", "Achievement %", "Incentive Pool", "Beneficiaries", "Status"].map(h => (
                  <th key={h} style={{ padding: "8px 12px", textAlign: "left", color: "#6B7280", fontWeight: 600, fontSize: 11, letterSpacing: "0.05em", textTransform: "uppercase", whiteSpace: "nowrap" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {byStore.map((s, i) => (
                <tr key={s.code} style={{ borderBottom: "1px solid #F9FAFB", background: i % 2 === 0 ? "#fff" : "#FAFAFA" }}>
                  <td style={{ padding: "10px 12px" }}>
                    <div style={{ fontWeight: 600, color: "#111827" }}>{s.name}</div>
                    <div style={{ fontSize: 11, color: "#9CA3AF" }}>{s.code}</div>
                  </td>
                  <td style={{ padding: "10px 12px", color: "#6B7280" }}>{s.region}</td>
                  <td style={{ padding: "10px 12px", color: "#374151", fontFamily: "'DM Mono', monospace" }}>{fmtCur(s.target)}</td>
                  <td style={{ padding: "10px 12px", color: "#374151", fontFamily: "'DM Mono', monospace" }}>{fmtCur(s.achieved)}</td>
                  <td style={{ padding: "10px 12px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ color: s.achievementPct >= 1 ? "#10B981" : "#EF4444", fontWeight: 600, fontFamily: "'DM Mono', monospace" }}>
                        {pct(s.achievementPct)}
                      </span>
                      <div style={{ flex: 1, minWidth: 60 }}>
                        <ProgressBar value={s.achieved} max={s.target * 1.3} color="#6366F1" />
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: "10px 12px", fontFamily: "'DM Mono', monospace", fontWeight: 600, color: s.totalIncentive > 0 ? "#6366F1" : "#9CA3AF" }}>{fmtCur(s.totalIncentive)}</td>
                  <td style={{ padding: "10px 12px", color: "#6B7280" }}>{s.empCount}</td>
                  <td style={{ padding: "10px 12px" }}>
                    <span style={{
                      padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600,
                      background: s.achievementPct >= 1.2 ? "#FEF3C7" : s.achievementPct >= 1.0 ? "#D1FAE5" : "#FEE2E2",
                      color: s.achievementPct >= 1.2 ? "#92400E" : s.achievementPct >= 1.0 ? "#065F46" : "#991B1B",
                    }}>
                      {s.achievementPct >= 1.2 ? "🏆 Super" : s.achievementPct >= 1.0 ? "✓ Achieved" : "✗ Missed"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// EMPLOYEE TABLE PAGE
const EmployeeTable = ({ employees, currentUser }) => {
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({ region: "", designation: "", status: "", incentiveType: "", store: "" });
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState("id");
  const [sortDir, setSortDir] = useState("asc");
  const PAGE_SIZE = 15;

  const filtered = employees.filter(e => {
    if (search && !`${e.id} ${e.name} ${e.storeCode} ${e.storeName}`.toLowerCase().includes(search.toLowerCase())) return false;
    if (filters.region && e.region !== filters.region) return false;
    if (filters.designation && e.designation !== filters.designation) return false;
    if (filters.status && e.approvalStatus !== filters.status) return false;
    if (filters.incentiveType && e.incentiveType !== filters.incentiveType) return false;
    if (filters.store && e.storeCode !== filters.store) return false;
    return true;
  }).sort((a, b) => {
    const v = sortDir === "asc" ? 1 : -1;
    if (sortBy === "amount") return (a.incentiveAmount - b.incentiveAmount) * v;
    if (sortBy === "days") return (a.activeDays - b.activeDays) * v;
    return (a[sortBy] > b[sortBy] ? 1 : -1) * v;
  });

  const pages = Math.ceil(filtered.length / PAGE_SIZE);
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleSort = (col) => {
    if (sortBy === col) setSortDir(d => d === "asc" ? "desc" : "asc");
    else { setSortBy(col); setSortDir("asc"); }
  };

  const SortIcon = ({ col }) => (
    <span style={{ fontSize: 10, color: sortBy === col ? "#6366F1" : "#D1D5DB", marginLeft: 4 }}>
      {sortBy === col ? (sortDir === "asc" ? "▲" : "▼") : "↕"}
    </span>
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: "#111827", fontFamily: "'Sora', sans-serif" }}>Employee Incentives</h1>
          <p style={{ margin: 0, fontSize: 13, color: "#6B7280", marginTop: 4 }}>{filtered.length} records found</p>
        </div>
        <button style={{ padding: "8px 16px", borderRadius: 8, border: "1px solid #E5E7EB", background: "#fff", fontSize: 13, color: "#374151", cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
          <Icon name="download" size={14} /> Download CSV
        </button>
      </div>

      {/* Search & Filters */}
      <div style={{ background: "#fff", borderRadius: 14, padding: "16px 20px", border: "1px solid #EAECF0", display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, flex: "1 1 220px", background: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: 8, padding: "8px 12px" }}>
          <Icon name="search" size={15} color="#9CA3AF" />
          <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Search by name, emp code, store..." style={{ border: "none", background: "transparent", outline: "none", fontSize: 13, color: "#374151", width: "100%" }} />
        </div>
        {[
          { key: "region", opts: ["", "North", "South", "East", "West"], label: "Region" },
          { key: "designation", opts: ["", ...DESIGNATIONS], label: "Designation" },
          { key: "status", opts: ["", "Pending", "HR Approved", "Finance Approved", "Disbursed", "Not Eligible"], label: "Status" },
          { key: "incentiveType", opts: ["", "Super Achiever", "Achiever", "Non-Achiever"], label: "Type" },
          { key: "store", opts: ["", ...STORES.map(s => s.code)], label: "Store" },
        ].map(f => (
          <select key={f.key} value={filters[f.key]} onChange={e => { setFilters(p => ({ ...p, [f.key]: e.target.value })); setPage(1); }}
            style={{ padding: "8px 12px", borderRadius: 8, border: "1px solid #E5E7EB", fontSize: 13, color: "#374151", background: "#fff", cursor: "pointer" }}>
            <option value="">{f.label}: All</option>
            {f.opts.filter(Boolean).map(o => <option key={o} value={o}>{o}</option>)}
          </select>
        ))}
      </div>

      {/* Table */}
      <div style={{ background: "#fff", borderRadius: 14, border: "1px solid #EAECF0", overflow: "hidden", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ background: "#F9FAFB", borderBottom: "2px solid #F3F4F6" }}>
                {[
                  { label: "Emp Code", key: "id" },
                  { label: "Name", key: "name" },
                  { label: "Designation", key: "designation" },
                  { label: "Store", key: "storeCode" },
                  { label: "Active Days", key: "days" },
                  { label: "Status", key: "isActive" },
                  { label: "Incentive Type", key: "incentiveType" },
                  { label: "Amount", key: "amount" },
                  { label: "Approval", key: "approvalStatus" },
                ].map(h => (
                  <th key={h.key} onClick={() => handleSort(h.key)}
                    style={{ padding: "10px 14px", textAlign: "left", color: "#6B7280", fontWeight: 600, fontSize: 11, letterSpacing: "0.05em", textTransform: "uppercase", whiteSpace: "nowrap", cursor: "pointer", userSelect: "none" }}>
                    {h.label}<SortIcon col={h.key} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paged.map((e, i) => (
                <tr key={e.id} style={{ borderBottom: "1px solid #F3F4F6", background: i % 2 === 0 ? "#fff" : "#FAFAFA", transition: "background 0.15s" }}
                  onMouseEnter={ev => ev.currentTarget.style.background = "#F5F3FF"}
                  onMouseLeave={ev => ev.currentTarget.style.background = i % 2 === 0 ? "#fff" : "#FAFAFA"}>
                  <td style={{ padding: "10px 14px", fontFamily: "'DM Mono', monospace", fontWeight: 600, color: "#6366F1" }}>{e.id}</td>
                  <td style={{ padding: "10px 14px" }}>
                    <div style={{ fontWeight: 600, color: "#111827" }}>{e.name}</div>
                    <div style={{ fontSize: 11, color: "#9CA3AF" }}>{e.region}</div>
                  </td>
                  <td style={{ padding: "10px 14px", color: "#374151" }}>{e.designation}</td>
                  <td style={{ padding: "10px 14px" }}>
                    <div style={{ fontWeight: 500, color: "#374151" }}>{e.storeName}</div>
                    <div style={{ fontSize: 11, color: "#9CA3AF" }}>{e.storeCode}</div>
                  </td>
                  <td style={{ padding: "10px 14px", textAlign: "center" }}>
                    <span style={{ fontFamily: "'DM Mono', monospace", fontWeight: 600, color: e.activeDays >= 24 ? "#10B981" : "#EF4444" }}>
                      {e.activeDays}
                    </span>
                  </td>
                  <td style={{ padding: "10px 14px" }}>
                    <span style={{
                      padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600,
                      background: e.isActive ? "#D1FAE5" : "#FEE2E2",
                      color: e.isActive ? "#065F46" : "#991B1B"
                    }}>{e.isActive ? "Active" : "Inactive"}</span>
                  </td>
                  <td style={{ padding: "10px 14px" }}><Badge label={e.incentiveType} type="incentive" /></td>
                  <td style={{ padding: "10px 14px", fontFamily: "'DM Mono', monospace", fontWeight: 700, color: e.incentiveAmount > 0 ? "#111827" : "#9CA3AF" }}>
                    {e.incentiveAmount > 0 ? fmtCur(e.incentiveAmount) : "—"}
                  </td>
                  <td style={{ padding: "10px 14px" }}><Badge label={e.approvalStatus} type="status" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div style={{ padding: "12px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #F3F4F6", background: "#FAFAFA" }}>
          <span style={{ fontSize: 13, color: "#6B7280" }}>
            Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
          </span>
          <div style={{ display: "flex", gap: 6 }}>
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
              style={{ padding: "6px 12px", borderRadius: 7, border: "1px solid #E5E7EB", background: "#fff", cursor: page === 1 ? "not-allowed" : "pointer", color: page === 1 ? "#D1D5DB" : "#374151", fontSize: 13 }}>←</button>
            {Array.from({ length: Math.min(5, pages) }, (_, i) => {
              const p = Math.max(1, Math.min(page - 2, pages - 4)) + i;
              return (
                <button key={p} onClick={() => setPage(p)}
                  style={{ padding: "6px 12px", borderRadius: 7, border: `1px solid ${p === page ? "#6366F1" : "#E5E7EB"}`, background: p === page ? "#6366F1" : "#fff", color: p === page ? "#fff" : "#374151", cursor: "pointer", fontSize: 13, fontWeight: p === page ? 700 : 400 }}>{p}</button>
              );
            })}
            <button onClick={() => setPage(p => Math.min(pages, p + 1))} disabled={page === pages}
              style={{ padding: "6px 12px", borderRadius: 7, border: "1px solid #E5E7EB", background: "#fff", cursor: page === pages ? "not-allowed" : "pointer", color: page === pages ? "#D1D5DB" : "#374151", fontSize: 13 }}>→</button>
          </div>
        </div>
      </div>
    </div>
  );
};

// APPROVAL PAGE
const ApprovalPage = ({ employees, setEmployees, currentUser }) => {
  const [selected, setSelected] = useState([]);
  const [tab, setTab] = useState("Pending");
  const [msg, setMsg] = useState("");

  const canApprove = currentUser.role === "hr" || currentUser.role === "finance" || currentUser.role === "admin";
  const nextStatus = { hr: "HR Approved", finance: "Finance Approved", admin: "Finance Approved" };

  const visible = employees.filter(e => e.incentiveAmount > 0 && e.approvalStatus === tab);

  const toggleSelect = (id) => setSelected(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);
  const toggleAll = () => setSelected(s => s.length === visible.length ? [] : visible.map(e => e.id));

  const handleApprove = (ids) => {
    const next = nextStatus[currentUser.role] || "HR Approved";
    setEmployees(prev => prev.map(e => ids.includes(e.id) ? { ...e, approvalStatus: next } : e));
    setSelected([]);
    setMsg(`✓ ${ids.length} record(s) moved to "${next}"`);
    setTimeout(() => setMsg(""), 4000);
  };

  const handleReject = (ids) => {
    setEmployees(prev => prev.map(e => ids.includes(e.id) ? { ...e, approvalStatus: "Pending" } : e));
    setSelected([]);
    setMsg(`↩ ${ids.length} record(s) returned to Pending`);
    setTimeout(() => setMsg(""), 4000);
  };

  const TABS = ["Pending", "HR Approved", "Finance Approved", "Disbursed"];
  const tabCounts = TABS.map(t => employees.filter(e => e.incentiveAmount > 0 && e.approvalStatus === t).length);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div>
        <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: "#111827", fontFamily: "'Sora', sans-serif" }}>Approval Workflow</h1>
        <p style={{ margin: 0, fontSize: 13, color: "#6B7280", marginTop: 4 }}>
          Logged in as: <strong>{currentUser.name}</strong> ({currentUser.role.toUpperCase()}) — Can approve: {canApprove ? "Yes" : "No"}
        </p>
      </div>

      {msg && (
        <div style={{ padding: "12px 18px", background: "#D1FAE5", border: "1px solid #A7F3D0", borderRadius: 10, color: "#065F46", fontSize: 13, fontWeight: 500 }}>
          {msg}
        </div>
      )}

      {/* Tab bar */}
      <div style={{ display: "flex", gap: 4, background: "#F3F4F6", borderRadius: 12, padding: 4 }}>
        {TABS.map((t, i) => (
          <button key={t} onClick={() => { setTab(t); setSelected([]); }}
            style={{
              flex: 1, padding: "8px 16px", borderRadius: 9, border: "none", cursor: "pointer", fontSize: 13, fontWeight: tab === t ? 700 : 500,
              background: tab === t ? "#fff" : "transparent", color: tab === t ? "#111827" : "#6B7280",
              boxShadow: tab === t ? "0 1px 4px rgba(0,0,0,0.1)" : "none", display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
            }}>
            {t}
            <span style={{ padding: "1px 7px", borderRadius: 20, fontSize: 11, background: tab === t ? "#6366F1" : "#E5E7EB", color: tab === t ? "#fff" : "#6B7280", fontWeight: 700 }}>
              {tabCounts[i]}
            </span>
          </button>
        ))}
      </div>

      {/* Bulk Actions */}
      {canApprove && visible.length > 0 && (
        <div style={{ display: "flex", gap: 10, alignItems: "center", padding: "12px 16px", background: selected.length > 0 ? "#EEF2FF" : "#F9FAFB", borderRadius: 10, border: `1px solid ${selected.length > 0 ? "#C7D2FE" : "#E5E7EB"}`, transition: "all 0.2s" }}>
          <span style={{ fontSize: 13, color: "#6B7280" }}>
            {selected.length > 0 ? `${selected.length} selected` : "Select records to bulk approve"}
          </span>
          {selected.length > 0 && (
            <>
              <button onClick={() => handleApprove(selected)}
                style={{ padding: "7px 16px", borderRadius: 8, border: "none", background: "#6366F1", color: "#fff", fontWeight: 600, fontSize: 13, cursor: "pointer" }}>
                ✓ Approve Selected
              </button>
              <button onClick={() => handleReject(selected)}
                style={{ padding: "7px 16px", borderRadius: 8, border: "1px solid #E5E7EB", background: "#fff", color: "#EF4444", fontWeight: 600, fontSize: 13, cursor: "pointer" }}>
                ↩ Return to Pending
              </button>
            </>
          )}
          {tab === "Finance Approved" && canApprove && selected.length > 0 && (
            <button onClick={() => { setEmployees(prev => prev.map(e => selected.includes(e.id) ? { ...e, approvalStatus: "Disbursed" } : e)); setSelected([]); setMsg(`💸 ${selected.length} records marked as Disbursed`); setTimeout(() => setMsg(""), 4000); }}
              style={{ padding: "7px 16px", borderRadius: 8, border: "none", background: "#10B981", color: "#fff", fontWeight: 600, fontSize: 13, cursor: "pointer" }}>
              💸 Mark Disbursed
            </button>
          )}
        </div>
      )}

      {/* Table */}
      <div style={{ background: "#fff", borderRadius: 14, border: "1px solid #EAECF0", overflow: "hidden" }}>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ background: "#F9FAFB", borderBottom: "2px solid #F3F4F6" }}>
                {canApprove && <th style={{ padding: "10px 14px", width: 40 }}>
                  <input type="checkbox" checked={selected.length === visible.length && visible.length > 0} onChange={toggleAll} style={{ cursor: "pointer" }} />
                </th>}
                {["Emp Code", "Name", "Designation", "Store", "Active Days", "Incentive Type", "Amount", "Current Status", "Action"].map(h => (
                  <th key={h} style={{ padding: "10px 14px", textAlign: "left", color: "#6B7280", fontWeight: 600, fontSize: 11, letterSpacing: "0.05em", textTransform: "uppercase", whiteSpace: "nowrap" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visible.length === 0 ? (
                <tr><td colSpan={9} style={{ padding: 40, textAlign: "center", color: "#9CA3AF", fontSize: 14 }}>No records in this stage</td></tr>
              ) : visible.map((e, i) => (
                <tr key={e.id} style={{ borderBottom: "1px solid #F3F4F6", background: selected.includes(e.id) ? "#EEF2FF" : i % 2 === 0 ? "#fff" : "#FAFAFA" }}>
                  {canApprove && <td style={{ padding: "10px 14px" }}>
                    <input type="checkbox" checked={selected.includes(e.id)} onChange={() => toggleSelect(e.id)} style={{ cursor: "pointer" }} />
                  </td>}
                  <td style={{ padding: "10px 14px", fontFamily: "'DM Mono', monospace", fontWeight: 600, color: "#6366F1" }}>{e.id}</td>
                  <td style={{ padding: "10px 14px", fontWeight: 600, color: "#111827" }}>{e.name}</td>
                  <td style={{ padding: "10px 14px", color: "#374151" }}>{e.designation}</td>
                  <td style={{ padding: "10px 14px" }}>
                    <div style={{ fontWeight: 500, color: "#374151" }}>{e.storeName}</div>
                    <div style={{ fontSize: 11, color: "#9CA3AF" }}>{e.storeCode}</div>
                  </td>
                  <td style={{ padding: "10px 14px", textAlign: "center", fontFamily: "'DM Mono', monospace", fontWeight: 700, color: e.activeDays >= 24 ? "#10B981" : "#EF4444" }}>{e.activeDays}</td>
                  <td style={{ padding: "10px 14px" }}><Badge label={e.incentiveType} type="incentive" /></td>
                  <td style={{ padding: "10px 14px", fontFamily: "'DM Mono', monospace", fontWeight: 700, color: "#111827" }}>{fmtCur(e.incentiveAmount)}</td>
                  <td style={{ padding: "10px 14px" }}><Badge label={e.approvalStatus} type="status" /></td>
                  <td style={{ padding: "10px 14px" }}>
                    {canApprove && (tab === "Pending" || tab === "HR Approved") && (
                      <button onClick={() => handleApprove([e.id])}
                        style={{ padding: "5px 12px", borderRadius: 7, border: "none", background: "#6366F1", color: "#fff", fontWeight: 600, fontSize: 12, cursor: "pointer" }}>
                        Approve
                      </button>
                    )}
                    {tab === "Finance Approved" && canApprove && (
                      <button onClick={() => { setEmployees(prev => prev.map(x => x.id === e.id ? { ...x, approvalStatus: "Disbursed" } : x)); setMsg("💸 Marked as Disbursed"); setTimeout(() => setMsg(""), 4000); }}
                        style={{ padding: "5px 12px", borderRadius: 7, border: "none", background: "#10B981", color: "#fff", fontWeight: 600, fontSize: 12, cursor: "pointer" }}>
                        Disburse
                      </button>
                    )}
                    {tab === "Disbursed" && <span style={{ color: "#9CA3AF", fontSize: 12 }}>Completed</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ padding: "12px 20px", background: "#F9FAFB", borderTop: "1px solid #F3F4F6", display: "flex", justifyContent: "space-between", fontSize: 13, color: "#6B7280" }}>
          <span>{visible.length} records in "{tab}"</span>
          <span style={{ fontWeight: 700, color: "#111827" }}>
            Total: {fmtCur(visible.reduce((s, e) => s + e.incentiveAmount, 0))}
          </span>
        </div>
      </div>
    </div>
  );
};

// UPLOAD PAGE
const UploadPage = ({ onUpload }) => {
  const [dragOver, setDragOver] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [preview, setPreview] = useState(null);
  const fileRef = useRef();

  const sampleData = [
    { "EMP_CODE": "EMP0001", "EMP_NAME": "New Employee", "DESIGNATION": "Sales Executive", "STORE_CODE": "MH001", "ACTIVE_DAYS": 26 },
    { "EMP_CODE": "EMP0002", "EMP_NAME": "Another Employee", "DESIGNATION": "Team Leader", "STORE_CODE": "DL001", "ACTIVE_DAYS": 22 },
  ];

  const simulateUpload = (file) => {
    setUploading(true);
    setProgress(0);
    let p = 0;
    const iv = setInterval(() => {
      p += Math.random() * 20;
      if (p >= 100) {
        p = 100;
        clearInterval(iv);
        setUploading(false);
        setProgress(100);
        setUploadedFiles(prev => [...prev, {
          name: file.name,
          size: `${(file.size / 1024).toFixed(1)} KB`,
          time: new Date().toLocaleTimeString(),
          status: "Success",
          records: Math.floor(Math.random() * 50) + 10,
        }]);
        setPreview(sampleData);
      }
      setProgress(Math.min(p, 100));
    }, 200);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) simulateUpload(file);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div>
        <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: "#111827", fontFamily: "'Sora', sans-serif" }}>Upload Master Files</h1>
        <p style={{ margin: 0, fontSize: 13, color: "#6B7280", marginTop: 4 }}>Upload Employee Master or Store Target files to update the incentive system</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {/* Upload Zone */}
        <div>
          <div
            onDragOver={e => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            onClick={() => fileRef.current?.click()}
            style={{
              border: `2px dashed ${dragOver ? "#6366F1" : "#D1D5DB"}`,
              borderRadius: 16, padding: "40px 20px", textAlign: "center", cursor: "pointer",
              background: dragOver ? "#EEF2FF" : "#F9FAFB", transition: "all 0.2s",
            }}>
            <input ref={fileRef} type="file" accept=".csv,.xlsx,.xls" style={{ display: "none" }} onChange={e => { if (e.target.files[0]) simulateUpload(e.target.files[0]); }} />
            <div style={{ width: 56, height: 56, borderRadius: 16, background: "#EEF2FF", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
              <Icon name="upload" size={24} color="#6366F1" />
            </div>
            <p style={{ margin: "0 0 6px", fontSize: 15, fontWeight: 600, color: "#374151" }}>Drop your file here</p>
            <p style={{ margin: 0, fontSize: 13, color: "#9CA3AF" }}>Supports .CSV, .XLSX — Max 10MB</p>
            <div style={{ marginTop: 16, display: "inline-block", padding: "8px 20px", borderRadius: 8, background: "#6366F1", color: "#fff", fontWeight: 600, fontSize: 13 }}>Browse File</div>
          </div>

          {uploading && (
            <div style={{ marginTop: 16, background: "#fff", borderRadius: 12, padding: 16, border: "1px solid #E5E7EB" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 8 }}>
                <span style={{ color: "#374151", fontWeight: 500 }}>Uploading & Validating...</span>
                <span style={{ color: "#6366F1", fontWeight: 700 }}>{Math.round(progress)}%</span>
              </div>
              <div style={{ height: 6, background: "#F3F4F6", borderRadius: 10, overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${progress}%`, background: "linear-gradient(90deg, #6366F1, #8B5CF6)", borderRadius: 10, transition: "width 0.3s ease" }} />
              </div>
            </div>
          )}
        </div>

        {/* Instructions */}
        <div style={{ background: "#fff", borderRadius: 16, padding: 24, border: "1px solid #EAECF0" }}>
          <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 700, color: "#374151" }}>File Format Requirements</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {[
              { title: "Employee Master", fields: "EMP_CODE, EMP_NAME, DESIGNATION, STORE_CODE, ACTIVE_DAYS", note: "Active Days ≥ 24 = Eligible" },
              { title: "Store Target File", fields: "STORE_CODE, STORE_NAME, REGION, TARGET_AMT, ACHIEVED_AMT", note: "Achievement % calculated automatically" },
            ].map(f => (
              <div key={f.title} style={{ padding: 14, background: "#F9FAFB", borderRadius: 10, border: "1px solid #E5E7EB" }}>
                <div style={{ fontWeight: 700, color: "#111827", fontSize: 13, marginBottom: 6 }}>{f.title}</div>
                <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: "#6B7280", background: "#F3F4F6", padding: "6px 10px", borderRadius: 6, marginBottom: 6 }}>{f.fields}</div>
                <div style={{ fontSize: 11, color: "#F59E0B", fontWeight: 500 }}>ℹ {f.note}</div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 16 }}>
            <button style={{ padding: "8px 16px", borderRadius: 8, border: "1px solid #E5E7EB", background: "#fff", fontSize: 13, color: "#6366F1", fontWeight: 600, cursor: "pointer", width: "100%" }}>
              ↓ Download Sample Template
            </button>
          </div>
        </div>
      </div>

      {/* Uploaded Files */}
      {uploadedFiles.length > 0 && (
        <div style={{ background: "#fff", borderRadius: 16, border: "1px solid #EAECF0", overflow: "hidden" }}>
          <div style={{ padding: "16px 20px", borderBottom: "1px solid #F3F4F6" }}>
            <h3 style={{ margin: 0, fontSize: 14, fontWeight: 700, color: "#374151" }}>Upload History</h3>
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ background: "#F9FAFB" }}>
                {["File Name", "Size", "Time", "Records", "Status"].map(h => (
                  <th key={h} style={{ padding: "8px 16px", textAlign: "left", color: "#6B7280", fontWeight: 600, fontSize: 11, letterSpacing: "0.05em", textTransform: "uppercase" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {uploadedFiles.map((f, i) => (
                <tr key={i} style={{ borderTop: "1px solid #F3F4F6" }}>
                  <td style={{ padding: "12px 16px", fontWeight: 600, color: "#374151" }}>📄 {f.name}</td>
                  <td style={{ padding: "12px 16px", color: "#6B7280" }}>{f.size}</td>
                  <td style={{ padding: "12px 16px", color: "#6B7280" }}>{f.time}</td>
                  <td style={{ padding: "12px 16px", fontWeight: 700, color: "#6366F1" }}>{f.records} records</td>
                  <td style={{ padding: "12px 16px" }}>
                    <span style={{ padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600, background: "#D1FAE5", color: "#065F46" }}>✓ {f.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Preview */}
      {preview && (
        <div style={{ background: "#fff", borderRadius: 16, border: "1px solid #EAECF0", overflow: "hidden" }}>
          <div style={{ padding: "16px 20px", borderBottom: "1px solid #F3F4F6", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h3 style={{ margin: 0, fontSize: 14, fontWeight: 700, color: "#374151" }}>Data Preview (first 2 rows)</h3>
            <span style={{ padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600, background: "#FEF3C7", color: "#92400E" }}>⚠ Review before committing</span>
          </div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr style={{ background: "#F9FAFB" }}>
                  {Object.keys(preview[0]).map(k => (
                    <th key={k} style={{ padding: "8px 16px", textAlign: "left", color: "#6B7280", fontWeight: 600, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.05em" }}>{k}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {preview.map((row, i) => (
                  <tr key={i} style={{ borderTop: "1px solid #F3F4F6" }}>
                    {Object.values(row).map((v, j) => (
                      <td key={j} style={{ padding: "10px 16px", color: "#374151" }}>{String(v)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{ padding: "12px 20px", borderTop: "1px solid #F3F4F6", display: "flex", gap: 10, justifyContent: "flex-end" }}>
            <button onClick={() => setPreview(null)} style={{ padding: "8px 18px", borderRadius: 8, border: "1px solid #E5E7EB", background: "#fff", fontSize: 13, cursor: "pointer", color: "#6B7280" }}>Discard</button>
            <button style={{ padding: "8px 18px", borderRadius: 8, border: "none", background: "#6366F1", color: "#fff", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Commit to Database</button>
          </div>
        </div>
      )}
    </div>
  );
};

// SUMMARY PAGE
const SummaryPage = ({ employees }) => {
  const [groupBy, setGroupBy] = useState("designation");

  const grouped = groupBy === "designation"
    ? DESIGNATIONS.map(d => {
        const emps = employees.filter(e => e.designation === d);
        return {
          key: d, label: d,
          total: emps.length,
          eligible: emps.filter(e => e.incentiveAmount > 0).length,
          amount: emps.reduce((s, e) => s + e.incentiveAmount, 0),
          disbursed: emps.filter(e => e.approvalStatus === "Disbursed").reduce((s, e) => s + e.incentiveAmount, 0),
          super: emps.filter(e => e.incentiveType === "Super Achiever").length,
        };
      })
    : groupBy === "store"
    ? STORES.map(s => {
        const emps = employees.filter(e => e.storeCode === s.code);
        return {
          key: s.code, label: `${s.name} (${s.code})`,
          total: emps.length, eligible: emps.filter(e => e.incentiveAmount > 0).length,
          amount: emps.reduce((s2, e) => s2 + e.incentiveAmount, 0),
          disbursed: emps.filter(e => e.approvalStatus === "Disbursed").reduce((s2, e) => s2 + e.incentiveAmount, 0),
          super: emps.filter(e => e.incentiveType === "Super Achiever").length,
          achievement: s.achieved / s.target,
        };
      }).sort((a, b) => b.amount - a.amount)
    : ["North", "South", "East", "West"].map(r => {
        const emps = employees.filter(e => e.region === r);
        return {
          key: r, label: `${r} Region`,
          total: emps.length, eligible: emps.filter(e => e.incentiveAmount > 0).length,
          amount: emps.reduce((s, e) => s + e.incentiveAmount, 0),
          disbursed: emps.filter(e => e.approvalStatus === "Disbursed").reduce((s, e) => s + e.incentiveAmount, 0),
          super: emps.filter(e => e.incentiveType === "Super Achiever").length,
        };
      }).filter(r => r.total > 0).sort((a, b) => b.amount - a.amount);

  const maxAmt = Math.max(...grouped.map(g => g.amount), 1);
  const grand = { amount: grouped.reduce((s, g) => s + g.amount, 0), disbursed: grouped.reduce((s, g) => s + g.disbursed, 0), eligible: grouped.reduce((s, g) => s + g.eligible, 0) };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: "#111827", fontFamily: "'Sora', sans-serif" }}>Summary Report</h1>
          <p style={{ margin: 0, fontSize: 13, color: "#6B7280", marginTop: 4 }}>Aggregated incentive data across the organization</p>
        </div>
        <div style={{ display: "flex", gap: 8, background: "#F3F4F6", borderRadius: 10, padding: 3 }}>
          {[["designation", "By Designation"], ["store", "By Store"], ["region", "By Region"]].map(([v, l]) => (
            <button key={v} onClick={() => setGroupBy(v)}
              style={{ padding: "7px 16px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 13, fontWeight: groupBy === v ? 700 : 500, background: groupBy === v ? "#fff" : "transparent", color: groupBy === v ? "#111827" : "#6B7280", boxShadow: groupBy === v ? "0 1px 3px rgba(0,0,0,0.1)" : "none" }}>
              {l}
            </button>
          ))}
        </div>
      </div>

      {/* Grand Total */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
        <StatCard label="Total Incentive" value={fmtCur(grand.amount)} sub="All eligible employees" accent="#6366F1" icon="chart" />
        <StatCard label="Disbursed" value={fmtCur(grand.disbursed)} sub={`${pct(grand.disbursed / grand.amount || 0)} disbursed`} accent="#10B981" icon="approve" />
        <StatCard label="Eligible Count" value={grand.eligible} sub="Employees with incentive > 0" accent="#F59E0B" icon="employees" />
      </div>

      {/* Grouped Table */}
      <div style={{ background: "#fff", borderRadius: 16, border: "1px solid #EAECF0", overflow: "hidden" }}>
        <div style={{ padding: "16px 24px", borderBottom: "1px solid #F3F4F6" }}>
          <h3 style={{ margin: 0, fontSize: 14, fontWeight: 700, color: "#374151" }}>{groupBy === "designation" ? "Designation" : groupBy === "store" ? "Store" : "Region"} Breakdown</h3>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ background: "#F9FAFB", borderBottom: "2px solid #F3F4F6" }}>
                {["Group", "Total Emp", "Eligible", "Super Achievers", "Total Incentive", "Disbursed", "Pending", "Visual"].map(h => (
                  <th key={h} style={{ padding: "10px 16px", textAlign: "left", color: "#6B7280", fontWeight: 600, fontSize: 11, letterSpacing: "0.05em", textTransform: "uppercase", whiteSpace: "nowrap" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {grouped.map((g, i) => (
                <tr key={g.key} style={{ borderBottom: "1px solid #F3F4F6", background: i % 2 === 0 ? "#fff" : "#FAFAFA" }}>
                  <td style={{ padding: "12px 16px" }}>
                    <div style={{ fontWeight: 700, color: "#111827" }}>{g.label}</div>
                    {g.achievement && <div style={{ fontSize: 11, color: g.achievement >= 1 ? "#10B981" : "#EF4444", fontWeight: 600 }}>Achievement: {pct(g.achievement)}</div>}
                  </td>
                  <td style={{ padding: "12px 16px", textAlign: "center", color: "#6B7280", fontWeight: 600 }}>{g.total}</td>
                  <td style={{ padding: "12px 16px", textAlign: "center" }}>
                    <span style={{ color: "#6366F1", fontWeight: 700 }}>{g.eligible}</span>
                    <span style={{ color: "#9CA3AF", fontSize: 11 }}> / {g.total}</span>
                  </td>
                  <td style={{ padding: "12px 16px", textAlign: "center" }}>
                    <span style={{ padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 700, background: "#FEF3C7", color: "#92400E" }}>🏆 {g.super}</span>
                  </td>
                  <td style={{ padding: "12px 16px", fontFamily: "'DM Mono', monospace", fontWeight: 700, color: "#111827" }}>{fmtCur(g.amount)}</td>
                  <td style={{ padding: "12px 16px", fontFamily: "'DM Mono', monospace", fontWeight: 600, color: "#10B981" }}>{fmtCur(g.disbursed)}</td>
                  <td style={{ padding: "12px 16px", fontFamily: "'DM Mono', monospace", color: "#F59E0B", fontWeight: 600 }}>{fmtCur(g.amount - g.disbursed)}</td>
                  <td style={{ padding: "12px 16px", minWidth: 120 }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                      <ProgressBar value={g.amount} max={maxAmt} color="#6366F1" />
                      <div style={{ fontSize: 10, color: "#9CA3AF" }}>{pct(g.amount / grand.amount)} of total</div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr style={{ background: "#F0F1FF", borderTop: "2px solid #C7D2FE" }}>
                <td style={{ padding: "12px 16px", fontWeight: 800, color: "#111827" }}>Grand Total</td>
                <td colSpan={2} style={{ padding: "12px 16px", textAlign: "center", fontWeight: 700, color: "#6366F1" }}>{grand.eligible} eligible</td>
                <td colSpan={1} />
                <td style={{ padding: "12px 16px", fontFamily: "'DM Mono', monospace", fontWeight: 800, color: "#111827", fontSize: 15 }}>{fmtCur(grand.amount)}</td>
                <td style={{ padding: "12px 16px", fontFamily: "'DM Mono', monospace", fontWeight: 700, color: "#10B981" }}>{fmtCur(grand.disbursed)}</td>
                <td style={{ padding: "12px 16px", fontFamily: "'DM Mono', monospace", fontWeight: 700, color: "#F59E0B" }}>{fmtCur(grand.amount - grand.disbursed)}</td>
                <td />
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
};

// SYSTEM FLOW PAGE
const FlowPage = () => (
  <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
    <div>
      <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: "#111827", fontFamily: "'Sora', sans-serif" }}>System Architecture & Flow</h1>
      <p style={{ margin: 0, fontSize: 13, color: "#6B7280", marginTop: 4 }}>Implementation guide for the enterprise incentive system</p>
    </div>

    {/* Flow Steps */}
    <div style={{ background: "#fff", borderRadius: 16, padding: 28, border: "1px solid #EAECF0" }}>
      <h3 style={{ margin: "0 0 20px", fontSize: 15, fontWeight: 700, color: "#374151" }}>End-to-End Process Flow</h3>
      <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
        {[
          { step: 1, title: "Regional HR Uploads Files", detail: "HR uploads Employee Master (CSV/XLSX) via the File Upload portal. File is validated for required columns, data types, and duplicates before loading.", color: "#6366F1", icon: "upload" },
          { step: 2, title: "System Validates & Loads Data", detail: "Backend validates Active Days (must be ≥ 24 for eligibility), maps employees to stores via STORE_CODE, and stores in emp_master and store_targets tables.", color: "#8B5CF6", icon: "settings" },
          { step: 3, title: "Incentive Calculation Engine", detail: "System calculates achievement % (Achieved / Target). If ≥ 100%, eligible employees receive incentive based on designation slab rates. Super Achiever bonus applied for ≥ 120%.", color: "#06B6D4", icon: "chart" },
          { step: 4, title: "HR Level-1 Approval", detail: "Regional HR reviews employee list, verifies active days, incentive type, and amount. Can approve individual or bulk. Records move to 'HR Approved' status.", color: "#F59E0B", icon: "approve" },
          { step: 5, title: "Finance Level-2 Approval", detail: "Finance team reviews approved list, validates budget allocation, and gives final approval. Records move to 'Finance Approved'.", color: "#EF4444", icon: "approve" },
          { step: 6, title: "Payroll Disbursement", detail: "Finance marks records as 'Disbursed' after payment is processed. Final export generated for payroll integration. Audit log maintained.", color: "#10B981", icon: "download" },
        ].map((s, i, arr) => (
          <div key={s.step} style={{ display: "flex", gap: 16 }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", minWidth: 48 }}>
              <div style={{ width: 44, height: 44, borderRadius: "50%", background: s.color, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: 16, flexShrink: 0 }}>{s.step}</div>
              {i < arr.length - 1 && <div style={{ width: 2, flex: 1, background: "#E5E7EB", margin: "6px 0" }} />}
            </div>
            <div style={{ paddingBottom: i < arr.length - 1 ? 20 : 0, paddingTop: 8 }}>
              <div style={{ fontWeight: 700, color: "#111827", fontSize: 14 }}>{s.title}</div>
              <div style={{ fontSize: 13, color: "#6B7280", marginTop: 4, lineHeight: 1.5 }}>{s.detail}</div>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* Tech Stack */}
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
      <div style={{ background: "#fff", borderRadius: 16, padding: 24, border: "1px solid #EAECF0" }}>
        <h3 style={{ margin: "0 0 16px", fontSize: 14, fontWeight: 700, color: "#374151" }}>Recommended Tech Stack</h3>
        {[
          { layer: "Frontend", tech: "React + Tailwind CSS", detail: "Component-based UI, role-based rendering, file upload" },
          { layer: "Backend API", tech: "Node.js + Express.js", detail: "RESTful APIs, JWT auth, file parsing (multer)" },
          { layer: "Database", tech: "PostgreSQL", detail: "Transactional, relational, strong on aggregations" },
          { layer: "File Processing", tech: "xlsx / csv-parser", detail: "Parse uploaded Excel/CSV, validate, bulk insert" },
          { layer: "Auth & RBAC", tech: "JWT + Role Middleware", detail: "Roles: Admin, Regional HR, Finance, Viewer" },
          { layer: "Caching", tech: "Redis", detail: "Cache heavy aggregation queries for dashboard" },
        ].map(t => (
          <div key={t.layer} style={{ display: "flex", gap: 12, padding: "10px 0", borderBottom: "1px solid #F3F4F6" }}>
            <span style={{ minWidth: 90, fontWeight: 600, color: "#6366F1", fontSize: 12 }}>{t.layer}</span>
            <div>
              <div style={{ fontWeight: 600, color: "#111827", fontSize: 13 }}>{t.tech}</div>
              <div style={{ fontSize: 11, color: "#9CA3AF" }}>{t.detail}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ background: "#fff", borderRadius: 16, padding: 24, border: "1px solid #EAECF0" }}>
        <h3 style={{ margin: "0 0 16px", fontSize: 14, fontWeight: 700, color: "#374151" }}>Database Tables</h3>
        {[
          { table: "emp_master", cols: "emp_code, name, designation, store_code, active_days, created_at" },
          { table: "store_targets", cols: "store_code, store_name, region, target_amt, achieved_amt, cycle_month" },
          { table: "incentive_calc", cols: "id, emp_code, incentive_type, amount, calc_date, cycle_month" },
          { table: "approval_log", cols: "id, emp_code, from_status, to_status, approved_by, approved_at, remarks" },
          { table: "users", cols: "id, name, email, role, region, store_code, is_active" },
          { table: "upload_log", cols: "id, file_name, upload_type, records, status, uploaded_by, uploaded_at" },
        ].map(t => (
          <div key={t.table} style={{ marginBottom: 10 }}>
            <div style={{ fontFamily: "'DM Mono', monospace", fontWeight: 700, color: "#6366F1", fontSize: 12 }}>{t.table}</div>
            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: "#9CA3AF", marginTop: 2, lineHeight: 1.6 }}>{t.cols}</div>
          </div>
        ))}
      </div>
    </div>

    {/* Role Access Matrix */}
    <div style={{ background: "#fff", borderRadius: 16, border: "1px solid #EAECF0", overflow: "hidden" }}>
      <div style={{ padding: "16px 24px", borderBottom: "1px solid #F3F4F6" }}>
        <h3 style={{ margin: 0, fontSize: 14, fontWeight: 700, color: "#374151" }}>Role Access Matrix (RBAC)</h3>
      </div>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr style={{ background: "#F9FAFB" }}>
              <th style={{ padding: "10px 16px", textAlign: "left", color: "#6B7280", fontWeight: 600, fontSize: 11, textTransform: "uppercase" }}>Feature</th>
              {["Admin", "Regional HR", "Finance", "Store Manager", "Viewer"].map(r => (
                <th key={r} style={{ padding: "10px 16px", textAlign: "center", color: "#6B7280", fontWeight: 600, fontSize: 11, textTransform: "uppercase" }}>{r}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              ["View Dashboard", true, true, true, true, true],
              ["View Employee List", true, true, true, "Own Store", false],
              ["Upload Files", true, true, false, false, false],
              ["HR Approval", true, true, false, false, false],
              ["Finance Approval", true, false, true, false, false],
              ["Mark Disbursed", true, false, true, false, false],
              ["View Summary", true, true, true, "Own Store", false],
              ["Manage Users", true, false, false, false, false],
              ["View All Regions", true, "Own Region", false, false, false],
            ].map(([feature, ...access]) => (
              <tr key={feature} style={{ borderTop: "1px solid #F3F4F6" }}>
                <td style={{ padding: "10px 16px", fontWeight: 600, color: "#374151" }}>{feature}</td>
                {access.map((a, i) => (
                  <td key={i} style={{ padding: "10px 16px", textAlign: "center" }}>
                    {a === true ? <span style={{ color: "#10B981", fontWeight: 700, fontSize: 16 }}>✓</span>
                      : a === false ? <span style={{ color: "#EF4444", fontSize: 16 }}>✗</span>
                      : <span style={{ fontSize: 11, color: "#F59E0B", fontWeight: 600, background: "#FEF3C7", padding: "2px 8px", borderRadius: 10 }}>{a}</span>}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
const USERS = [
  { id: 1, name: "Admin User", role: "admin", email: "admin@company.com", region: "All" },
  { id: 2, name: "Priya Menon", role: "hr", email: "hr@company.com", region: "West" },
  { id: 3, name: "Suresh Finance", role: "finance", email: "finance@company.com", region: "All" },
  { id: 4, name: "Store Manager", role: "store", email: "store@company.com", region: "West" },
];

export default function App() {
  const [currentUser, setCurrentUser] = useState(USERS[0]);
  const [activePage, setActivePage] = useState("dashboard");
  const [employees, setEmployees] = useState(ALL_EMPLOYEES);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [loginOpen, setLoginOpen] = useState(false);

  const pages = [
    { id: "dashboard", label: "Dashboard", icon: "dashboard" },
    { id: "employees", label: "Employees", icon: "employees" },
    { id: "approval", label: "Approvals", icon: "approve" },
    { id: "summary", label: "Summary", icon: "chart" },
    { id: "upload", label: "Upload Files", icon: "upload" },
    { id: "flow", label: "System Design", icon: "info" },
  ];

  const pendingCount = employees.filter(e => e.approvalStatus === "Pending" && e.incentiveAmount > 0).length;

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "'Inter', 'Segoe UI', sans-serif", background: "#F8F9FA", overflow: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&family=DM+Mono:wght@400;500&family=Inter:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: #F1F2F6; }
        ::-webkit-scrollbar-thumb { background: #D1D5DB; border-radius: 10px; }
        ::-webkit-scrollbar-thumb:hover { background: #9CA3AF; }
      `}</style>

      {/* Sidebar */}
      <aside style={{
        width: sidebarOpen ? 230 : 64, background: "#111827", flexShrink: 0,
        display: "flex", flexDirection: "column", transition: "width 0.25s ease",
        overflow: "hidden",
      }}>
        {/* Logo */}
        <div style={{ padding: "20px 16px", borderBottom: "1px solid #1F2937", display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 32, height: 32, background: "linear-gradient(135deg, #6366F1, #8B5CF6)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <span style={{ color: "#fff", fontWeight: 800, fontSize: 14 }}>I</span>
          </div>
          {sidebarOpen && (
            <div>
              <div style={{ color: "#fff", fontWeight: 700, fontSize: 14, fontFamily: "'Sora', sans-serif" }}>IncentivePro</div>
              <div style={{ color: "#6B7280", fontSize: 10 }}>Enterprise Edition</div>
            </div>
          )}
          <div style={{ marginLeft: "auto", cursor: "pointer" }} onClick={() => setSidebarOpen(o => !o)}>
            <Icon name="menu" size={18} color="#6B7280" />
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "12px 8px", overflowY: "auto" }}>
          {pages.map(p => (
            <div key={p.id} onClick={() => setActivePage(p.id)} style={{
              display: "flex", alignItems: "center", gap: 12, padding: "10px 12px", borderRadius: 8, cursor: "pointer",
              marginBottom: 2, background: activePage === p.id ? "#1F2937" : "transparent",
              transition: "background 0.15s", position: "relative",
            }}
              onMouseEnter={e => { if (activePage !== p.id) e.currentTarget.style.background = "#1A202C"; }}
              onMouseLeave={e => { if (activePage !== p.id) e.currentTarget.style.background = "transparent"; }}>
              <div style={{ flexShrink: 0, opacity: activePage === p.id ? 1 : 0.6 }}>
                <Icon name={p.icon} size={18} color={activePage === p.id ? "#818CF8" : "#9CA3AF"} />
              </div>
              {sidebarOpen && (
                <span style={{ fontSize: 13, fontWeight: activePage === p.id ? 600 : 400, color: activePage === p.id ? "#E5E7EB" : "#9CA3AF", whiteSpace: "nowrap" }}>
                  {p.label}
                </span>
              )}
              {p.id === "approval" && pendingCount > 0 && (
                <span style={{
                  marginLeft: "auto", background: "#EF4444", color: "#fff", fontSize: 10, fontWeight: 700,
                  padding: "2px 6px", borderRadius: 10, minWidth: 18, textAlign: "center", flexShrink: 0,
                }}>{pendingCount}</span>
              )}
            </div>
          ))}
        </nav>

        {/* User */}
        <div style={{ padding: "12px 8px", borderTop: "1px solid #1F2937" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 8, cursor: "pointer", background: loginOpen ? "#1F2937" : "transparent" }} onClick={() => setLoginOpen(o => !o)}>
            <div style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg, #6366F1, #EC4899)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 13, flexShrink: 0 }}>
              {currentUser.name[0]}
            </div>
            {sidebarOpen && (
              <div style={{ overflow: "hidden" }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#E5E7EB", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{currentUser.name}</div>
                <div style={{ fontSize: 11, color: "#6B7280", textTransform: "capitalize" }}>{currentUser.role}</div>
              </div>
            )}
          </div>
          {loginOpen && sidebarOpen && (
            <div style={{ marginTop: 4, padding: 8, background: "#1F2937", borderRadius: 8 }}>
              <p style={{ margin: "0 0 8px", fontSize: 11, color: "#6B7280", fontWeight: 600, textTransform: "uppercase", padding: "0 4px" }}>Switch User</p>
              {USERS.map(u => (
                <div key={u.id} onClick={() => { setCurrentUser(u); setLoginOpen(false); }}
                  style={{ padding: "8px 10px", borderRadius: 6, cursor: "pointer", background: currentUser.id === u.id ? "#374151" : "transparent" }}
                  onMouseEnter={e => { if (currentUser.id !== u.id) e.currentTarget.style.background = "#374151"; }}
                  onMouseLeave={e => { if (currentUser.id !== u.id) e.currentTarget.style.background = "transparent"; }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "#E5E7EB" }}>{u.name}</div>
                  <div style={{ fontSize: 11, color: "#6B7280", textTransform: "capitalize" }}>{u.role} — {u.region}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Top Bar */}
        <header style={{ background: "#fff", borderBottom: "1px solid #E5E7EB", padding: "0 28px", height: 60, display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 12, color: "#9CA3AF" }}>Home</span>
            <Icon name="chevron" size={12} color="#9CA3AF" />
            <span style={{ fontSize: 12, fontWeight: 600, color: "#374151" }}>{pages.find(p => p.id === activePage)?.label}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ fontSize: 13, color: "#6B7280" }}>
              Cycle: <strong style={{ color: "#374151" }}>January 2025</strong>
            </div>
            <div style={{ position: "relative", cursor: "pointer" }}>
              <Icon name="bell" size={18} color="#6B7280" />
              {pendingCount > 0 && <span style={{ position: "absolute", top: -4, right: -4, width: 14, height: 14, background: "#EF4444", borderRadius: "50%", border: "2px solid #fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontSize: 8, color: "#fff", fontWeight: 800 }}>{Math.min(pendingCount, 9)}</span>
              </span>}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 12px", borderRadius: 8, background: "#F3F4F6", fontSize: 13 }}>
              <div style={{ width: 22, height: 22, borderRadius: "50%", background: "linear-gradient(135deg, #6366F1, #EC4899)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 10 }}>{currentUser.name[0]}</div>
              <span style={{ fontWeight: 600, color: "#374151" }}>{currentUser.name}</span>
              <span style={{ padding: "2px 8px", borderRadius: 10, fontSize: 10, fontWeight: 700, background: "#EEF2FF", color: "#4F46E5", textTransform: "uppercase" }}>{currentUser.role}</span>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div style={{ flex: 1, overflowY: "auto", padding: 28 }}>
          {activePage === "dashboard" && <Dashboard employees={employees} currentUser={currentUser} />}
          {activePage === "employees" && <EmployeeTable employees={employees} currentUser={currentUser} />}
          {activePage === "approval" && <ApprovalPage employees={employees} setEmployees={setEmployees} currentUser={currentUser} />}
          {activePage === "summary" && <SummaryPage employees={employees} />}
          {activePage === "upload" && <UploadPage />}
          {activePage === "flow" && <FlowPage />}
        </div>
      </main>
    </div>
  );
}
