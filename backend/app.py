# app.py
from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
import time, io
from reportlab.pdfgen import canvas

from extractors import extract_text
from analysis import analyze_resume
from utils import load_nlp

app = Flask(__name__)
CORS(app)
nlp = load_nlp()

# ----------------- EXPERIENCE LEVELS -----------------
EXPERIENCE_LEVELS = ["Internship", "Fresher", "1-2 Years", "3-5 Years", "5+ Years"]


@app.route("/experience-levels")
def experience_levels():
    """Return experience options"""
    return jsonify(EXPERIENCE_LEVELS)


@app.route("/analyze", methods=["POST"])
def analyze():
    start = time.time()

    file = request.files.get("resume")
    if not file:
        return jsonify({"error": "Resume missing"}), 400

    job_desc = request.form.get("jobDescription", "")
    job_title = request.form.get("jobTitle", "")  # Free-text
    experience_level = request.form.get("experienceLevel", "Fresher")

    # ----------------- VALIDATION -----------------
    if experience_level not in EXPERIENCE_LEVELS:
        return jsonify({"error": "Invalid experience level selected"}), 400

    text = extract_text(file)
    if not text:
        return jsonify({"error": "Text extraction failed"}), 400

    doc = nlp(text.lower())

    analysis = analyze_resume(
        text=text,
        doc=doc,
        job_description=job_desc,
        job_title=job_title,              # kept for reference only
        exp_level=experience_level.lower()
    )

    # ----------------- EXTRA METADATA -----------------
    analysis["job_title_input"] = job_title
    analysis["experience_level"] = experience_level
    analysis["raw_text"] = text
    analysis["processing_time"] = f"{time.time() - start:.2f}s"

    # Combined suggestions for frontend
    analysis["suggestions_combined"] = "\n".join(
        analysis.get("suggestions", []) +
        analysis.get("rewrite_suggestions", [])
    )

    return jsonify(analysis)


@app.route("/download", methods=["POST"])
def download():
    text = request.form.get("resumeText", "")
    improvements = request.form.get("improvements", "")

    buf = io.BytesIO()
    c = canvas.Canvas(buf)
    y = 800

    # ----------------- WRITE RESUME TEXT -----------------
    c.setFont("Helvetica", 12)
    for line in text.split("\n"):
        if y < 40:
            c.showPage()
            y = 800
            c.setFont("Helvetica", 12)
        c.drawString(40, y, line)
        y -= 14

    # ----------------- WRITE IMPROVEMENTS -----------------
    c.showPage()
    c.setFont("Helvetica-Bold", 14)
    c.drawString(40, 800, "ATS Improvement Suggestions")
    y = 770
    c.setFont("Helvetica", 12)

    for line in improvements.split("\n"):
        if y < 40:
            c.showPage()
            y = 800
            c.setFont("Helvetica", 12)
        c.drawString(40, y, line)
        y -= 14

    c.save()
    buf.seek(0)

    return send_file(
        buf,
        as_attachment=True,
        download_name="ATS_Report.pdf",
        mimetype="application/pdf"
    )


if __name__ == "__main__":
    app.run(debug=True)
