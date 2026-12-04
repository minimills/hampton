#!/usr/bin/env python3
"""
Check that .pages.yml and the JSON it edits agree, all the way down.

Catches the failure that matters: a field added to one side only, which makes
the CMS silently drop data or show an editor for something the site ignores.

    python3 scripts/validate-cms.py
"""
import json
import sys

try:
    import yaml
except ImportError:
    sys.exit("PyYAML is needed: pip install pyyaml")

problems: list[str] = []


def check(fields, data, path):
    """Compare one level of CMS fields against the JSON value at that level."""
    if not isinstance(data, dict):
        problems.append(f"{path}: expected an object in JSON, found {type(data).__name__}")
        return

    names = {f["name"] for f in fields}
    for key in data:
        if key not in names:
            problems.append(f"{path}.{key}: in JSON but has no CMS field — not editable")

    for field in fields:
        name = field["name"]
        here = f"{path}.{name}"
        if name not in data:
            problems.append(f"{here}: CMS field has no matching JSON key")
            continue

        value = data[name]
        is_list = bool(field.get("list"))
        nested = field.get("fields")

        if is_list and not isinstance(value, list):
            problems.append(f"{here}: CMS says list, JSON holds {type(value).__name__}")
            continue

        if nested:
            items = value if is_list else [value]
            for i, item in enumerate(items):
                check(nested, item, f"{here}[{i}]" if is_list else here)

        # An image field must point at a real file in the media folder.
        if field.get("type") == "image":
            entries = value if is_list else [value]
            for item in entries:
                if item and not item.startswith("/src/assets/uploads/"):
                    problems.append(f"{here}: image path '{item}' is outside the media folder")


cfg = yaml.safe_load(open(".pages.yml"))
media_out = cfg["media"]["output"].rstrip("/")

for entry in cfg["content"]:
    data = json.load(open(entry["path"]))
    check(entry["fields"], data, entry["name"])

if problems:
    print(f"{len(problems)} problem(s):")
    for p in problems:
        print("  -", p)
    sys.exit(1)

print("CMS config and JSON agree (media output:", media_out + ")")
