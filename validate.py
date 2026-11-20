"""Check generated HTML, local links, and required assets without network access."""

import argparse
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit

from content import ROOT

PUBLIC_PAGES = {"index.html", "artifact.html", "data-challenge-scenarios.html"}

PUBLIC_ASSETS = (
    "theme-init.js", "interactions.js", "cascading-dots.js", "data-challenge-scenarios.js",
    "favicon.svg",
    "key-points-deck.js", "portfolio-social.png", "ml-vs-dl-infographic.png", "ml-vs-dl-preview.jpg",
    *(f"key-points-{name}.png" for name in (
        "activations", "ann", "ethics", "fit_danger", "gan", "overlap", "rnn",
    )),
)

REQUIRED = (*sorted(PUBLIC_PAGES), "style.css", *PUBLIC_ASSETS)

# Everything allowed in the published output: required files plus the build manifest.
ALLOWED = set(REQUIRED) | {".build-files.json"}

# All three published pages carry full meta, so description/canonical/
# OG/Twitter are checked on each of them.
META_PAGES = {"index.html", "artifact.html", "data-challenge-scenarios.html"}


class PageParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.ids = set()
        self.links = []
        self.errors = []
        self.h1_count = 0
        self.title = ""
        self._in_title = False
        self.has_csp = False
        self.has_canonical = False
        self.has_description = False
        self.has_og_title = False
        self.has_og_description = False
        self.has_twitter_card = False
        self.inline_script = False
        self.inline_handler = False

    def handle_starttag(self, tag, attrs):
        values = dict(attrs)
        identifier = values.get("id")
        if identifier:
            if identifier in self.ids:
                self.errors.append(f"Duplicate id: {identifier}")
            self.ids.add(identifier)
        if tag == "h1":
            self.h1_count += 1
        if tag == "title":
            self._in_title = True
        if tag == "meta":
            if values.get("http-equiv", "").lower() == "content-security-policy":
                self.has_csp = True
            name = values.get("name", "").lower()
            prop = values.get("property", "").lower()
            content = values.get("content", "").strip()
            if name == "description" and content:
                self.has_description = True
            if prop == "og:title" and content:
                self.has_og_title = True
            if prop == "og:description" and content:
                self.has_og_description = True
            if name == "twitter:card" and content:
                self.has_twitter_card = True
        if tag == "link" and values.get("rel") == "canonical" and values.get("href"):
            self.has_canonical = True
        if tag == "script" and not values.get("src"):
            self.inline_script = True
        for attribute, _value in attrs:
            if attribute.lower().startswith("on"):
                self.inline_handler = True
        for attribute in ("href", "src"):
            if values.get(attribute):
                self.links.append(values[attribute])
        srcset = values.get("srcset")
        if srcset:
            for candidate in srcset.split(","):
                url = candidate.strip().split()
                if url:
                    self.links.append(url[0])

    def handle_endtag(self, tag):
        if tag == "title":
            self._in_title = False

    def handle_data(self, data):
        if self._in_title:
            self.title += data


def validate_site(directory):
    directory = Path(directory).resolve()
    errors = []
    public_names = {path.relative_to(directory).as_posix() for path in directory.rglob("*") if path.is_file()}
    for name in REQUIRED:
        path = directory / name
        if name not in public_names or not path.is_file() or path.stat().st_size == 0:
            errors.append(f"Missing or empty asset: {name}")
    for name in sorted(public_names - ALLOWED):
        # Any stray HTML page is part of the published site; any stray file at
        # the output root is too. Nested non-HTML files are author-kept files
        # (see test_public_pdfs_are_rejected_and_removed_on_rebuild), not
        # generated pages, so the validator leaves them alone.
        if Path(name).suffix.lower() == ".html" or "/" not in name:
            errors.append(f"Unexpected public file: {name}")
    parsed = {}
    for path in directory.glob("*.html"):
        parser = PageParser()
        parser.feed(path.read_text(encoding="utf-8"))
        parser.close()
        parsed[path] = parser
        errors.extend(f"{path.name}: {error}" for error in parser.errors)
        if parser.h1_count != 1:
            errors.append(f"{path.name}: expected one h1, found {parser.h1_count}")
        if "main-content" not in parser.ids:
            errors.append(f"{path.name}: missing skip-link target")
        if not parser.has_csp:
            errors.append(f"{path.name}: missing Content-Security-Policy meta")
        if not parser.title.strip():
            errors.append(f"{path.name}: missing title")
        if parser.inline_script:
            errors.append(f"{path.name}: inline script is not allowed")
        if parser.inline_handler:
            errors.append(f"{path.name}: inline event handler is not allowed")
        if path.name in META_PAGES:
            if not parser.has_description:
                errors.append(f"{path.name}: missing description meta")
            if not parser.has_canonical:
                errors.append(f"{path.name}: missing canonical link")
            if not parser.has_og_title or not parser.has_og_description:
                errors.append(f"{path.name}: missing Open Graph title/description")
            if not parser.has_twitter_card:
                errors.append(f"{path.name}: missing Twitter card meta")
    index = directory / "index.html"
    artifact = directory / "artifact.html"
    if index.is_file() and artifact.is_file() and index.read_bytes() != artifact.read_bytes():
        errors.append("index.html and artifact.html differ")
    for path, parser in parsed.items():
        for link in parser.links:
            url = urlsplit(link)
            if url.scheme in ("mailto", "tel"):
                continue
            if url.scheme or url.netloc:
                if url.scheme != "https" or not url.hostname:
                    errors.append(f"{path.name}: expected HTTPS for external link: {link}")
                continue
            target = (path.parent / unquote(url.path)).resolve() if url.path else path
            if target == directory or (directory in target.parents and target.is_dir()):
                continue
            if directory not in target.parents:
                errors.append(f"{path.name}: local link escapes output: {link}")
            elif target.relative_to(directory).as_posix() not in public_names or not target.is_file():
                errors.append(f"{path.name}: missing link target: {link}")
            elif url.fragment and target in parsed and unquote(url.fragment) not in parsed[target].ids:
                errors.append(f"{path.name}: missing fragment: {link}")
    for pdf in directory.rglob("*"):
        if pdf.is_file() and pdf.suffix.lower() == ".pdf":
            errors.append(f"PDF files are not allowed in the public build: {pdf.relative_to(directory)}")
    if errors:
        raise ValueError("\n".join(errors))
    return len(parsed)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("directory", nargs="?", type=Path, default=ROOT / "dist")
    args = parser.parse_args()
    try:
        count = validate_site(args.directory)
    except (OSError, ValueError) as error:
        parser.exit(1, f"Validation failed: {error}\n")
    print(f"Validated {count} pages and their local links and assets.")
