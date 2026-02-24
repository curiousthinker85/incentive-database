/**
 * src/pages/EmployeeTable.jsx
 * Paginated, searchable, filterable employee table.
 * All filters are built dynamically from the live API data — no hardcoded lists.
 */
import { useState } from "react";
import { Icon, Badge, fmtCur } from "../components/shared.jsx";

export const EmployeeTable = ({ employees }) => {
    const [search, setSearch] = useState("");
    const [filters, setFilters] = useState({ region: "", designation: "", status: "", incentiveType: "", store: "" });
    const [page, setPage] = useState(1);
    const [sortBy, setSortBy] = useState("id");
    const [sortDir, setSortDir] = useState("asc");
    const PAGE_SIZE = 15;

    // Build filter options dynamically from live API data
    const regions = [...new Set(employees.map(e => e.region).filter(Boolean))];
    const designations = [...new Set(employees.map(e => e.designation).filter(Boolean))];
    const storeCodes = [...new Set(employees.map(e => e.store_code).filter(Boolean))];

    const filtered = employees.filter(e => {
        if (search && !`${e.id} ${e.name} ${e.store_code} ${e.store_name}`.toLowerCase().includes(search.toLowerCase())) return false;
        if (filters.region && e.region !== filters.region) return false;
        if (filters.designation && e.designation !== filters.designation) return false;
        if (filters.status && e.approval_status !== filters.status) return false;
        if (filters.incentiveType && e.incentive_type !== filters.incentiveType) return false;
        if (filters.store && e.store_code !== filters.store) return false;
        return true;
    }).sort((a, b) => {
        const v = sortDir === "asc" ? 1 : -1;
        if (sortBy === "amount") return (a.incentive_amount - b.incentive_amount) * v;
        if (sortBy === "days") return (a.active_days - b.active_days) * v;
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
                    <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
                        placeholder="Search by name, emp code, store..."
                        style={{ border: "none", background: "transparent", outline: "none", fontSize: 13, color: "#374151", width: "100%" }} />
                </div>
                {[
                    { key: "region", opts: ["", ...regions], label: "Region" },
                    { key: "designation", opts: ["", ...designations], label: "Designation" },
                    { key: "status", opts: ["", "Pending", "HR Approved", "Finance Approved", "Disbursed", "Not Eligible"], label: "Status" },
                    { key: "incentiveType", opts: ["", "Super Achiever", "Achiever", "Non-Achiever"], label: "Type" },
                    { key: "store", opts: ["", ...storeCodes], label: "Store" },
                ].map(f => (
                    <select key={f.key} value={filters[f.key]}
                        onChange={e => { setFilters(p => ({ ...p, [f.key]: e.target.value })); setPage(1); }}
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
                                    { label: "Store", key: "store_code" },
                                    { label: "Active Days", key: "days" },
                                    { label: "Status", key: "is_active" },
                                    { label: "Incentive", key: "incentive_type" },
                                    { label: "Amount", key: "amount" },
                                    { label: "Approval", key: "approval_status" },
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
                                <tr key={e.id}
                                    style={{ borderBottom: "1px solid #F3F4F6", background: i % 2 === 0 ? "#fff" : "#FAFAFA", transition: "background 0.15s" }}
                                    onMouseEnter={ev => ev.currentTarget.style.background = "#F5F3FF"}
                                    onMouseLeave={ev => ev.currentTarget.style.background = i % 2 === 0 ? "#fff" : "#FAFAFA"}>
                                    <td style={{ padding: "10px 14px", fontFamily: "'DM Mono', monospace", fontWeight: 600, color: "#6366F1" }}>{e.id}</td>
                                    <td style={{ padding: "10px 14px" }}>
                                        <div style={{ fontWeight: 600, color: "#111827" }}>{e.name}</div>
                                        <div style={{ fontSize: 11, color: "#9CA3AF" }}>{e.region}</div>
                                    </td>
                                    <td style={{ padding: "10px 14px", color: "#374151" }}>{e.designation}</td>
                                    <td style={{ padding: "10px 14px" }}>
                                        <div style={{ fontWeight: 500, color: "#374151" }}>{e.store_name}</div>
                                        <div style={{ fontSize: 11, color: "#9CA3AF" }}>{e.store_code}</div>
                                    </td>
                                    <td style={{ padding: "10px 14px", textAlign: "center" }}>
                                        <span style={{ fontFamily: "'DM Mono', monospace", fontWeight: 600, color: e.active_days >= 24 ? "#10B981" : "#EF4444" }}>
                                            {e.active_days}
                                        </span>
                                    </td>
                                    <td style={{ padding: "10px 14px" }}>
                                        <span style={{
                                            padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600,
                                            background: e.is_active ? "#D1FAE5" : "#FEE2E2",
                                            color: e.is_active ? "#065F46" : "#991B1B",
                                        }}>{e.is_active ? "Active" : "Inactive"}</span>
                                    </td>
                                    <td style={{ padding: "10px 14px" }}><Badge label={e.incentive_type} type="incentive" /></td>
                                    <td style={{ padding: "10px 14px", fontFamily: "'DM Mono', monospace", fontWeight: 700, color: e.incentive_amount > 0 ? "#111827" : "#9CA3AF" }}>
                                        {e.incentive_amount > 0 ? fmtCur(e.incentive_amount) : "—"}
                                    </td>
                                    <td style={{ padding: "10px 14px" }}><Badge label={e.approval_status} type="status" /></td>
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
