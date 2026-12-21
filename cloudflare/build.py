"""Build a Cloudflare Pages upload from tracked front-end assets only."""
import json
import subprocess
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
OUT = HERE / "dist"
API = "https://szu-c-sprint-sync.taiwoo-chen.workers.dev"


def build():
    tracked = subprocess.check_output(
        ["git", "ls-files", "-z", "--", "index.html", "cheatsheet.pdf",
         "assets/", "c/", "calc/", "la/", "ielts/"], cwd=ROOT
    ).decode().rstrip("\0").split("\0")
    bundle = {name: (ROOT / name).read_bytes() for name in tracked}
    # Use a first-party API path even if the browser cannot reach workers.dev.
    # Send the origin on same-origin POSTs for the gateway and sync allowlists.
    account = bundle["assets/account.js"].decode()
    assert account.count(API) == 1 and "referrerPolicy:'no-referrer'" in account
    bundle["assets/account.js"] = account.replace(API, "").replace(
        "referrerPolicy:'no-referrer'", "referrerPolicy:'strict-origin'"
    ).encode()
    for name in ("index.html", "c/index.html", "la/index.html", "calc/index.html", "ielts/index.html"):
        bundle[name] = bundle[name].replace((" " + API).encode(), b"")
    bundle["_worker.js"] = (HERE / "gateway.js").read_bytes()
    bundle["_routes.json"] = json.dumps({
        "version": 1, "include": ["/v1/*"], "exclude": []
    }).encode()
    bundle["_headers"] = (
        "/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: no-referrer\n"
        "/ielts/audio/*\n  Cache-Control: public, max-age=86400\n"
        "/assets/compiler/*.bin\n  Cache-Control: public, max-age=86400\n"
    ).encode()
    if OUT.is_symlink() or any(p.is_symlink() or (
            p.is_file() and p.relative_to(OUT).as_posix() not in bundle) for p in OUT.rglob("*")):
        raise RuntimeError("Unexpected files in dist. Use an empty build directory.")
    for name, data in bundle.items():
        path = OUT / name
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(data)
    print(f"Ready: {len(bundle)} files, {sum(map(len, bundle.values())):,} bytes")


if __name__ == "__main__":
    build()
