"""Compare a release ZIP with the reviewed files, ignoring ZIP dates and compression."""

import json
import sys
from hashlib import sha256
from pathlib import Path
from zipfile import ZipFile


def fingerprint(path):
    digest = sha256()
    with ZipFile(path) as archive:
        for name in sorted(archive.namelist()):
            digest.update(name.encode("utf-8") + b"\0" + sha256(archive.read(name)).digest())
    return digest.hexdigest()


if __name__ == "__main__":
    actual = fingerprint(sys.argv[1])
    print(actual)
    if "--print-only" not in sys.argv:
        manifest = json.loads(Path(".github/release.json").read_text(encoding="utf-8"))
        if actual != manifest["contents"]:
            raise SystemExit("Release files differ from the reviewed build.")
