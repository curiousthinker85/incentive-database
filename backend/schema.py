"""
backend/schema.py  ──  SINGLE SOURCE OF TRUTH FOR COLUMN & TABLE NAMES
═══════════════════════════════════════════════════════════════════════════════

This is the ONLY file you need to edit when your SQL Server schema changes.

How it works:
  ┌─ schema.py  { db_column → api_key }
  │
  ├─ Routes use build_select() to auto-generate:
  │      SELECT db_column AS api_key, ...  FROM table
  │
  └─ Frontend already uses api_keys — no frontend changes needed.

Rules:
  ■ To RENAME a DB column  →  change the LEFT  side (db_column)
  ■ To RENAME an API key   →  change the RIGHT side (api_key) — also update frontend
  ■ To ADD a column        →  add a new entry here; use it in your page component
  ■ To REMOVE a column     →  delete the entry here; remove it from page components
"""

# ── Table names ────────────────────────────────────────────────────────────────
# Change these if your actual SQL Server table names are different.

EMPLOYEE_TABLE = "employee_master"
STORE_TABLE    = "store_achievements"


# ── employee_master columns ────────────────────────────────────────────────────
# Left  = actual DB column name  (what SQL Server has)
# Right = API key name           (what the frontend receives)

EMPLOYEE_COLUMNS = {
    "emp_code":        "id",               # employee primary key
    "emp_name":        "name",             # employee full name
    "designation":     "designation",      # job title / role
    "store_code":      "store_code",       # which store the employee belongs to
    "active_days":     "active_days",      # days worked this cycle (≥24 = eligible)
    "approval_status": "approval_status",  # approval workflow status
    # ── add extra columns below ───────────────────────────────────────────────
    # "department":   "department",
    # "joining_date": "joining_date",
}


# ── store_achievements columns ─────────────────────────────────────────────────

STORE_COLUMNS = {
    "store_code":   "store_code",    # store primary key
    "store_name":   "store_name",    # display name
    "region":       "region",        # geographic region
    "target_amt":   "target_amt",    # monthly sales target
    "achieved_amt": "achieved_amt",  # actual sales achieved
    # ── add extra columns below ───────────────────────────────────────────────
    # "zone":         "zone",
}


# ── Write-operation references ─────────────────────────────────────────────────
# Used in UPDATE / ALTER TABLE statements in routes/approval.py
# Change these if you rename the PK or approval column in the DB.

EMP_PK_COL      = "emp_code"        # primary key column in EMPLOYEE_TABLE
APPROVAL_DB_COL = "approval_status" # the column updated during approvals


# ── Helper functions ───────────────────────────────────────────────────────────

def build_select(table: str, col_map: dict, extra_sql: str = "") -> str:
    """
    Build a SELECT statement from a column map.

    build_select("employee_master", EMPLOYEE_COLUMNS)
    →  SELECT emp_code AS id, emp_name AS name, ... FROM employee_master

    The AS aliases make rows_to_dict() return API keys directly, so
    the route code never needs a separate remapping step.

    extra_sql = any additional SQL appended after the table name,
                e.g. "WHERE is_active = 1" or "ORDER BY emp_code"
    """
    parts = []
    for db_col, api_key in col_map.items():
        # approval_status → use ISNULL so missing values default to 'Pending'
        if db_col == APPROVAL_DB_COL:
            parts.append(f"ISNULL({db_col}, 'Pending') AS {api_key}")
        else:
            parts.append(f"{db_col} AS {api_key}")

    cols = ",\n            ".join(parts)
    sql  = f"SELECT\n            {cols}\n        FROM {table}"
    if extra_sql:
        sql += f"\n        {extra_sql}"
    return sql
