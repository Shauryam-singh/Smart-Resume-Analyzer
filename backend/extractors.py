import pdfplumber
import docx
import re

# ================= SECTION HEADERS (ATS SAFE) =================
SECTION_ALIASES = {
    "summary": [
        "summary", "profile", "objective", "about me"
    ],
    "skills": [
        "skills", "technical skills", "technologies",
        "tools", "tech stack"
    ],
    "experience": [
        "experience", "work experience", "professional experience",
        "employment", "internship", "internships"
    ],
    "projects": [
        "projects", "academic projects", "personal projects"
    ],
    "education": [
        "education", "academics", "qualifications"
    ],
    "certifications": [
        "certifications", "certificates", "courses", "honors", "awards", "achievements"
    ],
}

# ================= FILE TEXT EXTRACTION =================
def extract_text(file):
    text = ""
    if file.filename.lower().endswith(".pdf"):
        with pdfplumber.open(file) as pdf:
            for page in pdf.pages:
                page_text = page.extract_text()
                if page_text:
                    text += page_text + "\n"
    elif file.filename.lower().endswith((".doc", ".docx")):
        doc = docx.Document(file)
        text = "\n".join(p.text for p in doc.paragraphs)
    return clean_text(text)

def clean_text(text):
    text = text.replace("\r", "\n")
    text = re.sub(r"[ \t]+", " ", text)
    text = re.sub(r"\n{2,}", "\n", text)
    return text.strip()

# ================= CONTACT INFO =================
def extract_email(text):
    match = re.search(r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}", text)
    return match.group(0) if match else None

def extract_phone(text):
    match = re.search(r"(\+?\d{1,3}[- ]?)?\d{10}", text)
    return match.group(0) if match else None

# ================= SMART SECTION SPLITTER =================
def normalize_header(line):
    line = line.lower().strip()
    line = re.sub(r"[:\-–—]+$", "", line)
    line = re.sub(r"[^a-z ]", "", line)
    return line.strip()

def split_sections(text):
    sections = {k: [] for k in SECTION_ALIASES}
    current_section = None
    lines = [l.strip() for l in text.split("\n") if l.strip()]

    for line in lines:
        norm = normalize_header(line)
        matched_section = None
        for section, aliases in SECTION_ALIASES.items():
            if norm in aliases:
                matched_section = section
                break
        if matched_section:
            current_section = matched_section
            continue
        if current_section:
            sections[current_section].append(line)

    return sections

# ================= SECTION EXTRACTORS =================
def extract_education(text):
    sections = split_sections(text)
    return sections.get("education", [])

def extract_experience(text):
    sections = split_sections(text)
    exp_lines = sections.get("experience", [])

    # REMOVE EDUCATION-LIKE LINES FROM EXPERIENCE
    filtered = [
        l for l in exp_lines
        if not re.search(
            r"(b\.tech|bachelor|master|university|college|gpa|cgpa|school)",
            l.lower()
        )
    ]

    return filtered

CSE_TECH_KEYWORDS = [
    "python", "java", "c", "c++", "javascript", "react", "node", "django",
    "flask", "sql", "mongodb", "html", "css", "git", "docker", "aws",
    "rest api", "graphql", "tensorflow", "pytorch", "kubernetes", "typescript", "scikit-learn"
]

IGNORE_LINES = {"suggestions.", "etc.", "n/a"}

def extract_projects(text):
    sections = split_sections(text)
    project_lines = sections.get("projects", [])

    projects = []
    current_project = None

    for i, line in enumerate(project_lines):
        line = line.strip()
        if not line or line.lower() in IGNORE_LINES:
            continue

        # Heuristic: new project title if line has "Link" or month-year
        if "link" in line.lower() or re.search(r"[A-Za-z]{3}\s'\d{2}", line):
            if current_project:
                projects.append(current_project)
            current_project = {"name": line, "description": "", "technologies": []}
        else:
            # Only append lines that are not single-word techs or repeated irrelevant lines
            if current_project:
                if line.lower() not in CSE_TECH_KEYWORDS and len(line.split()) < 2:
                    continue
                if current_project["description"]:
                    current_project["description"] += " " + line
                else:
                    current_project["description"] = line

    # Append last project
    if current_project:
        projects.append(current_project)

    # Extract technologies from description
    for proj in projects:
        tech_found = []
        desc_lower = proj["description"].lower()
        for tech in CSE_TECH_KEYWORDS:
            if tech in desc_lower:
                tech_found.append(tech)
        proj["technologies"] = sorted(set(tech_found))

    return projects

# ================= SKILLS EXTRACTION =================
def extract_skills(text, skill_bank):
    """
    ATS-grade skill extraction for CSE:
    - Searches skills section, experience, projects
    - Full resume fallback
    - Case-insensitive
    """
    sections = split_sections(text)

    searchable_text = " ".join(
        sections.get("skills", []) +
        sections.get("experience", []) +
        sections.get("projects", [])
    ).lower()

    if not searchable_text.strip():
        searchable_text = text.lower()

    found = set()
    for skill in skill_bank:
        skill_l = skill.lower()
        # Match exact skill word or tech stack keyword
        if re.search(rf"\b{re.escape(skill_l)}\b", searchable_text):
            found.add(skill_l)

    return sorted(found)

# ================= CSE-SPECIFIC SKILLS (FALLBACK) =================
CSE_FALLBACK_SKILLS = [
    "python", "java", "c", "c++", "javascript", "react", "node", "django", "flask",
    "sql", "mongodb", "html", "css", "git", "docker", "aws", "rest api", "graphql",
    "linux", "tensorflow", "pytorch", "kubernetes"
]

def extract_cse_skills(text, role_skills=None):
    """
    Combine role-specific and fallback CSE skills
    """
    skill_bank = set(CSE_FALLBACK_SKILLS)
    if role_skills:
        skill_bank |= set(role_skills)
    return extract_skills(text, skill_bank)

def extract_certs(text):
    sections = split_sections(text)
    return sections.get("certifications", [])