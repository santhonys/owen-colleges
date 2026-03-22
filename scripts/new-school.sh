#!/usr/bin/env bash
#
# new-school.sh — Add a new school to Owen's college tracker
#
# Usage: ./scripts/new-school.sh "University of Florida"
#

set -euo pipefail

if [ $# -eq 0 ]; then
    echo "Usage: $0 \"School Name\""
    echo "Example: $0 \"University of Florida\""
    exit 1
fi

SCHOOL_NAME="$1"

# Slugify: lowercase, replace spaces/special chars with hyphens, trim trailing hyphens
SLUG=$(echo "$SCHOOL_NAME" | tr '[:upper:]' '[:lower:]' | sed 's/[^a-z0-9]/-/g' | sed 's/--*/-/g' | sed 's/^-//;s/-$//')

# Find repo root (directory containing this script's parent)
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
REPO_ROOT="$(dirname "$SCRIPT_DIR")"

SCHOOL_FILE="$REPO_ROOT/schools/${SLUG}.md"
VISIT_FILE="$REPO_ROOT/visits/${SLUG}-visit.md"
YAML_FILE="$REPO_ROOT/data/schools.yaml"

# Check if school already exists
if [ -f "$SCHOOL_FILE" ]; then
    echo "Error: $SCHOOL_FILE already exists."
    exit 1
fi

# Copy school template
cp "$REPO_ROOT/schools/_template.md" "$SCHOOL_FILE"
sed -i '' "s/{SCHOOL_NAME}/$SCHOOL_NAME/g" "$SCHOOL_FILE"
echo "Created: schools/${SLUG}.md"

# Copy visit template
cp "$REPO_ROOT/visits/_template.md" "$VISIT_FILE"
sed -i '' "s/{SCHOOL_NAME}/$SCHOOL_NAME/g" "$VISIT_FILE"
echo "Created: visits/${SLUG}-visit.md"

# Add placeholder entry to schools.yaml
# If the file has "schools: []", replace it with an actual list
if grep -q "^schools: \[\]" "$YAML_FILE"; then
    sed -i '' "s/^schools: \[\]/schools:/" "$YAML_FILE"
fi

cat >> "$YAML_FILE" << EOF

  - name: "$SCHOOL_NAME"
    location:
      city: ""
      state: ""
    type: ""
    setting: ""
    visit_status: "not-scheduled"
EOF

echo "Added: placeholder entry in data/schools.yaml"

echo ""
echo "--- Next Steps ---"
echo "1. Fill in schools/${SLUG}.md with research notes"
echo "2. Update the entry in data/schools.yaml with stats"
echo "3. Add to lists/initial-list.md if not already there"
echo "4. Schedule a visit and update visit_status"
