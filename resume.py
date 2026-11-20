"""Generate the bundled résumé using ReportLab's portable, embedded fonts."""

import argparse
from html import escape
from pathlib import Path
from tempfile import NamedTemporaryFile

from content import ROOT, load_content, validate_content


def generate_resume(output=None, data=None):
    data = load_content() if data is None else validate_content(data)
    for field in ("contact_email", "contact_phone", "profile", "skills"):
        if not isinstance(data.get(field), str) or not data[field].strip():
            raise ValueError(f"Résumé data needs a nonempty {field} string.")
    destination = Path(output) if output is not None else ROOT / "assets" / "Vrund_Patel_Resume.pdf"
    destination = destination.resolve()
    if destination.suffix.lower() != ".pdf":
        raise ValueError("Résumé output must be a .pdf file.")
    if destination == ROOT or destination in ROOT.parents:
        raise ValueError("Résumé output must not overwrite the source directory.")
    try:
        import reportlab
        from reportlab.lib.colors import HexColor
        from reportlab.lib.styles import ParagraphStyle
        from reportlab.pdfbase import pdfmetrics
        from reportlab.pdfbase.ttfonts import TTFont
        from reportlab.platypus import Paragraph, SimpleDocTemplate
    except ImportError as error:
        raise RuntimeError(
            "Résumé generation needs ReportLab. Install requirements.txt in your Python environment."
        ) from error

    fonts = Path(reportlab.__file__).resolve().parent / "fonts"
    for name in ("Vera.ttf", "VeraBd.ttf"):
        if not (fonts / name).is_file():
            raise RuntimeError(f"Résumé font is missing from the ReportLab install: {fonts / name}")
    pdfmetrics.registerFont(TTFont("Resume", str(fonts / "Vera.ttf")))
    pdfmetrics.registerFont(TTFont("ResumeBold", str(fonts / "VeraBd.ttf")))
    styles = {
        key: ParagraphStyle(
            key, fontName=font, fontSize=size, leading=leading,
            spaceAfter=after, spaceBefore=before, textColor=HexColor(color),
            keepWithNext=key in ("section", "role"),
        )
        for key, font, size, leading, after, before, color in (
            ("name", "ResumeBold", 23, 29, 5, 0, "#14263d"),
            ("subtitle", "ResumeBold", 9, 14, 7, 0, "#365b70"),
            ("body", "Resume", 8.5, 12.5, 7, 0, "#243044"),
            ("section", "ResumeBold", 10, 14, 5, 10, "#214c62"),
            ("role", "ResumeBold", 8.6, 13, 3, 7, "#17283c"),
        )
    }
    story = []

    def add(text, style="body"):
        story.append(Paragraph(text, styles[style]))

    add("VRUND PATEL", "name")
    add("JAVA FULL STACK DEVELOPER | HEALTHCARE APPLICATIONS", "subtitle")
    add(f'<link href="mailto:{escape(data["contact_email"])}">{escape(data["contact_email"])}</link> | {escape(data["contact_phone"])}')
    add("PROFILE", "section")
    add(data["profile"])
    add("CORE SKILLS", "section")
    add(data["skills"])
    add("PROFESSIONAL EXPERIENCE", "section")
    for job in data["jobs"]:
        add(f'{escape(job["company"])} | {escape(job["role"])}', "role")
        add(f'{escape(job["date"])}<br/>{escape(job["resume_summary"])}<br/>{escape(job["tech"])}')
    add("SELECTED WORK", "section")
    add(
        '<link href="https://coder4421.github.io/vrund-portfolio/artifact.html">'
        'Portfolio: AI Learning Artifacts</link>'
    )
    destination.parent.mkdir(parents=True, exist_ok=True)
    with NamedTemporaryFile(suffix=".pdf", dir=destination.parent, delete=False) as temporary:
        staged = Path(temporary.name)
    try:
        SimpleDocTemplate(
            str(staged), pagesize=(612, 792), leftMargin=42, rightMargin=42,
            topMargin=30, bottomMargin=30, invariant=True,
            title="Vrund Patel - Healthcare Java Developer", author="Vrund Patel",
        ).build(story)
        staged.replace(destination)
    finally:
        staged.unlink(missing_ok=True)
    return destination


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=ROOT / "assets" / "Vrund_Patel_Resume.pdf")
    args = parser.parse_args()
    try:
        destination = generate_resume(args.output)
    except (OSError, ValueError, RuntimeError) as error:
        parser.exit(1, f"Résumé generation failed: {error}\n")
    print(f"Generated private résumé at {destination}. Public builds exclude PDF files.")


if __name__ == "__main__":
    main()
