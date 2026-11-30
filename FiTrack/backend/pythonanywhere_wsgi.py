"""WSGI entry point for PythonAnywhere."""
import importlib
import os
from pathlib import Path

os.environ.setdefault("DATABASE_PATH", str(Path.home() / "fitrack.sqlite3"))

if not os.environ.get("SECRET_KEY") or os.environ["SECRET_KEY"] == "dev-secret-change-me":
    raise RuntimeError("Set a unique SECRET_KEY in the PythonAnywhere WSGI configuration.")

application = importlib.import_module("app").create_app()
