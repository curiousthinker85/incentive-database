"""
db.py — SQL Server connection factory
Edit DB_SERVER and DB_NAME in backend/.env to match your setup.
"""

import os
import pyodbc
from dotenv import load_dotenv

load_dotenv()


def get_connection():
    """Return a live pyodbc connection to SQL Server."""
    server   = os.getenv("DB_SERVER",  "localhost")
    database = os.getenv("DB_NAME",    "IncentiveDB")
    trusted  = os.getenv("DB_TRUSTED", "yes").lower() == "yes"
    driver   = os.getenv("ODBC_DRIVER", "ODBC Driver 17 for SQL Server")

    if trusted:
        conn_str = (
            f"DRIVER={{{driver}}};"
            f"SERVER={server};"
            f"DATABASE={database};"
            f"Trusted_Connection=yes;"
        )
    else:
        user     = os.getenv("DB_USER",     "")
        password = os.getenv("DB_PASSWORD", "")
        conn_str = (
            f"DRIVER={{{driver}}};"
            f"SERVER={server};"
            f"DATABASE={database};"
            f"UID={user};PWD={password};"
        )

    return pyodbc.connect(conn_str)


def rows_to_dict(cursor):
    """Convert pyodbc cursor rows to a list of lowercase-keyed dicts."""
    columns = [col[0].lower() for col in cursor.description]
    return [dict(zip(columns, row)) for row in cursor.fetchall()]
