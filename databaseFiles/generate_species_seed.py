"""
Generates Backend/src/main/resources/data.sql from SpeciesContent.csv.

This is a build-time helper, not part of the running app. Re-run it whenever
SpeciesContent.csv changes:

    python databaseFiles/generate_species_seed.py

The generated data.sql is picked up automatically by Spring Boot on startup
(see application.properties: spring.sql.init.mode / defer-datasource-initialization).
It is written to be idempotent, so it is safe to run on every boot.
"""
import csv
import os

HERE = os.path.dirname(os.path.abspath(__file__))
CSV_PATH = os.path.join(HERE, "SpeciesContent.csv")
OUT_PATH = os.path.join(HERE, "..", "Backend", "src", "main", "resources", "data.sql")

# Species columns that are NOT NULL in the entity. Empty CSV cells for these
# get a safe placeholder so inserts don't violate the constraint.
NOT_NULL_TEXT_DEFAULT = "N.A."

# CSV header -> Species table column. rangeMap is handled separately (blob).
TEXT_COLUMNS = [
    "scientificName",
    "commonName",
    "IUCNStatus",
    "animalType",
    "generalInfo",
    "size",
    "voice",
    "diet",
    "habitat",
    "generalHabits",
    "identifyingFeatures",
    "breeding",
    "similarSpecies",
    "rangeDesc",
]

# VARCHAR limits from the Species entity (@Column length). Values are truncated
# to these so a malformed CSV row can never violate the column width.
COLUMN_LIMITS = {
    "scientificName": 50,
    "commonName": 50,
    "IUCNStatus": 50,
    "animalType": 50,
    "generalInfo": 1000,
    "size": 500,
    "voice": 500,
    "diet": 1000,
    "habitat": 1000,
    "generalHabits": 3000,
    "identifyingFeatures": 2000,
    "breeding": 2000,
    "similarSpecies": 200,
    "rangeDesc": 3000,
}


def sql_str(value: str) -> str:
    """Escape a Python string as a MySQL single-quoted string literal."""
    if value is None:
        value = ""
    value = value.replace("\\", "\\\\").replace("'", "''")
    return "'" + value + "'"


def fix_mojibake(value: str) -> str:
    """Reverse mojibake where UTF-8 bytes were mis-decoded as Windows-1252.

    Re-encoding the string back to cp1252 bytes and decoding as UTF-8 undoes
    the original mis-decoding (e.g. 'â€“' -> '–'). If a character can't be
    represented in cp1252 (text is already clean), leave it unchanged.
    """
    try:
        return value.encode("cp1252").decode("utf-8")
    except (UnicodeEncodeError, UnicodeDecodeError):
        return value


def clean(value: str) -> str:
    return fix_mojibake(value or "").strip()


def main() -> None:
    with open(CSV_PATH, newline="", encoding="utf-8") as f:
        reader = csv.DictReader(f)
        rows = list(reader)

    lines = []
    lines.append("-- GENERATED FILE - do not edit by hand.")
    lines.append("-- Produced by databaseFiles/generate_species_seed.py from SpeciesContent.csv.")
    lines.append("-- Seeds reference data (animal groups + species). Idempotent: safe to re-run.")
    lines.append("")

    # 1) Animal groups must exist first (Species.animalID is a required FK).
    #    IDs are fixed so the species animalID values (2,3,4) resolve correctly.
    lines.append("-- Animal groups (parent of Species via animalID FK)")
    animal_groups = [
        (1, "Mammals", "Animals belonging to the class Mammalia."),
        (2, "Birds", "Animals belonging to the class Aves."),
        (3, "Reptiles", "Animals belonging to the class Reptilia."),
        (4, "Amphibians", "Animals belonging to the class Amphibia."),
    ]
    for gid, name, desc in animal_groups:
        lines.append(
            f"INSERT INTO animalgroup (animalID, anName, anDescription) "
            f"VALUES ({gid}, {sql_str(name)}, {sql_str(desc)}) "
            f"ON DUPLICATE KEY UPDATE animalID = animalID;"
        )
    lines.append("")

    # 2) Species rows.
    lines.append("-- Species")
    col_list = "speciesID, animalID, rangeMap, " + ", ".join(TEXT_COLUMNS)
    for row in rows:
        species_id = clean(row.get("speciesID"))
        animal_id = clean(row.get("animalID"))
        if not species_id or not animal_id:
            continue

        # Some source rows contain unescaped inner quotes, which shifts columns
        # and dumps the surplus into the None overflow bucket. The final two
        # logical columns (similarSpecies, rangeDesc) are always the true tail,
        # so recover them from the overflow when present.
        overflow = row.get(None)
        row_similar = row.get("similarSpecies")
        row_rangedesc = row.get("rangeDesc")
        if overflow:
            tail = [v for v in overflow if v is not None]
            if len(tail) >= 2:
                row_similar, row_rangedesc = tail[-2], tail[-1]
            elif len(tail) == 1:
                row_rangedesc = tail[-1]

        resolved = dict(row)
        resolved["similarSpecies"] = row_similar
        resolved["rangeDesc"] = row_rangedesc

        values = [species_id, animal_id, "UNHEX('')"]  # rangeMap: empty blob placeholder
        for col in TEXT_COLUMNS:
            val = clean(resolved.get(col))
            # CSV uses "..." or empty for missing; keep real text, default the rest.
            if val in ("", "..."):
                val = NOT_NULL_TEXT_DEFAULT
            # Safety net: never exceed the column's VARCHAR width.
            limit = COLUMN_LIMITS.get(col)
            if limit and len(val) > limit:
                val = val[:limit]
            values.append(sql_str(val))

        lines.append(
            f"INSERT INTO Species ({col_list}) VALUES (" + ", ".join(values) + ") "
            f"ON DUPLICATE KEY UPDATE speciesID = speciesID;"
        )

    lines.append("")

    os.makedirs(os.path.dirname(OUT_PATH), exist_ok=True)
    with open(OUT_PATH, "w", encoding="utf-8", newline="\n") as f:
        f.write("\n".join(lines))

    print(f"Wrote {len([r for r in rows if clean(r.get('speciesID'))])} species rows to {os.path.normpath(OUT_PATH)}")


if __name__ == "__main__":
    main()
