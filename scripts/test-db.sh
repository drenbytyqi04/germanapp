#!/usr/bin/env bash
# Runs every migration and the access checks on a new, empty Postgres database.
# Usage: PGHOST=... PGUSER=... npm run test:db   (creates and drops its own database)
set -euo pipefail
cd "$(dirname "$0")/.."
db="gwp_test_$$"
createdb "$db"
trap 'dropdb "$db"' EXIT
psql -X -q -v ON_ERROR_STOP=1 -d "$db" -o /dev/null \
  -f tests/db/supabase.sql $(printf -- '-f %s ' supabase/migrations/*.sql) -f tests/db/access.sql
echo "Database checks passed"
