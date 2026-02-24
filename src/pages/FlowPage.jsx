/**
 * src/pages/FlowPage.jsx
 * System architecture and process flow documentation page.
 * Edit the steps/tech stack arrays below to update the documentation.
 */

export const FlowPage = () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div>
            <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: "#111827", fontFamily: "'Sora', sans-serif" }}>System Architecture & Flow</h1>
            <p style={{ margin: 0, fontSize: 13, color: "#6B7280", marginTop: 4 }}>Implementation guide for the enterprise incentive system</p>
        </div>

        {/* Process Flow */}
        <div style={{ background: "#fff", borderRadius: 16, padding: 28, border: "1px solid #EAECF0" }}>
            <h3 style={{ margin: "0 0 20px", fontSize: 15, fontWeight: 700, color: "#374151" }}>End-to-End Process Flow</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
                {[
                    { step: 1, title: "Regional HR Uploads Files", color: "#6366F1", detail: "HR uploads Employee Master (CSV/XLSX) via the File Upload portal. File is validated for required columns, data types, and duplicates before loading." },
                    { step: 2, title: "System Validates & Loads Data", color: "#8B5CF6", detail: "Backend validates Active Days (must be ≥ 24 for eligibility), maps employees to stores via STORE_CODE, and stores in employee_master and store_achievements tables." },
                    { step: 3, title: "Incentive Calculation Engine", color: "#06B6D4", detail: "System calculates achievement % (Achieved / Target). If ≥ 100%, eligible employees receive incentive based on designation slab rates. Super Achiever bonus applied for ≥ 120%." },
                    { step: 4, title: "HR Level-1 Approval", color: "#F59E0B", detail: "Regional HR reviews employee list, verifies active days, incentive type, and amount. Can approve individual or bulk. Records move to 'HR Approved' status." },
                    { step: 5, title: "Finance Level-2 Approval", color: "#EF4444", detail: "Finance team reviews approved list, validates budget allocation, and gives final approval. Records move to 'Finance Approved'." },
                    { step: 6, title: "Payroll Disbursement", color: "#10B981", detail: "Finance marks records as 'Disbursed' after payment is processed. Final export generated for payroll integration. Audit log maintained." },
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

        {/* Tech Stack & DB Tables */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            <div style={{ background: "#fff", borderRadius: 16, padding: 24, border: "1px solid #EAECF0" }}>
                <h3 style={{ margin: "0 0 16px", fontSize: 14, fontWeight: 700, color: "#374151" }}>Tech Stack (This App)</h3>
                {[
                    { layer: "Frontend", tech: "React + Vite", detail: "Component-based UI, role-based rendering, file upload" },
                    { layer: "Backend", tech: "Python Flask + pyodbc", detail: "RESTful APIs, Blueprint modules, SQL Server connection" },
                    { layer: "Database", tech: "SQL Server (SSMS)", detail: "employee_master and store_achievements tables" },
                    { layer: "Auth", tech: "Role switching (demo)", detail: "Roles: Admin, HR, Finance, Store Manager" },
                    { layer: "API Layer", tech: "src/api.js", detail: "Centralized fetch calls with error handling" },
                    { layer: "Incentive", tech: "backend/incentive.py", detail: "Editable slabs and base salary map" },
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
                    { table: "employee_master", cols: "emp_code, emp_name, designation, store_code, active_days, approval_status" },
                    { table: "store_achievements", cols: "store_code, store_name, region, target_amt, achieved_amt" },
                ].map(t => (
                    <div key={t.table} style={{ marginBottom: 14, padding: 14, background: "#F9FAFB", borderRadius: 10, border: "1px solid #E5E7EB" }}>
                        <div style={{ fontFamily: "'DM Mono', monospace", fontWeight: 700, color: "#6366F1", fontSize: 12, marginBottom: 6 }}>{t.table}</div>
                        <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: "#6B7280" }}>{t.cols}</div>
                    </div>
                ))}
                <div style={{ marginTop: 8, padding: "10px 14px", background: "#EEF2FF", borderRadius: 10, fontSize: 12, color: "#4F46E5" }}>
                    ℹ <strong>approval_status</strong> column is auto-added to employee_master on first approval action if it doesn't exist.
                </div>
            </div>
        </div>
    </div>
);
