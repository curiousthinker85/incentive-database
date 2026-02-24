/**
 * src/App.jsx — Application Shell
 *
 * Responsibilities:
 *  ✓ Fetch employees + stores from the Flask backend on mount
 *  ✓ Render sidebar, header, breadcrumb
 *  ✓ Route to the correct page component
 *
 * To add a new page: import it below, add a nav entry in `pages`, and add a
 * conditional render in the Page Content section.
 */
import { useState, useEffect } from "react";
import { fetchEmployees, fetchStores } from "./api.js";

// ─── Shared components ─────────────────────────────────────────────────────────
import { Icon } from "./components/shared.jsx";

// ─── Pages ───────────────────────────────────────────────────────────────────
import { Dashboard } from "./pages/Dashboard.jsx";
import { EmployeeTable } from "./pages/EmployeeTable.jsx";
import { ApprovalPage } from "./pages/ApprovalPage.jsx";
import { SummaryPage } from "./pages/SummaryPage.jsx";
import { UploadPage } from "./pages/UploadPage.jsx";
import { FlowPage } from "./pages/FlowPage.jsx";

// ─── Demo users (replace with real auth) ───────────────────────────────────────
const USERS = [
  { id: 1, name: "Admin User", role: "admin", email: "admin@company.com", region: "All" },
  { id: 2, name: "Priya Menon", role: "hr", email: "hr@company.com", region: "West" },
  { id: 3, name: "Suresh Finance", role: "finance", email: "finance@company.com", region: "All" },
  { id: 4, name: "Store Manager", role: "store", email: "store@company.com", region: "West" },
];

// ─── Loading spinner ────────────────────────────────────────────────────────────
const Spinner = () => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", gap: 16 }}>
    <div style={{
      width: 44, height: 44, borderRadius: "50%",
      border: "4px solid #E5E7EB", borderTopColor: "#6366F1",
      animation: "spin 0.8s linear infinite",
    }} />
    <span style={{ fontSize: 14, color: "#6B7280", fontWeight: 500 }}>Loading data from database...</span>
    <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
  </div>
);

// ─── Nav pages config ──────────────────────────────────────────────────────────
const NAV_PAGES = [
  { id: "dashboard", label: "Dashboard", icon: "dashboard" },
  { id: "employees", label: "Employees", icon: "employees" },
  { id: "approval", label: "Approvals", icon: "approve" },
  { id: "summary", label: "Summary", icon: "chart" },
  { id: "upload", label: "Upload Files", icon: "upload" },
  { id: "flow", label: "System Design", icon: "info" },
];

// ─── Main App ──────────────────────────────────────────────────────────────────
export default function App() {
  const [currentUser, setCurrentUser] = useState(USERS[0]);
  const [activePage, setActivePage] = useState("dashboard");
  const [employees, setEmployees] = useState([]);
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [loginOpen, setLoginOpen] = useState(false);

  // ── Fetch data ──────────────────────────────────────────────────────────────
  const loadData = () => {
    setLoading(true);
    setError("");
    Promise.all([fetchEmployees(), fetchStores()])
      .then(([emps, strs]) => { setEmployees(emps); setStores(strs); })
      .catch(err => setError(`Could not connect to backend: ${err.message}`))
      .finally(() => setLoading(false));
  };

  useEffect(() => { loadData(); }, []);

  const pendingCount = employees.filter(e => e.approval_status === "Pending" && e.incentive_amount > 0).length;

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

      {/* ── Sidebar ── */}
      <aside style={{
        width: sidebarOpen ? 230 : 64, background: "#111827", flexShrink: 0,
        display: "flex", flexDirection: "column", transition: "width 0.25s ease", overflow: "hidden",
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

        {/* Nav links */}
        <nav style={{ flex: 1, padding: "12px 8px", overflowY: "auto" }}>
          {NAV_PAGES.map(p => (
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

        {/* User / role switcher */}
        <div style={{ padding: "12px 8px", borderTop: "1px solid #1F2937" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 8, cursor: "pointer", background: loginOpen ? "#1F2937" : "transparent" }}
            onClick={() => setLoginOpen(o => !o)}>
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

      {/* ── Main content area ── */}
      <main style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Top bar */}
        <header style={{ background: "#fff", borderBottom: "1px solid #E5E7EB", padding: "0 28px", height: 60, display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 12, color: "#9CA3AF" }}>Home</span>
            <Icon name="chevron" size={12} color="#9CA3AF" />
            <span style={{ fontSize: 12, fontWeight: 600, color: "#374151" }}>{NAV_PAGES.find(p => p.id === activePage)?.label}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ fontSize: 13, color: "#6B7280" }}>
              Cycle: <strong style={{ color: "#374151" }}>January 2025</strong>
            </div>
            <div style={{ position: "relative", cursor: "pointer" }}>
              <Icon name="bell" size={18} color="#6B7280" />
              {pendingCount > 0 && (
                <span style={{ position: "absolute", top: -4, right: -4, width: 14, height: 14, background: "#EF4444", borderRadius: "50%", border: "2px solid #fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontSize: 8, color: "#fff", fontWeight: 800 }}>{Math.min(pendingCount, 9)}</span>
                </span>
              )}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 12px", borderRadius: 8, background: "#F3F4F6", fontSize: 13 }}>
              <div style={{ width: 22, height: 22, borderRadius: "50%", background: "linear-gradient(135deg, #6366F1, #EC4899)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 10 }}>{currentUser.name[0]}</div>
              <span style={{ fontWeight: 600, color: "#374151" }}>{currentUser.name}</span>
              <span style={{ padding: "2px 8px", borderRadius: 10, fontSize: 10, fontWeight: 700, background: "#EEF2FF", color: "#4F46E5", textTransform: "uppercase" }}>{currentUser.role}</span>
            </div>
          </div>
        </header>

        {/* Page content */}
        <div style={{ flex: 1, overflowY: "auto", position: "relative" }}>
          {loading && <Spinner />}

          {!loading && error && (
            <div style={{ margin: 28, padding: "20px 24px", borderRadius: 14, background: "#FEF2F2", border: "1px solid #FECACA", color: "#991B1B", display: "flex", flexDirection: "column", gap: 8 }}>
              <div style={{ fontWeight: 700, fontSize: 15 }}>⚠ Backend Connection Error</div>
              <div style={{ fontSize: 13 }}>{error}</div>
              <div style={{ fontSize: 12, color: "#B91C1C", marginTop: 4 }}>
                Make sure the Flask backend is running: <code style={{ background: "#FEE2E2", padding: "2px 6px", borderRadius: 4 }}>cd backend &amp;&amp; python app.py</code>
              </div>
              <button onClick={loadData}
                style={{ marginTop: 8, alignSelf: "flex-start", padding: "7px 18px", borderRadius: 8, border: "none", background: "#EF4444", color: "#fff", fontWeight: 600, fontSize: 13, cursor: "pointer" }}>
                Retry
              </button>
            </div>
          )}

          {!loading && !error && (
            <div style={{ padding: 28 }}>
              {activePage === "dashboard" && <Dashboard employees={employees} stores={stores} />}
              {activePage === "employees" && <EmployeeTable employees={employees} currentUser={currentUser} />}
              {activePage === "approval" && <ApprovalPage employees={employees} setEmployees={setEmployees} currentUser={currentUser} />}
              {activePage === "summary" && <SummaryPage employees={employees} stores={stores} />}
              {activePage === "upload" && <UploadPage />}
              {activePage === "flow" && <FlowPage />}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
