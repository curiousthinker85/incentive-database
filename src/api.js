/**
 * IncentivePro API Client
 * All backend calls go through this module.
 * Base URL points to the Flask backend running on port 5000.
 */

const BASE_URL = "http://localhost:5000";

async function apiFetch(path, options = {}) {
    const res = await fetch(`${BASE_URL}${path}`, {
        headers: { "Content-Type": "application/json" },
        ...options,
    });
    const data = await res.json();
    if (!res.ok) {
        throw new Error(data.error || `HTTP ${res.status}`);
    }
    return data;
}

/** Fetch all stores from store_achievements */
export const fetchStores = () => apiFetch("/api/stores");

/** Fetch all employees (joined + incentive computed) */
export const fetchEmployees = () => apiFetch("/api/employees");

/** Fetch dashboard KPI summary */
export const fetchDashboard = () => apiFetch("/api/dashboard");

/** Update approval status for a single employee */
export const updateApproval = (empCode, status) =>
    apiFetch(`/api/approval/${encodeURIComponent(empCode)}`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
    });

/** Bulk update approval status */
export const bulkUpdateApproval = (empCodes, status) =>
    apiFetch("/api/approval/bulk", {
        method: "PATCH",
        body: JSON.stringify({ emp_codes: empCodes, status }),
    });
