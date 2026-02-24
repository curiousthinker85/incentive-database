"""
routes/dashboard.py — Dashboard KPI Summary API
GET /api/dashboard  →  returns aggregated totals for the dashboard cards

Column names and table name are configured in backend/schema.py.
"""

from flask import Blueprint, jsonify
from db       import get_connection, rows_to_dict
from incentive import compute_incentive
from schema   import (
    EMPLOYEE_TABLE, EMPLOYEE_COLUMNS,
    STORE_TABLE,    STORE_COLUMNS,
    build_select,
)

dashboard_bp = Blueprint("dashboard", __name__)


@dashboard_bp.route("/api/dashboard")
def get_dashboard():
    try:
        conn   = get_connection()
        cursor = conn.cursor()

        cursor.execute(build_select(STORE_TABLE, STORE_COLUMNS))
        stores_raw = rows_to_dict(cursor)
        store_map  = {s["store_code"]: s for s in stores_raw}

        cursor.execute(build_select(EMPLOYEE_TABLE, EMPLOYEE_COLUMNS))
        employees_raw = rows_to_dict(cursor)
        conn.close()

        total_incentive  = 0
        disbursed        = 0
        active_count     = 0
        achieving_stores = 0
        pipeline = {"Pending": 0, "HR Approved": 0, "Finance Approved": 0, "Disbursed": 0}

        for emp in employees_raw:
            store = store_map.get(emp.get("store_code"), {})
            _, incentive_amount, is_active, _ = compute_incentive(emp, store)

            if is_active:
                active_count += 1
            if incentive_amount > 0:
                total_incentive += incentive_amount
                status = emp.get("approval_status", "Pending")
                if status in pipeline:
                    pipeline[status] += 1
                if status == "Disbursed":
                    disbursed += incentive_amount

        for s in stores_raw:
            t = float(s.get("target_amt",   1) or 1)
            a = float(s.get("achieved_amt", 0) or 0)
            if a >= t:
                achieving_stores += 1

        return jsonify({
            "total_incentive":  total_incentive,
            "disbursed":        disbursed,
            "achieving_stores": achieving_stores,
            "total_stores":     len(stores_raw),
            "active_employees": active_count,
            "pipeline":         pipeline,
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500
