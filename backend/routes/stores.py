"""
routes/stores.py — Store Achievements API
GET /api/stores  →  returns all rows from store_achievements

Column names and table name are configured in backend/schema.py.
"""

from flask import Blueprint, jsonify
from db     import get_connection, rows_to_dict
from schema import STORE_TABLE, STORE_COLUMNS, build_select

stores_bp = Blueprint("stores", __name__)


@stores_bp.route("/api/stores")
def get_stores():
    try:
        conn   = get_connection()
        cursor = conn.cursor()
        cursor.execute(build_select(STORE_TABLE, STORE_COLUMNS))
        stores_raw = rows_to_dict(cursor)
        conn.close()

        # Compute achievement percentage and attach it
        stores = []
        for s in stores_raw:
            target   = float(s.get("target_amt",   0) or 0)
            achieved = float(s.get("achieved_amt",  0) or 0)
            s["achievement_pct"] = round(achieved / target, 4) if target > 0 else 0
            stores.append(s)

        return jsonify(stores)

    except Exception as e:
        return jsonify({"error": str(e)}), 500
