"""Load and validate the shared portfolio content."""

import json
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent

VOID_ELEMENTS = {
    "area", "base", "br", "col", "embed", "hr", "img", "input", "link",
    "meta", "param", "source", "track", "wbr",
}


class _WellFormednessParser(HTMLParser):
    """Reject mismatched or unclosed tags; HTMLParser alone does not."""

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.stack = []
        self.errors = []

    def handle_starttag(self, tag, attrs):
        if tag not in VOID_ELEMENTS:
            self.stack.append(tag)

    def handle_startendtag(self, tag, attrs):
        pass

    def handle_endtag(self, tag):
        if tag in VOID_ELEMENTS:
            return
        if not self.stack:
            self.errors.append(f"Closing tag without an opening tag: </{tag}>")
        elif self.stack[-1] != tag:
            self.errors.append(f"Mismatched closing tag: </{tag}> closes <{self.stack[-1]}>")
        else:
            self.stack.pop()

    def close(self):
        super().close()
        for tag in reversed(self.stack):
            self.errors.append(f"Unclosed tag: <{tag}>")


def _check_artifact_html(html):
    parser = _WellFormednessParser()
    parser.feed(html)
    parser.close()
    if parser.errors:
        raise ValueError("Artifact HTML is not well-formed: " + "; ".join(parser.errors))


def validate_content(data):
    """Validate shared content (jobs, groups, résumé fields, artifact HTML)."""
    if not isinstance(data, dict):
        raise ValueError("Content must be a JSON object.")
    for collection in ("jobs", "groups"):
        if not isinstance(data.get(collection), list) or not data[collection]:
            raise ValueError(f"Content needs a nonempty {collection} list.")
    for index, job in enumerate(data["jobs"], 1):
        if not isinstance(job, dict):
            raise ValueError(f"Job {index} must be an object.")
        for field in ("date", "company", "role", "summary", "tech", "resume_summary"):
            if not isinstance(job.get(field), str) or not job[field].strip():
                raise ValueError(f"Job {index} needs a nonempty {field} string.")
        bullets = job.get("bullets")
        if not isinstance(bullets, list) or not bullets or not all(
            isinstance(bullet, str) and bullet.strip() for bullet in bullets
        ):
            raise ValueError(f"Job {index} needs a nonempty list of bullet strings.")
    for index, group in enumerate(data["groups"], 1):
        if not isinstance(group, list) or len(group) != 3 or not all(
            isinstance(value, str) and value.strip() for value in group
        ):
            raise ValueError(f"Expertise group {index} needs name, description, and technologies.")
    for field in ("contact_email", "contact_phone", "profile", "skills"):
        if field in data and (not isinstance(data[field], str) or not data[field].strip()):
            raise ValueError(f"Content needs a nonempty {field} string.")
    artifact = data.get("artifact")
    if not isinstance(artifact, str) or not artifact.strip():
        raise ValueError("Content needs artifact HTML.")
    _check_artifact_html(artifact)
    return data


def load_content(path=None):
    source = Path(path) if path is not None else ROOT / "content-data.json"
    return validate_content(json.loads(source.read_text(encoding="utf-8")))


def load_artifact(path=None):
    """Return only the public AI-notes HTML, without validating private résumé data."""
    source = Path(path) if path is not None else ROOT / "content-data.json"
    data = json.loads(source.read_text(encoding="utf-8"))
    if not isinstance(data, dict):
        raise ValueError("Content must be a JSON object.")
    artifact = data.get("artifact")
    if not isinstance(artifact, str) or not artifact.strip():
        raise ValueError("Content needs artifact HTML.")
    _check_artifact_html(artifact)
    return artifact
