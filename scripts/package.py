"""Package a built application for local evaluation. Run from the repository root."""

from hashlib import sha256
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

ROOT = Path(__file__).resolve().parents[1]
destination = ROOT / "artifacts" / "yingge-studio-offline.zip"


def package():
    for name in ("index.html", "sw.js", "vision/lite.task", "NOTICE.txt"):
        if not (ROOT / "dist" / name).is_file():
            raise SystemExit("Run npm run build first.")
    destination.parent.mkdir(exist_ok=True)
    paths = [
        ROOT / name
        for name in ("LICENSE", "ASSETS.md", "THIRD_PARTY.md", "scripts/server.mjs")
    ]
    paths.extend(sorted((ROOT / "licenses").glob("*.txt")))
    paths.extend(sorted((ROOT / "dist").rglob("*")))
    with ZipFile(destination, "w", compression=ZIP_DEFLATED) as archive:
        for file in paths:
            if file.is_file():
                archive.write(
                    file, "yingge-studio/" + file.relative_to(ROOT).as_posix()
                )
        for name in ("launcher.py", "start-windows.cmd", "start.command", "START.md"):
            archive.write(ROOT / "scripts/desktop" / name, "yingge-studio/" + name)
    digest = sha256(destination.read_bytes()).hexdigest()
    destination.with_suffix(".zip.sha256").write_text(
        f"{digest}  {destination.name}\n", encoding="ascii"
    )
    print(destination, digest)


if __name__ == "__main__":
    package()
