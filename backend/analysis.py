import re
from extractors import (
    extract_email, extract_phone,
    extract_education, extract_experience,
    extract_projects, extract_skills, extract_cse_skills, 
    extract_certs ,normalize_header
)
from utils import load_nlp

nlp = load_nlp()

# ---------------- STRONG ACTION VERBS ----------------
ACTION_VERBS = {
    "develop", "design", "implement", "manage",
    "lead", "build", "optimize", "analyze", "improve",
    "create", "maintain", "deploy", "test",
    "engineer", "program", "automate", "integrate"
}

# ---------------- EXPERIENCE LEVEL MULTIPLIER ----------------
EXPERIENCE_LEVEL_MULTIPLIER = {
    "internship": 0.7,
    "fresher": 0.8,
    "1-2 years": 1.0,
    "3-5 years": 1.1,
    "5+ years": 1.2
}

# ---------------- UTILITY ----------------
def projects_to_text(projects):
    """Convert list of project dicts to plain text for NLP/verb analysis"""
    lines = []
    for p in projects:
        name = p.get("name", "")
        desc = p.get("description", "")
        lines.append(f"{name} {desc}".strip())
    return lines

# ---------------- MAIN ANALYSIS ----------------
def analyze_resume(text, doc, job_description="", job_title="", exp_level="fresher"):
    res = {}

    # ---------------- BASIC INFO ----------------
    res["email"] = extract_email(text)
    res["phone"] = extract_phone(text)
    res["education"] = extract_education(text)
    res["experience"] = extract_experience(text)
    res["projects"] = extract_projects(text)
    res["job_title_input"] = job_title
    res["job_desc_given"] = bool(job_description.strip())
    res["experience_level"] = exp_level
    res["certifications"] = extract_certs(text)

    # ---------------- SKILLS ----------------
    resume_skills = extract_cse_skills(text)
    res["skills"] = resume_skills

    # ---------------- JD KEYWORDS ----------------
    jd_keywords = set()
    if job_description:
        jd_doc = nlp(job_description.lower())
        jd_keywords = {t.lemma_ for t in jd_doc if t.is_alpha and not t.is_stop and len(t) > 2}

    matched = sorted(set(resume_skills) & jd_keywords) if jd_keywords else resume_skills
    missing = sorted(jd_keywords - set(resume_skills)) if jd_keywords else []

    res["keyword_matches"] = matched
    res["missing_skills"] = missing

    # ---------------- ACTION VERBS ----------------
    experience_text = res.get("experience", [])
    projects_text = projects_to_text(res.get("projects", []))
    verb_text = " ".join(experience_text + projects_text)
    verb_text = re.sub(r"[•▪◦●■–—]", " ", verb_text)
    resume_doc = nlp(verb_text.lower())

    action_verbs_found = [
        t.lemma_.lower()
        for t in resume_doc
        if t.pos_ == "VERB" and t.lemma_.lower() in ACTION_VERBS and not t.is_stop
    ]

    res["action_verbs_count"] = len(action_verbs_found)
    res["action_verbs_used"] = sorted(set(action_verbs_found))

    # ---------------- SECTION SCORES ----------------
    section_scores = {}
    section_scores["Education"] = 90 if res["education"] else 40

    # ---------------- EXPERIENCE SCORING ----------------
    exp_level_l = exp_level.lower()
    has_experience = bool(res.get("experience"))

    exp_score = 0
    if has_experience:
        exp_score = 45
        verb_score = min(res.get("action_verbs_count", 0) * 4, 30)
        numeric_lines = [
            l for l in res["experience"]
            if re.search(r"\d+%|\d+|[0-9]+k|[0-9]+m", l.lower())
        ]
        metric_score = min(len(numeric_lines) * 8, 25)
        exp_score += verb_score + metric_score
        exp_score *= EXPERIENCE_LEVEL_MULTIPLIER.get(exp_level_l, 1.0)
    else:
        exp_score = 65 if exp_level_l in ["internship", "fresher"] else 35

    exp_score = int(max(30, min(exp_score, 100)))
    section_scores["Experience"] = exp_score

    # ---------------- SKILLS SCORING ----------------
    if jd_keywords:
        section_scores["Skills"] = int((len(matched) / max(len(jd_keywords), 1)) * 100)
    else:
        section_scores["Skills"] = min(100, len(resume_skills) * 8)

    # ---------------- PROJECTS SCORING ----------------
    projects = res.get("projects", [])
    proj_score = 0
    if projects:
        proj_score = 50
        proj_text = " ".join([f"{p['name']} {p['description']}" for p in projects]).lower()
        proj_doc = nlp(proj_text)
        project_verbs = {
            t.lemma_.lower() for t in proj_doc
            if t.pos_ == "VERB" and t.lemma_.lower() in ACTION_VERBS
        }
        proj_score += min(len(project_verbs) * 6, 25)
        tech_matches = set(res.get("skills", [])) & set(proj_text.split())
        proj_score += min(len(tech_matches) * 5, 20)
        metric_lines = [
            l for l in projects_text
            if re.search(r"\d+%|\d+|[0-9]+k|[0-9]+m", l.lower())
        ]
        proj_score += min(len(metric_lines) * 8, 20)
        if len(projects) < 3:
            proj_score -= 5
        if re.search(r"github\.com|live demo|deployment|vercel|netlify|heroku", proj_text):
            proj_score += 5
    else:
        proj_score = 65 if exp_level_l in ["internship", "fresher"] else 40

    proj_score = int(max(30, min(proj_score, 100)))
    section_scores["Projects"] = proj_score

    # ---------------- CERTIFICATIONS & HONORS SCORING ----------------
    certs = res.get("certifications", [])
    cert_score = 0
    cert_reasons = []

    if certs:
        cert_score = 80
        if len(certs) >= 3:
            cert_score = 100
        cert_reasons.append(f"Detected {len(certs)} certifications/honors.")
    else:
        cert_score = 0
        cert_reasons.append("No certifications or honors detected. Adding relevant certifications can boost credibility.")

    section_scores["Certifications"] = cert_score
    # This ensures the "Actionable Fixes" show up on your Dashboard
    res.setdefault("section_reasons", {})["Certifications"] = cert_reasons

    # ---------------- FORMAT SCORING ----------------
    lines = [l.strip() for l in text.split("\n") if l.strip()]
    wc = len(text.split())
    format_score = 100
    if wc < 250: format_score -= 20
    elif wc > 900: format_score -= 20
    bullet_count = sum(1 for l in lines if re.match(r"^[•\-*▪◦]", l))
    if bullet_count < 5: format_score -= 10
    expected_sections = {"education", "skills", "experience", "projects"}
    present_sections = {normalize_header(l) for l in lines if normalize_header(l) in expected_sections}
    missing_sections = expected_sections - present_sections
    format_score -= len(missing_sections) * 5
    long_lines = [l for l in lines if len(l.split()) > 35]
    if len(long_lines) > 5: format_score -= 10
    section_scores["Format"] = max(50, min(format_score, 100))

    res["section_scores"] = section_scores

    # ---------------- ATS SCORE ----------------
    if exp_level_l in ["internship", "fresher"]:
        ats_score = (
            0.35 * section_scores["Skills"] +
            0.25 * section_scores["Projects"] +
            0.15 * section_scores["Experience"] +
            0.10 * section_scores["Format"] +
            0.10 * section_scores["Certifications"] +
            0.05 * section_scores["Education"]
        )
    else:
        ats_score = (
            0.35 * section_scores["Skills"] +
            0.35 * section_scores["Experience"] +
            0.10 * section_scores["Projects"] +
            0.10 * section_scores["Certifications"] +
            0.05 * section_scores["Format"] +
            0.05 * section_scores["Education"]
        )

    res["ats_score"] = int(max(0, min(ats_score, 100)))

    # ---------------- ATS WARNINGS / FAIL ----------------
    fail_reasons = []
    warnings = []
    if exp_level_l not in ["internship", "fresher"] and not res.get("experience"):
        fail_reasons.append("Missing work experience for selected experience level")
    if section_scores.get("Skills", 0) < 35:
        fail_reasons.append("Very low skill match with job description")
    if section_scores.get("Skills", 0) < 50:
        warnings.append("Skill match is below optimal ATS threshold")
    if exp_level_l in ["internship", "fresher"] and not projects:
        warnings.append("Adding projects can significantly improve ATS score")
    if res.get("action_verbs_count", 0) < 5:
        warnings.append("Low usage of action verbs reduces impact of experience bullets")
    if section_scores.get("Format", 0) < 70:
        warnings.append("Resume format may reduce ATS readability")
    res["ats_status"] = "FAIL" if fail_reasons else "PASS"
    res["ats_fail_reasons"] = fail_reasons
    res["ats_warnings"] = warnings

    # ---------------- SUGGESTIONS ----------------
    rewrite_suggestions, general_suggestions = generate_suggestions(
        resume_data=res,
        job_description=job_description,
        job_title=job_title,
        exp_level=exp_level
    )
    res["suggestions"] = list(dict.fromkeys(general_suggestions + warnings))
    res["rewrite_suggestions"] = rewrite_suggestions

    res["full_response"] = dict(res)
    return res


# ---------------- SUGGESTIONS GENERATOR ----------------
def generate_suggestions(resume_data, job_description="", job_title="", exp_level="fresher"):
    suggestions = []
    rewrite_suggestions = []

    exp_level_l = exp_level.lower()
    experience = resume_data.get("experience", []) or []
    projects = resume_data.get("projects", []) or []
    skills = resume_data.get("skills", []) or []

    # EXPERIENCE
    if exp_level_l in ["internship", "fresher"]:
        if not experience:
            suggestions.append(
                "Experience section is optional for interns/freshers, but adding internships or relevant projects can improve ATS ranking."
            )
    else:
        if not experience:
            suggestions.append(
                "Add relevant work experience with strong action verbs and measurable impact."
            )

    # ACTION VERBS
    if resume_data.get("action_verbs_count", 0) < 5:
        rewrite_suggestions.append(
            "Begin each bullet point with strong action verbs (e.g., developed, implemented, optimized)."
        )

    # SKILLS
    missing_skills = resume_data.get("missing_skills", [])
    if missing_skills:
        for skill in missing_skills[:5]:
            rewrite_suggestions.append(
                f"Add '{skill}' in Skills or Experience to improve job description keyword matching."
            )

    if len(skills) < 6:
        suggestions.append(
            "Expand your technical skills section with relevant tools, frameworks, and technologies."
        )

    # METRICS / IMPACT
    numeric_entries = [
        l for l in experience
        if re.search(r"\d+%|\d+|[0-9]+k|[0-9]+m", l.lower())
    ]
    if experience and len(numeric_entries) < max(1, len(experience) // 2):
        rewrite_suggestions.append(
            "Add measurable results (numbers, percentages, scale) to your experience bullets."
        )

    # EDUCATION
    if not resume_data.get("education"):
        suggestions.append(
            "Include education details such as degree, institution, and graduation year."
        )

    # PROJECTS
    if not projects:
        suggestions.append(
            "Include academic or personal projects with clear outcomes and technologies used."
        )
    else:
        if len(projects) < 2:
            suggestions.append(
                "Adding more projects can strengthen your profile, especially for internships and fresher roles."
            )
        project_text = " ".join([f"{p['name']} {p['description']}" for p in projects]).lower() # Use the combined text
        if not re.search(r"github\.com|gitlab\.com|live demo|deployment|hosted|http|www", project_text):
            rewrite_suggestions.append(
                "Add GitHub or live demo links to projects to improve recruiter confidence."
            )

    # FORMAT / LENGTH
    raw_text = resume_data.get("raw_text", "")
    wc = len(raw_text.split())
    if wc < 250:
        suggestions.append(
            "Resume appears too short; adding relevant content improves ATS parsing accuracy."
        )
    elif wc > 900:
        suggestions.append(
            "Resume is too long; concise resumes perform better in ATS systems."
        )

    # DEDUPLICATION
    suggestions = list(dict.fromkeys(suggestions))
    rewrite_suggestions = list(dict.fromkeys(rewrite_suggestions))
    return rewrite_suggestions, suggestions
