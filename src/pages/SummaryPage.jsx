/**
 * src/pages/SummaryPage.jsx
 * Aggregated breakdown by Designation, Store, or Region.
 * All groupings are derived from live API data — no hardcoded lists.
 */
import { useState } from "react";
import { StatCard, ProgressBar, fmtCur, pct } from "../components/shared.jsx";

export const SummaryPage = ({ employees, stores }) => {
    const [groupBy, setGroupBy] = useState("designation");

    // Derive unique groups from live data
    const allDesig = [...new Set(employees.map(e => e.designation).filter(Boolean))];
    const allRegions = [...new Set(employees.map(e => e.region).filter(Boolean))];

    const grouped = groupBy === "designation"
        ? allDesig.map(d => {
            const emps = employees.filter(e => e.designation === d);
            return {
                key: d, label: d,
                total: emps.length,
                eligible: emps.filter(e => e.incentive_amount > 0).length,
                amount: emps.reduce((s, e) => s + e.incentive_amount, 0),
                disbursed: emps.filter(e => e.approval_status === "Disbursed").reduce((s, e) => s + e.incentive_amount, 0),
                super: emps.filter(e => e.incentive_type === "Super Achiever").length,
            };
        })
        : groupBy === "store"
            ? stores.map(s => {
                const emps = employees.filter(e => e.store_code === s.store_code);
                return {
                    key: s.store_code,
                    label: `${s.store_name} (${s.store_code})`,
                    total: emps.length,
                    eligible: emps.filter(e => e.incentive_amount > 0).length,
                    amount: emps.reduce((s2, e) => s2 + e.incentive_amount, 0),
                    disbursed: emps.filter(e => e.approval_status === "Disbursed").reduce((s2, e) => s2 + e.incentive_amount, 0),
                    super: emps.filter(e => e.incentive_type === "Super Achiever").length,
                    achievement: s.achievement_pct || 0,
                };
            }).sort((a, b) => b.amount - a.amount)
            : allRegions.map(r => {
                const emps = employees.filter(e => e.region === r);
                return {
                    key: r,
                    label: `${r} Region`,
                    total: emps.length,
                    eligible: emps.filter(e => e.incentive_amount > 0).length,
                    amount: emps.reduce((s, e) => s + e.incentive_amount, 0),
                    disbursed: emps.filter(e => e.approval_status === "Disbursed").reduce((s, e) => s + e.incentive_amount, 0),
                    super: emps.filter(e => e.incentive_type === "Super Achiever").length,
                };
            }).filter(r => r.total > 0).sort((a, b) => b.amount - a.amount);

    const maxAmt = Math.max(...grouped.map(g => g.amount), 1);
    const grand = {
        amount: grouped.reduce((s, g) => s + g.amount, 0),
        disbursed: grouped.reduce((s, g) => s + g.disbursed, 0),
        eligible: grouped.reduce((s, g) => s + g.eligible, 0),
    };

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
                            style={{
                                padding: "7px 16px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 13,
                                fontWeight: groupBy === v ? 700 : 500, background: groupBy === v ? "#fff" : "transparent",
                                color: groupBy === v ? "#111827" : "#6B7280", boxShadow: groupBy === v ? "0 1px 3px rgba(0,0,0,0.1)" : "none"
                            }}>
                            {l}
                        </button>
                    ))}
                </div>
            </div>

            {/* Grand Total cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
                <StatCard label="Total Incentive" value={fmtCur(grand.amount)} sub="All eligible employees" accent="#6366F1" icon="chart" />
                <StatCard label="Disbursed" value={fmtCur(grand.disbursed)} sub={`${pct(grand.disbursed / grand.amount || 0)} disbursed`} accent="#10B981" icon="approve" />
                <StatCard label="Eligible Count" value={grand.eligible} sub="Employees with incentive > 0" accent="#F59E0B" icon="employees" />
            </div>

            {/* Breakdown table */}
            <div style={{ background: "#fff", borderRadius: 16, border: "1px solid #EAECF0", overflow: "hidden" }}>
                <div style={{ padding: "16px 24px", borderBottom: "1px solid #F3F4F6" }}>
                    <h3 style={{ margin: 0, fontSize: 14, fontWeight: 700, color: "#374151" }}>
                        {groupBy === "designation" ? "Designation" : groupBy === "store" ? "Store" : "Region"} Breakdown
                    </h3>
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
