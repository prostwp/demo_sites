"""Одна локальная установка для всех копий prostwp/demo_sites у пользователя."""
import os
import shutil
import subprocess
from pathlib import Path

source = Path(__file__).resolve().with_name("commit-msg")
dest = Path.home() / ".config" / "git" / "prostwp-demo-sites"
rules = dest / "urls.inc"
settings = dest / "settings.inc"
hooks = dest / "hooks"
user = "spec-sites"
email = "spec-sites@users.noreply.github.com"
prefixes = [
    "https://github.com/", "https://*@github.com/",
    "git@github.com:", "ssh://git@github.com/", "ssh://git@github.com:22/",
    "ssh://git@ssh.github.com:443/", "ssh://github.com/",
]
urls = [prefix + "prostwp/demo_sites" + suffix
        for prefix in prefixes for suffix in ("", ".git", "/", ".git/")]


def config(*args):
    subprocess.run(["git", "config", *args], check=True)


def save_config(path, entries):
    tmp = path.with_suffix(".tmp")
    with tmp.open("x"):
        pass
    try:
        for key, value in entries:
            config("--file", str(tmp), "--add", key, value)
        tmp.replace(path)
    finally:
        if tmp.exists():
            tmp.unlink()


def install():
    if not source.is_file():
        raise SystemExit("Не найден commit-msg")
    os.umask(0o077)
    hooks.mkdir(parents=True, exist_ok=True)
    target = hooks / "commit-msg"
    if target.exists() and not rules.exists():
        raise SystemExit("Уже есть сторонняя проверка в " + str(hooks))
    tmp = hooks / "commit-msg.new"
    with tmp.open("xb") as out, source.open("rb") as src:
        shutil.copyfileobj(src, out)
    tmp.chmod(0o700)
    tmp.replace(target)
    save_config(settings, [("user.name", user), ("user.email", email),
                           ("core.hooksPath", str(hooks))])
    save_config(rules, [("includeIf.hasconfig:remote.*.url:" + url + ".path",
                         str(settings)) for url in urls])
    paths = subprocess.run(["git", "config", "--global", "--get-all", "include.path"],
                           text=True, capture_output=True)
    if paths.returncode not in (0, 1):
        raise SystemExit(paths.stderr)
    if str(rules) not in paths.stdout.splitlines():
        config("--global", "--add", "include.path", str(rules))
    print("Подключено только для prostwp/demo_sites", hooks)


if __name__ == "__main__":
    install()
