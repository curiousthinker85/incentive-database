"""
routes/employees.py — Employee Master API
GET /api/employees  →  employees joined with stores, incentive computed server-side.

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

employees_bp = Blueprint("employees", __name__)


@employees_bp.route("/api/employees")
def get_employees():
    try:
        conn   = get_connection()
        cursor = conn.cursor()

        # 1. Load all stores for lookup (keyed by store_code api_key)
        cursor.execute(build_select(STORE_TABLE, STORE_COLUMNS))
        store_map = {s["store_code"]: s for s in rows_to_dict(cursor)}

        # 2. Load all employees — rows arrive with api_keys as column names
        #    because build_select uses AS aliases (emp_code AS id, etc.)
        cursor.execute(build_select(EMPLOYEE_TABLE, EMPLOYEE_COLUMNS))
        employees_raw = rows_to_dict(cursor)
        conn.close()

        # 3. Compute incentive fields and build response
        employees = []
        for emp in employees_raw:
            # emp keys are api_keys (id, name, designation, store_code, active_days, approval_status)
            store = store_map.get(emp.get("store_code"), {})

            # compute_incentive uses api_key names (active_days, designation, etc.)
            incentive_type, incentive_amount, is_active, achievement = compute_incentive(emp, store)

            approval_status = emp.get("approval_status", "Pending")
            if incentive_amount == 0:
                approval_status = "Not Eligible"

            employees.append({
                **emp,                                      # all mapped columns from schema
                "store_name":       store.get("store_name",  ""),
                "region":           store.get("region",       ""),
                "is_active":        is_active,
                "incentive_type":   incentive_type,
                "incentive_amount": incentive_amount,
                "approval_status":  approval_status,
                "achievement":      achievement,
                "active_days":      int(emp.get("active_days", 0)),
            })

        return jsonify(employees)

    except Exception as e:
        return jsonify({"error": str(e)}), 500
