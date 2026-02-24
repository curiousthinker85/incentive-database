/**
 * src/pages/UploadPage.jsx
 * File upload interface for Employee Master / Store Target files.
 * Drag-and-drop + click to browse. Shows upload progress and data preview.
 */
import { useState, useRef } from "react";
import { Icon } from "../components/shared.jsx";

export const UploadPage = () => {
    const [dragOver, setDragOver] = useState(false);
    const [uploadedFiles, setUploadedFiles] = useState([]);
    const [uploading, setUploading] = useState(false);
    const [progress, setProgress] = useState(0);
    const [preview, setPreview] = useState(null);
    const fileRef = useRef();

    const sampleData = [
        { EMP_CODE: "EMP0001", EMP_NAME: "New Employee", DESIGNATION: "Sales Executive", STORE_CODE: "MH001", ACTIVE_DAYS: 26 },
        { EMP_CODE: "EMP0002", EMP_NAME: "Another Employee", DESIGNATION: "Team Leader", STORE_CODE: "DL001", ACTIVE_DAYS: 22 },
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
                {/* Drop Zone */}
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
                        <input ref={fileRef} type="file" accept=".csv,.xlsx,.xls" style={{ display: "none" }}
                            onChange={e => { if (e.target.files[0]) simulateUpload(e.target.files[0]); }} />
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

            {/* Upload History */}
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

            {/* Data Preview */}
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
