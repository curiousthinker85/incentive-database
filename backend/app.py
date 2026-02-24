"""
app.py — IncentivePro Flask Entry Point
Registers all route blueprints and starts the server.

To start: python app.py
"""

from flask import Flask
from flask_cors import CORS

from routes.stores    import stores_bp
from routes.employees import employees_bp
from routes.approval  import approval_bp
from routes.dashboard import dashboard_bp

app = Flask(__name__)
CORS(app, origins=["http://localhost:5173", "http://localhost:4173"])

# Register all route modules
app.register_blueprint(stores_bp)
app.register_blueprint(employees_bp)
app.register_blueprint(approval_bp)
app.register_blueprint(dashboard_bp)


@app.route("/api/health")
def health():
    return {"status": "ok"}


if __name__ == "__main__":
    app.run(debug=True, port=5000)
