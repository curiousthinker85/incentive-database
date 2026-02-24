"""
routes/approval.py — Approval Workflow API
PATCH /api/approval/<emp_code>   →  update single employee approval status
PATCH /api/approval/bulk         →  update multiple employees at once

Table name and column references are configured in backend/schema.py.
"""

from flask import Blueprint, jsonify, request
from db     import get_connection
from schema import EMPLOYEE_TABLE, EMP_PK_COL, APPROVAL_DB_COL

approval_bp = Blueprint("approval", __name__)

ALLOWED_STATUSES = {"Pending", "HR Approved", "Finance Approved", "Disbursed"}


def _ensure_column(cursor):
    """Auto-add approval_status column if it doesn't exist yet."""
    cursor.execute(f"""
        IF NOT EXISTS (
            SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS
             WHERE TABLE_NAME  = '{EMPLOYEE_TABLE}'
               AND COLUMN_NAME = '{APPROVAL_DB_COL}'
        )
        BEGIN
            ALTER TABLE {EMPLOYEE_TABLE}
            ADD {APPROVAL_DB_COL} NVARCHAR(50) DEFAULT 'Pending'
        END
    """)


@approval_bp.route("/api/approval/<emp_code>", methods=["PATCH"])
def update_approval(emp_code):
    data       = request.get_json()
    new_status = data.get("status")

    if new_status not in ALLOWED_STATUSES:
        return jsonify({"error": f"Invalid status '{new_status}'"}), 400

    try:
        conn   = get_connection()
        cursor = conn.cursor()
        _ensure_column(cursor)
        cursor.execute(
            f"UPDATE {EMPLOYEE_TABLE} SET {APPROVAL_DB_COL} = ? WHERE {EMP_PK_COL} = ?",
            (new_status, emp_code)
        )
        conn.commit()
        conn.close()
        return jsonify({"success": True, "emp_code": emp_code, "status": new_status})

    except Exception as e:
        return jsonify({"error": str(e)}), 500


@approval_bp.route("/api/approval/bulk", methods=["PATCH"])
def bulk_update_approval():
    data       = request.get_json()
    emp_codes  = data.get("emp_codes", [])
    new_status = data.get("status")

    if new_status not in ALLOWED_STATUSES:
        return jsonify({"error": f"Invalid status '{new_status}'"}), 400
    if not emp_codes:
        return jsonify({"error": "No emp_codes provided"}), 400

    try:
        conn   = get_connection()
        cursor = conn.cursor()
        _ensure_column(cursor)

        placeholders = ", ".join("?" for _ in emp_codes)
        cursor.execute(
            f"UPDATE {EMPLOYEE_TABLE} SET {APPROVAL_DB_COL} = ? WHERE {EMP_PK_COL} IN ({placeholders})",
            [new_status, *emp_codes]
        )
        conn.commit()
        conn.close()
        return jsonify({"success": True, "updated": len(emp_codes), "status": new_status})

    except Exception as e:
        return jsonify({"error": str(e)}), 500
