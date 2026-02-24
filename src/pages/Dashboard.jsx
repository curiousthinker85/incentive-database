/**
 * src/pages/Dashboard.jsx
 * Overview KPI cards, designation breakdown, approval pipeline, and store table.
 * Edit this file to change what appears on the main dashboard.
 */
import { Icon, Badge, StatCard, ProgressBar, fmtCur, pct } from "../components/shared.jsx";

export const Dashboard = ({ employees, stores }) => {
    const eligible = employees.filter(e => e.incentive_amount > 0);
    const totalIncentive = eligible.reduce((s, e) => s + e.incentive_amount, 0);
    const disbursed = eligible.filter(e => e.approval_status === "Disbursed").reduce((s, e) => s + e.incentive_amount, 0);
    const achievingStores = stores.filter(s => (s.achieved_amt || 0) >= (s.target_amt || 1)).length;

    const allDesig = [...new Set(employees.map(e => e.designation))];
    const byDesig = allDesig.map(d => ({
        name: d,
        count: employees.filter(e => e.designation === d && e.incentive_amount > 0).length,
        amount: employees.filter(e => e.designation === d).reduce((s, e) => s + e.incentive_amount, 0),
    }));
    const maxAmt = Math.max(...byDesig.map(b => b.amount), 1);

    const byStore = stores.map(s => ({
        code: s.store_code,
        name: s.store_name,
        region: s.region,
        target: s.target_amt,
        achieved: s.achieved_amt,
        totalIncentive: employees.filter(e => e.store_code === s.store_code).reduce((sum, e) => sum + e.incentive_amount, 0),
        achievementPct: s.achievement_pct || 0,
        empCount: employees.filter(e => e.store_code === s.store_code && e.incentive_amount > 0).length,
    })).sort((a, b) => b.totalIncentive - a.totalIncentive);

    const approvalPipeline = [
        { label: "Pending", count: eligible.filter(e => e.approval_status === "Pending").length, color: "#F59E0B" },
        { label: "HR Approved", count: eligible.filter(e => e.approval_status === "HR Approved").length, color: "#06B6D4" },
        { label: "Finance Approved", count: eligible.filter(e => e.approval_status === "Finance Approved").length, color: "#10B981" },
        { label: "Disbursed", count: eligible.filter(e => e.approval_status === "Disbursed").length, color: "#6366F1" },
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
                <StatCard label="Achieving Stores" value={`${achievingStores}/${stores.length}`} sub="Met or exceeded target" accent="#F59E0B" icon="store" trend={-5.0} />
                <StatCard label="Active Employees" value={employees.filter(e => e.is_active).length} sub="≥24 active days" accent="#06B6D4" icon="employees" trend={2.4} />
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

            {/* Store Performance Table */}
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
                                    <td style={{ padding: "10px 12px", color: "#374151", fontFamily: "'DM Mono', monospace" }}>{fmtCur(s.target || 0)}</td>
                                    <td style={{ padding: "10px 12px", color: "#374151", fontFamily: "'DM Mono', monospace" }}>{fmtCur(s.achieved || 0)}</td>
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
