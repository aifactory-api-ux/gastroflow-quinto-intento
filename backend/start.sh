#!/bin/bash
set -e

echo "Waiting for database..."
python -c "
from db.session import wait_for_db
import sys
try:
    wait_for_db(max_retries=30, retry_interval=2)
    print('Database ready!')
except Exception as e:
    print(f'Database connection failed: {e}')
    sys.exit(1)
"

echo "Starting backend..."
python -m uvicorn main:app --host 0.0.0.0 --port 23001