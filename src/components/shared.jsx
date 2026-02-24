/**
 * src/components/shared.jsx
 * Shared UI components used across multiple pages:
 *   Icon, Badge, StatCard, ProgressBar
 *
 * Edit STATUS_COLORS / INCENTIVE_COLORS here to change badge colours.
 */

// ─── Formatters ───────────────────────────────────────────────────────────────
export const fmt = (n) => new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(n);
export const fmtCur = (n) => `₹${fmt(n)}`;
export const pct = (v) => `${(v * 100).toFixed(1)}%`;

// ─── Colour Maps ──────────────────────────────────────────────────────────────
export const STATUS_COLORS = {
    "Pending": { bg: "#FFF3CD", text: "#856404", border: "#FFEAA7" },
    "HR Approved": { bg: "#D1ECF1", text: "#0C5460", border: "#BEE5EB" },
    "Finance Approved": { bg: "#D4EDDA", text: "#155724", border: "#C3E6CB" },
    "Disbursed": { bg: "#D6EAF8", text: "#1A5276", border: "#AED6F1" },
    "Not Eligible": { bg: "#F8D7DA", text: "#721C24", border: "#F5C6CB" },
};

export const INCENTIVE_COLORS = {
    "Super Achiever": { bg: "#FFF9E6", text: "#B7791F", dot: "#F6AD55" },
    "Achiever": { bg: "#E6FFED", text: "#276749", dot: "#68D391" },
    "Non-Achiever": { bg: "#FFF5F5", text: "#9B2C2C", dot: "#FC8181" },
};

// ─── Icon ─────────────────────────────────────────────────────────────────────
export const Icon = ({ name, size = 18, color = "currentColor" }) => {
    const icons = {
        dashboard: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /></svg>,
        employees: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>,
        store: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>,
        approve: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>,
        upload: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 16 12 12 8 16" /><line x1="12" y1="12" x2="12" y2="21" /><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" /></svg>,
        search: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>,
        filter: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" /></svg>,
        download: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>,
        chevron: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>,
        info: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" /></svg>,
        bell: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" /></svg>,
        logout: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></svg>,
        chart: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></svg>,
        settings: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3" /><path d="M19.07 4.93l-1.41 1.41M4.93 4.93l1.41 1.41M4.93 19.07l1.41-1.41M19.07 19.07l-1.41-1.41M12 2v2M12 20v2M2 12h2M20 12h2" /></svg>,
        close: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>,
        menu: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" /></svg>,
    };
    return icons[name] || null;
};

// ─── Badge ────────────────────────────────────────────────────────────────────
export const Badge = ({ label, type = "status" }) => {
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

// ─── StatCard ─────────────────────────────────────────────────────────────────
export const StatCard = ({ label, value, sub, accent, icon, trend }) => (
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

// ─── ProgressBar ──────────────────────────────────────────────────────────────
export const ProgressBar = ({ value, max, color = "#6366F1" }) => {
    const pctVal = Math.min((value / max) * 100, 100);
    return (
        <div style={{ height: 6, background: "#F3F4F6", borderRadius: 10, overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${pctVal}%`, background: pctVal >= 100 ? "#10B981" : pctVal >= 80 ? color : "#F59E0B", borderRadius: 10, transition: "width 0.8s ease" }} />
        </div>
    );
};
