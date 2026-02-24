/**
 * src/pages/ApprovalPage.jsx
 * HR / Finance approval workflow.
 * Each approve/reject/disburse action persists to SQL Server via the API.
 *
 * updateApproval(empCode, status)        — single employee
 * bulkUpdateApproval(empCodes, status)   — multiple employees
 */
import { useState } from "react";
import { Badge, fmtCur } from "../components/shared.jsx";
import { updateApproval, bulkUpdateApproval } from "../api.js";

const ALLOWED_STATUSES = ["Pending", "HR Approved", "Finance Approved", "Disbursed"];

export const ApprovalPage = ({ employees, setEmployees, currentUser }) => {
    const [selected, setSelected] = useState([]);
    const [tab, setTab] = useState("Pending");
    const [msg, setMsg] = useState("");
    const [saving, setSaving] = useState(false);

    const canApprove = ["hr", "finance", "admin"].includes(currentUser.role);
    const nextStatus = { hr: "HR Approved", finance: "Finance Approved", admin: "Finance Approved" };

    const visible = employees.filter(e => e.incentive_amount > 0 && e.approval_status === tab);
    const toggleSelect = (id) => setSelected(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);
    const toggleAll = () => setSelected(s => s.length === visible.length ? [] : visible.map(e => e.id));

    // Optimistic local update (reflects change immediately without a full re-fetch)
    const applyStatus = (ids, next) => {
        setEmployees(prev => prev.map(e => ids.includes(e.id) ? { ...e, approval_status: next } : e));
        setSelected([]);
    };

    const callApi = async (ids, next, successMsg) => {
        setSaving(true);
        try {
            ids.length === 1
                ? await updateApproval(ids[0], next)
                : await bulkUpdateApproval(ids, next);
            applyStatus(ids, next);
            setMsg(successMsg);
        } catch (err) {
            setMsg(`⚠ Error: ${err.message}`);
        } finally {
            setSaving(false);
            setTimeout(() => setMsg(""), 4000);
        }
    };

    const handleApprove = (ids) => callApi(ids, nextStatus[currentUser.role] || "HR Approved", `✓ ${ids.length} record(s) moved to "${nextStatus[currentUser.role] || "HR Approved"}"`);
    const handleReject = (ids) => callApi(ids, "Pending", `↩ ${ids.length} record(s) returned to Pending`);
    const handleDisburse = (ids) => callApi(ids, "Disbursed", `💸 ${ids.length} record(s) marked as Disbursed`);

    const TABS = ["Pending", "HR Approved", "Finance Approved", "Disbursed"];
    const tabCounts = TABS.map(t => employees.filter(e => e.incentive_amount > 0 && e.approval_status === t).length);

    return (
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div>
                <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: "#111827", fontFamily: "'Sora', sans-serif" }}>Approval Workflow</h1>
                <p style={{ margin: 0, fontSize: 13, color: "#6B7280", marginTop: 4 }}>
                    Logged in as: <strong>{currentUser.name}</strong> ({currentUser.role.toUpperCase()}) — Can approve: {canApprove ? "Yes" : "No"}
                </p>
            </div>

            {/* Toast messages */}
            {msg && (
                <div style={{ padding: "12px 18px", background: msg.startsWith("⚠") ? "#FEF2F2" : "#D1FAE5", border: `1px solid ${msg.startsWith("⚠") ? "#FECACA" : "#A7F3D0"}`, borderRadius: 10, color: msg.startsWith("⚠") ? "#991B1B" : "#065F46", fontSize: 13, fontWeight: 500 }}>
                    {msg}
                </div>
            )}

            {/* Saving indicator */}
            {saving && (
                <div style={{ padding: "10px 18px", background: "#EEF2FF", border: "1px solid #C7D2FE", borderRadius: 10, color: "#4F46E5", fontSize: 13 }}>
                    ⏳ Saving to database...
                </div>
            )}

            {/* Tab bar */}
            <div style={{ display: "flex", gap: 4, background: "#F3F4F6", borderRadius: 12, padding: 4 }}>
                {TABS.map((t, i) => (
                    <button key={t} onClick={() => { setTab(t); setSelected([]); }}
                        style={{
                            flex: 1, padding: "8px 16px", borderRadius: 9, border: "none", cursor: "pointer", fontSize: 13,
                            fontWeight: tab === t ? 700 : 500, background: tab === t ? "#fff" : "transparent",
                            color: tab === t ? "#111827" : "#6B7280", boxShadow: tab === t ? "0 1px 4px rgba(0,0,0,0.1)" : "none",
                            display: "flex", alignItems: "center", justifyContent: "center", gap: 6
                        }}>
                        {t}
                        <span style={{ padding: "1px 7px", borderRadius: 20, fontSize: 11, background: tab === t ? "#6366F1" : "#E5E7EB", color: tab === t ? "#fff" : "#6B7280", fontWeight: 700 }}>
                            {tabCounts[i]}
                        </span>
                    </button>
                ))}
            </div>

            {/* Bulk action bar */}
            {canApprove && visible.length > 0 && (
                <div style={{ display: "flex", gap: 10, alignItems: "center", padding: "12px 16px", background: selected.length > 0 ? "#EEF2FF" : "#F9FAFB", borderRadius: 10, border: `1px solid ${selected.length > 0 ? "#C7D2FE" : "#E5E7EB"}`, transition: "all 0.2s" }}>
                    <span style={{ fontSize: 13, color: "#6B7280" }}>
                        {selected.length > 0 ? `${selected.length} selected` : "Select records to bulk approve"}
                    </span>
                    {selected.length > 0 && (
                        <>
                            {(tab === "Pending" || tab === "HR Approved") && (
                                <button onClick={() => handleApprove(selected)} disabled={saving}
                                    style={{ padding: "7px 16px", borderRadius: 8, border: "none", background: "#6366F1", color: "#fff", fontWeight: 600, fontSize: 13, cursor: "pointer", opacity: saving ? 0.6 : 1 }}>
                                    ✓ Approve Selected
                                </button>
                            )}
                            <button onClick={() => handleReject(selected)} disabled={saving}
                                style={{ padding: "7px 16px", borderRadius: 8, border: "1px solid #E5E7EB", background: "#fff", color: "#EF4444", fontWeight: 600, fontSize: 13, cursor: "pointer", opacity: saving ? 0.6 : 1 }}>
                                ↩ Return to Pending
                            </button>
                            {tab === "Finance Approved" && (
                                <button onClick={() => handleDisburse(selected)} disabled={saving}
                                    style={{ padding: "7px 16px", borderRadius: 8, border: "none", background: "#10B981", color: "#fff", fontWeight: 600, fontSize: 13, cursor: "pointer", opacity: saving ? 0.6 : 1 }}>
                                    💸 Mark Disbursed
                                </button>
                            )}
                        </>
                    )}
                </div>
            )}

            {/* Table */}
            <div style={{ background: "#fff", borderRadius: 14, border: "1px solid #EAECF0", overflow: "hidden" }}>
                <div style={{ overflowX: "auto" }}>
                    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                        <thead>
                            <tr style={{ background: "#F9FAFB", borderBottom: "2px solid #F3F4F6" }}>
                                {canApprove && (
                                    <th style={{ padding: "10px 14px", width: 40 }}>
                                        <input type="checkbox" checked={selected.length === visible.length && visible.length > 0} onChange={toggleAll} style={{ cursor: "pointer" }} />
                                    </th>
                                )}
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
                                    {canApprove && (
                                        <td style={{ padding: "10px 14px" }}>
                                            <input type="checkbox" checked={selected.includes(e.id)} onChange={() => toggleSelect(e.id)} style={{ cursor: "pointer" }} />
                                        </td>
                                    )}
                                    <td style={{ padding: "10px 14px", fontFamily: "'DM Mono', monospace", fontWeight: 600, color: "#6366F1" }}>{e.id}</td>
                                    <td style={{ padding: "10px 14px", fontWeight: 600, color: "#111827" }}>{e.name}</td>
                                    <td style={{ padding: "10px 14px", color: "#374151" }}>{e.designation}</td>
                                    <td style={{ padding: "10px 14px" }}>
                                        <div style={{ fontWeight: 500, color: "#374151" }}>{e.store_name}</div>
                                        <div style={{ fontSize: 11, color: "#9CA3AF" }}>{e.store_code}</div>
                                    </td>
                                    <td style={{ padding: "10px 14px", textAlign: "center", fontFamily: "'DM Mono', monospace", fontWeight: 700, color: e.active_days >= 24 ? "#10B981" : "#EF4444" }}>{e.active_days}</td>
                                    <td style={{ padding: "10px 14px" }}><Badge label={e.incentive_type} type="incentive" /></td>
                                    <td style={{ padding: "10px 14px", fontFamily: "'DM Mono', monospace", fontWeight: 700, color: "#111827" }}>{fmtCur(e.incentive_amount)}</td>
                                    <td style={{ padding: "10px 14px" }}><Badge label={e.approval_status} type="status" /></td>
                                    <td style={{ padding: "10px 14px" }}>
                                        {canApprove && (tab === "Pending" || tab === "HR Approved") && (
                                            <button onClick={() => handleApprove([e.id])} disabled={saving}
                                                style={{ padding: "5px 12px", borderRadius: 7, border: "none", background: "#6366F1", color: "#fff", fontWeight: 600, fontSize: 12, cursor: "pointer", opacity: saving ? 0.6 : 1 }}>
                                                Approve
                                            </button>
                                        )}
                                        {tab === "Finance Approved" && canApprove && (
                                            <button onClick={() => handleDisburse([e.id])} disabled={saving}
                                                style={{ padding: "5px 12px", borderRadius: 7, border: "none", background: "#10B981", color: "#fff", fontWeight: 600, fontSize: 12, cursor: "pointer", opacity: saving ? 0.6 : 1 }}>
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
                        Total: {fmtCur(visible.reduce((s, e) => s + e.incentive_amount, 0))}
                    </span>
                </div>
            </div>
        </div>
    );
};
