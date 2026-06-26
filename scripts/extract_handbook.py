#!/usr/bin/env python3
"""Extract MIT Bengaluru UG Handbook 2026-27 PDF into structured JSON."""

import json
import re
import os
from pathlib import Path

import pdfplumber

PDF_PATH = Path(__file__).parent.parent / "MIT UG HAND BOOK 2026-27 BLR _ 23rd June 2026.pdf"
OUTPUT_DIR = Path(__file__).parent.parent / "src" / "data"

COURSE_CODE_RE = re.compile(
    r"^([A-Z]{2,4}\s*\d{4}[A-Z]?)\s+(.+?)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s*$"
)
COURSE_SYLLABUS_RE = re.compile(
    r"([A-Z]{2,4}\s*\d{4}[A-Z]?)\s*[:\-]?\s*(.+?)\s*\[\s*(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s*\]",
    re.MULTILINE,
)
COURSE_TABLE_RE = re.compile(
    r"^([A-Z]{2,4}\s*\d{4}[A-Z]?)\s+(.+?)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s*$",
    re.MULTILINE,
)
FACULTY_RE = re.compile(
    r"^(Dr\.?|Prof\.?|Mr\.?|Ms\.?|Mrs\.?)\s+(.+?)\s+(Professor|Associate Professor|Assistant Professor|Adjunct Professor|Visiting Professor|Director|Joint Director|Dean|Associate Dean)",
    re.I,
)


def extract_pages():
    pages = []
    with pdfplumber.open(PDF_PATH) as pdf:
        for i, page in enumerate(pdf.pages):
            pages.append({"page": i + 1, "text": page.extract_text() or ""})
    return pages


def build_metadata():
    return {
        "title": "MIT Bengaluru UG Academic Handbook",
        "program": "B.Tech.",
        "academicYear": "2026-27",
        "institution": {
            "name": "Manipal Institute of Technology Bengaluru",
            "parent": "Manipal Academy of Higher Education (MAHE)",
            "website": "https://www.manipal.edu/mitblr",
            "vision": "Excellence in Technical Education through Research, Innovation and Teamwork",
        },
        "publishedDate": "2026-06-23",
        "totalPages": 155,
    }


def build_table_of_contents():
    return [
        {"id": "academic-regulations", "title": "Academic Regulations", "page": 1},
        {
            "id": "digital-learning",
            "title": "Digital Learning & Student Academic Engagement Platforms",
            "page": 7,
        },
        {
            "id": "schools",
            "title": "Schools",
            "children": [
                {
                    "id": "sobshm",
                    "title": "School of Basic Sciences, Humanities and Management",
                    "page": 8,
                },
                {
                    "id": "soce",
                    "title": "School of Computer Science & Engineering",
                    "page": 22,
                },
                {
                    "id": "soee",
                    "title": "School of Electrical Engineering",
                    "page": 50,
                },
                {"id": "open-electives", "title": "List of Open Elective", "page": 148},
                {"id": "minor-specialization", "title": "Minor Specialization", "page": 115},
            ],
        },
        {"id": "exam-guidelines", "title": "Exam Guidelines", "page": 149},
        {"id": "key-contacts", "title": "Key Contacts & Support Services", "page": 153},
    ]


def build_leadership():
    return {
        "mahe": [
            {"name": "Dr Ramdas M Pai", "role": "Chancellor"},
            {"name": "Dr Ranjan R Pai", "role": "President"},
            {"name": "Dr H S Ballal", "role": "Pro Chancellor"},
            {"name": "Dr Sharath Rao", "role": "Vice Chancellor"},
            {
                "name": "Dr. Karunakar A. Kotegar",
                "role": "Pro Vice Chancellor (Technology & Science)",
            },
            {"name": "Dr Madhu Veeraraghavan", "role": "Pro Vice Chancellor MAHE-Bengaluru"},
            {"name": "Dr Dilip G Naik", "role": "Pro Vice Chancellor (MLHS), MAHE Manipal"},
            {"name": "Dr Anand Venugopal", "role": "Chief Operating Officer"},
            {"name": "Dr P Giridhar Kini", "role": "Registrar"},
            {"name": "Dr Vinod V Thomas", "role": "Registrar Evaluation"},
        ],
        "mitBengaluru": [
            {
                "name": "Dr Iven Jose",
                "role": "Director",
                "email": "director.mitblr@manipal.edu",
                "phone": "080 24494126",
            },
            {
                "name": "Dr Prema K V",
                "role": "Joint Director",
                "email": "jd.mitblr@manipal.edu",
                "phone": "080 24494159",
            },
        ],
    }


def build_academic_regulations(pages):
    """Parse academic regulations from pages 7-12."""
    text = "\n".join(p["text"] for p in pages[6:12])

    sections = []

    def add_section(num, title, content_lines):
        sections.append({"number": num, "title": title, "content": "\n".join(content_lines).strip()})

    # Structured key facts extracted from regulations
    grade_scale = [
        {"grade": "A+", "gradePoints": 10},
        {"grade": "A", "gradePoints": 9},
        {"grade": "B", "gradePoints": 8},
        {"grade": "C", "gradePoints": 7},
        {"grade": "D", "gradePoints": 6},
        {"grade": "E", "gradePoints": 5},
        {"grade": "AP", "gradePoints": 0, "description": "Audit Pass"},
        {"grade": "S", "gradePoints": 0, "description": "Satisfactory"},
        {"grade": "F/I/DT/NS", "gradePoints": 0, "description": "Failure/Incomplete/Attendance shortage/Not Satisfactory"},
    ]

    school_codes = [
        {"code": "CCS", "name": "Civil and Chemical Engineering School"},
        {"code": "CES", "name": "Computer Engineering School"},
        {"code": "EES", "name": "Electrical Engineering School"},
        {"code": "MES", "name": "Mechanical Engineering School"},
        {"code": "SMS", "name": "Science, Humanities and Management School"},
        {"code": "IOE", "name": "Institute Open Elective"},
    ]

    btech_programs = [
        "B.Tech in Computer Science & Engineering",
        "B.Tech in Computer Science and Financial Technology",
        "B.Tech in Electronics & Communication Engineering",
        "B.Tech in Electronics Engineering",
        "B.Tech in Mathematics and Computing",
        "B.Tech in Robotics and Artificial Intelligence",
    ]

    dual_degree_programs = [
        "B.Tech Computer Science & Engineering (Dual Degree) with the University of Auckland",
        "B.Tech & MBA (Dual Degree) with TAPMI, BLR - MAHE",
    ]

    cse_specializations = [
        "Artificial Intelligence and Machine Learning",
        "Computer Networks and IoT",
        "Data Science",
        "Software Engineering",
        "Gamification & Digital Twinning",
        "Robotics & Artificial Intelligence",
        "Cyber Security",
        "VLSI Design and Technology",
        "Quantum Computing",
    ]

    ee_specializations = [
        "VLSI Design and Technology",
        "Instrumentation Engineering",
    ]

    promotion_credits = [
        {"semester": 5, "minCredits": 68, "afterSemester": 4},
        {"semester": 7, "minCredits": 110, "afterSemester": 6},
    ]

    return {
        "sections": sections,
        "gradeScale": grade_scale,
        "schoolCodes": school_codes,
        "programs": {
            "btech": btech_programs,
            "dualDegree": dual_degree_programs,
        },
        "specializations": {
            "computerScience": {
                "optInSemester": 3,
                "allotmentBasis": "CGPA at end of 2nd year",
                "options": cse_specializations,
            },
            "electronicsEngineering": {
                "optInSemester": 2,
                "allotmentBasis": "CGPA at end of 1st year",
                "options": ee_specializations,
            },
        },
        "degreeRequirements": {
            "totalCredits": 160,
            "cgpaComputationCredits": 148,
            "minCgpaForGraduation": 5.0,
            "maxCgpa": 10.0,
            "excludedFromCgpa": [
                "Universal Human Values and Professional Ethics",
                "Human Rights and Constitution",
                "Open electives",
                "Industrial training",
            ],
            "cgpaToMarksFormula": "CGPA * 10.00",
        },
        "promotionCredits": promotion_credits,
        "attendance": {"minimumPercent": 75},
        "assessment": {
            "theory": {"inSemester": 50, "endSemester": 50},
            "laboratory": {"inSemester": 60, "endSemester": 40},
            "endSemesterMinimumPercent": 35,
        },
        "honours": {
            "optInCgpa": 8.0,
            "maintainCgpa": 8.5,
            "totalCredits": 180,
            "additionalCredits": 20,
        },
        "minorSpecialization": {
            "creditsRequired": 20,
            "mentionedOnTranscript": True,
        },
        "branchChange": {
            "allowedFromSemester": 3,
            "basis": "CGPA after 2nd semester",
            "requiresPassAllFirstYear": True,
            "mutualChangeAllowed": False,
        },
        "rawTextPages": [7, 8, 9, 10, 11, 12],
    }


def build_digital_learning():
    return {
        "platforms": [
            {
                "id": "lms",
                "name": "LMS (Brightspace)",
                "url": "https://lighthouse.manipal.edu/d2l/login",
                "description": "Course handouts, lecture slides, assignments, quizzes, and digital resources.",
            },
            {
                "id": "lecture-capture",
                "name": "Lecture Capture Solution – Impartus",
                "description": "Automatic recording and distribution of classroom lectures. Available for first two years.",
            },
            {
                "id": "epad",
                "name": "Paperless Digital EPAD Exams",
                "description": "Eco-friendly paperless internal and end-semester examinations on custom-built devices.",
                "since": "September 2016",
            },
            {
                "id": "slcm",
                "name": "SLCM (Student Life Cycle Management)",
                "url": "https://maheslcm.manipal.edu/login/",
                "description": "Student/parent portal for academics, marks, attendance, and dues.",
            },
        ],
        "slcmFeatures": [
            {"number": 1, "feature": "Viewing Class Timetable"},
            {"number": 2, "feature": "Attendance reports of the theory and labs"},
            {"number": 3, "feature": "Internal Marks reports and End semester Results"},
            {"number": 4, "feature": "Total Credits earned by the student"},
            {"number": 5, "feature": "Re-Registration for backlog subjects"},
            {
                "number": 6,
                "feature": "Various Applications/certificates (NOC/Bonafide/Transcripts etc.)",
                "studentOnly": True,
            },
            {"number": 7, "feature": "Finance Payment and details"},
            {
                "number": 8,
                "feature": "Scholarship Information for individual student",
                "studentOnly": True,
            },
            {
                "number": 9,
                "feature": "Programme and Open Elective selection",
                "studentOnly": True,
            },
            {"number": 10, "feature": "Mentor Details"},
            {
                "number": 11,
                "feature": "University/Institutional Announcements and Notifications",
                "studentOnly": True,
            },
        ],
    }


def parse_curriculum_courses(text_block):
    """Parse course rows from curriculum table text (handles two-column semester layout)."""
    courses = []
    seen = set()

    def add_course(code, name, l, t, p, c):
        code = code.replace(" ", "")
        if code in seen:
            return
        seen.add(code)
        courses.append({
            "code": code,
            "name": normalize_course_name(name),
            "lecture": int(l),
            "tutorial": int(t),
            "practical": int(p),
            "credits": int(c),
        })

    # Two courses per line: CODE NAME L T P C CODE NAME L T P C
    two_col = re.compile(
        r"([A-Z]{2,4}\s*\d{4}[A-Z]?)\s+(.+?)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)"
        r"\s+([A-Z]{2,4}\s*\d{4}[A-Z]?)\s+(.+?)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)"
    )
    for line in text_block.split("\n"):
        line = line.strip()
        m2 = two_col.match(line)
        if m2:
            add_course(m2.group(1), m2.group(2), m2.group(3), m2.group(4), m2.group(5), m2.group(6))
            add_course(m2.group(7), m2.group(8), m2.group(9), m2.group(10), m2.group(11), m2.group(12))
            continue
        m = COURSE_CODE_RE.match(line)
        if m:
            add_course(m.group(1), m.group(2), m.group(3), m.group(4), m.group(5), m.group(6))

    return courses


def normalize_course_name(name):
    name = re.sub(r"\s+", " ", name).strip()
    name = re.sub(r"\s*\[.*$", "", name)
    return name


def extract_courses_from_pages(pages, start_page, end_page):
    """Extract all course syllabus entries from page range."""
    courses = {}
    full_text = "\n".join(p["text"] for p in pages if start_page <= p["page"] <= end_page)

    # Syllabus entries with [L T P C] notation
    for m in COURSE_SYLLABUS_RE.finditer(full_text):
        code = m.group(1).replace(" ", "")
        name = normalize_course_name(m.group(2))
        l, t, p, c = int(m.group(3)), int(m.group(4)), int(m.group(5)), int(m.group(6))
        end = m.end()
        next_m = COURSE_SYLLABUS_RE.search(full_text, end)
        body_end = next_m.start() if next_m else min(end + 2500, len(full_text))
        syllabus = re.sub(r"\s+", " ", full_text[end:body_end]).strip()
        syllabus = re.sub(r"^References:.*", "", syllabus, flags=re.I).strip()
        entry = {
            "code": code,
            "name": name,
            "lecture": l,
            "tutorial": t,
            "practical": p,
            "credits": c,
            "syllabus": syllabus[:2000] if len(syllabus) > 30 else None,
        }
        if code not in courses or (entry["syllabus"] and len(entry["syllabus"]) > len(courses[code].get("syllabus") or "")):
            courses[code] = entry

    # Curriculum table rows (no brackets)
    for m in COURSE_TABLE_RE.finditer(full_text):
        code = m.group(1).replace(" ", "")
        if code in courses:
            continue
        name = normalize_course_name(m.group(2))
        courses[code] = {
            "code": code,
            "name": name,
            "lecture": int(m.group(3)),
            "tutorial": int(m.group(4)),
            "practical": int(m.group(5)),
            "credits": int(m.group(6)),
            "syllabus": None,
        }

    return sorted(courses.values(), key=lambda x: x["code"])


def build_open_electives(pages):
    """Parse open electives from page 148."""
    text = pages[147]["text"] if len(pages) > 147 else ""
    electives = []
    # Pattern: Course Name CODE School
    lines = text.split("\n")
    for line in lines:
        m = re.match(r"^(.+?)\s+([A-Z]{2,4}[_\s]?\d{4,5}(?:\.\d+)?)\s+(SoCE|SoEE|SoCE,\s*SoEE)$", line.strip())
        if m:
            electives.append({
                "name": m.group(1).strip(),
                "code": m.group(2).replace(" ", "_"),
                "offeredTo": [s.strip() for s in m.group(3).replace("SoCE", "School of Computer Engineering").replace("SoEE", "School of Electrical Engineering").split(",")],
            })
    # Fallback manual list from page 148
    if not electives:
        raw_entries = [
            ("Autonomous Mobility Systems", "COE_3201", ["SoCE"]),
            ("Agile Software Development for Engineers", "IT_4308", ["SoEE"]),
            ("The Science of Chess: Linking Cognition, Psychology, and Strategy", "HUM_3266", ["SoCE", "SoEE"]),
            ("Spanish language", "HUM_3265", ["SoCE", "SoEE"]),
            ("Scientific Fitness and Wellness", "HUM_3264", ["SoCE", "SoEE"]),
            ("Remote Sensing & Geographical Information System", "CIV_3201", ["SoCE", "SoEE"]),
            ("Leadership and Team Dynamics through Sports", "HUM_3263", ["SoCE", "SoEE"]),
            ("Japanese Language", "HUM_3262", ["SoCE", "SoEE"]),
            ("German language", "HUM_3261", ["SoCE", "SoEE"]),
            ("Social Networks and Analysis", "CSE_4074", ["SoCE", "SoEE"]),
            ("National Cadet Corps", "NCC0001", ["SoCE", "SoEE"]),
            ("Design Thinking: Invisible Systems, Intentional Worlds", "SMAE2305.1", ["SoCE", "SoEE"]),
            ("National Service scheme", "IPE_4304", ["SoCE", "SoEE"]),
            ("Social Networks", "CSE_4204", ["SoEE"]),
            ("Nanotechnology and Applications", "PHY_4345", ["SoCE", "SoEE"]),
            ("Introduction To Extended Reality Application Development & Digital Twins", "IT_4325", ["SoEE"]),
            ("Introduction to Communication Systems", "ECE_4313", ["SoCE"]),
            ("Industrial Nanotechnology", "PHY_4344", ["SoCE", "SoEE"]),
            ("Technology in Public Policy", "BPA_1208", ["SoCE", "SoEE"]),
            ("Introduction to Creative Writing", "HUM_4343", ["SoCE", "SoEE"]),
            ("Design Thinking", "HUM_4342", ["SoCE", "SoEE"]),
            ("Autonomous Mobility-2", "COE_3202", ["SoCE", "SoEE"]),
            ("Algorithmic Graph Theory", "MAT_4341", ["SoCE", "SoEE"]),
        ]
        for name, code, schools in raw_entries:
            electives.append({"name": name, "code": code, "offeredTo": schools})
    return electives


def build_minor_specializations():
    return {
        "requirements": {
            "credits": 20,
            "mentionedOnTranscript": True,
            "miniProjectCode": "4199",
            "miniProjectCredits": 8,
        },
        "schoolLevel": [
            {
                "school": "School of Electrical Engineering",
                "minors": [
                    {
                        "name": "Control Systems",
                        "courses": [
                            "EEI 4301: Nonlinear control theory",
                            "EEI 4302: Digital Control Systems",
                            "EEI 4303: System Identification",
                            "EEI 4304: Robust Control",
                        ],
                    }
                ],
            },
            {
                "school": "School of Basic Sciences, Humanities and Management",
                "minors": [
                    {
                        "name": "Optimization and Decision Sciences",
                        "courses": ["SMM 4301: Linear Optimization"],
                    }
                ],
            },
        ],
        "cseSpecializations": [
            {
                "name": "Artificial Intelligence and Machine Learning",
                "courses": ["CEO 3101", "CEO 3102", "CEO 3103", "CEO 3201", "CEO 3202"],
            },
            {"name": "Networks and IoT", "courses": ["CEO 3104", "CEO 3105", "CEO 3106", "CEO 3204", "CEO 3205"]},
            {"name": "Data Science", "courses": ["CEO 3108", "CEO 3109", "CEO 3110", "CEO 3207", "CEO 3208"]},
            {"name": "Software Engineering", "courses": ["CEO 3112", "CEO 3113", "CEO 3114", "CEO 3209", "CEO 3210"]},
            {"name": "Cyber Security", "courses": ["CEO 3116", "CEO 3117", "CEO 3118", "CEO 3212", "CEO 3213"]},
            {"name": "Quantum Computing", "courses": ["CEO 3120", "CEO 3121", "CEO 3122", "CEO 3215", "CEO 3216"]},
            {
                "name": "Gamification and Digital Twinning",
                "courses": ["CEO 3124", "CEO 3125", "CEO 3126", "CEO 3218", "CEO 3219"],
            },
            {
                "name": "Robotics and Artificial Intelligence",
                "courses": ["CEO 3128", "CEO 3129", "CEO 3130", "CEO 3220", "CEO 3221"],
            },
            {"name": "VLSI Design and Technology", "courses": ["CEO 3222", "CEO 3223", "CEO 3224", "CEO 3225", "CEO 3226"]},
        ],
        "programElectives": {
            "cse": [
                "CEP 4401", "CEP 4402", "CEP 4403", "CEP 4404", "CEP 4405", "CEP 4406",
                "CEP 4407", "CEP 4408", "CEP 4409", "CEP 4410", "CEP 4411", "CEP 4412",
                "CEP 4413", "CEP 4414", "CEP 4415", "CEP 4416", "CEP 4417", "CEP 4418",
                "CEP 4419", "CEP 4420", "CEP 4421", "CEP 4422", "CEP 4423", "CEP 4424",
            ],
            "ee": [
                "EEP 4411", "EEP 4412", "EEP 4414", "EIP 4401", "EIP 4402", "EIP 4403",
                "EIP 4404", "EIP 4405", "EIP 4406", "EYP 4402", "EYP 4403", "EYP 4404",
                "EYP 4405", "EYP 4406",
            ],
        },
    }


def build_exam_guidelines(pages):
    text = "\n".join(p["text"] for p in pages if 148 <= p["page"] <= 152)
    return {
        "endSemester": {
            "title": "End Semester Examination Guidelines",
            "rules": [
                "Arrive at examination venue at least 15 minutes before start time",
                "Occupy allocated seat as per seating plan",
                "Not permitted to enter hall after commencement of examination",
                "Not permitted to leave during first 30 minutes",
                "Use only blue or black ink",
                "Carry University ID card and Admit card",
                "No books, notes, electronic devices, smart watches, or programmable calculators allowed",
                "Report EPAD issues immediately to invigilator",
                "Write EPAD number and sign attendance sheet",
            ],
        },
        "midterm": {
            "title": "Midterm Examination Guidelines",
            "duration": "1 hour 30 minutes",
            "maxMarks": 30,
            "device": "EPAD",
            "rules": [
                "Write EPAD number and sign attendance sheet",
                "Carry identity cards",
                "Report EPAD issues to invigilator immediately",
                "Missed midterm requires cover letter to Exam Section AB4 - 6th Floor",
                "Signed cover letter mandatory for Re-Midterm exams",
                "No exams beyond Re-Midterm Exam",
            ],
        },
        "malpractice": {
            "title": "Malpractice Guidelines",
            "acts": [
                "Carrying books, notes, papers, or smart gadgets into examination hall",
                "Receiving or giving assistance to other examinees",
                "Copying from papers, books, or notes",
                "Written matter on person relevant to examination",
                "Disclosing identity in answer script",
                "Using obscene language or offering inducements to valuers",
                "Destroying evidence of malpractice",
            ],
            "tables": ["Table 1: Malpractice Guidelines for End Semester Examination", "Table 2: Midterm Examination Malpractice Guidelines"],
        },
        "rawTextPages": [149, 150, 151, 152],
    }


def build_key_contacts():
    return [
        {"slNo": 1, "office": "Hostel", "contactPerson": "Mr Sachin Poojary", "email": "hostels.maheblr@manipal.edu", "phone": "+91 8904178490"},
        {"slNo": 1, "office": "Hostel Related information", "phone": "8024494199"},
        {"slNo": 2, "office": "Admission", "email": "admissions.maheblr@manipal.edu", "phone": "7411747070"},
        {"slNo": 3, "office": "Parents Helpline Number (24/7)", "phone": "9900034777"},
        {"slNo": 3, "office": "School Dean Office - School of Computer Engineering", "email": "officesoce.mitblr@manipal.edu", "phone": "080-24497058"},
        {"slNo": 3, "office": "School Dean Office - School of Electrical Engineering", "email": "ece.mitblr@manipal.edu", "phone": "080-24497134"},
        {"slNo": 3, "office": "School Dean Office - School of Basic Sciences, Humanities and Management", "email": "officesobshm.mitblr@manipal.edu", "phone": "080-24494175"},
        {"slNo": 4, "office": "Academic Office", "contactPerson": "Dr T Gopalakrishnan (Associate Director - Academics)", "email": "academics.mitblr@manipal.edu", "phone": "080-24497189"},
        {"slNo": 5, "office": "Academic Office - General Queries/Bonafide/NOC/Certificate/Transcripts", "email": "academics.mitblr@manipal.edu", "phone": "080-24497121"},
        {"slNo": 6, "office": "SLCM", "email": "slcm.mitblr@manipal.edu", "phone": "080-2444113"},
        {"slNo": 7, "office": "Examination Section", "contactPerson": "Dr Shrirang Ambaji Kulkarni (Associate Director - Academics)", "email": "exams.mitblr@manipal.edu", "phone": "080-24497268"},
        {"slNo": 8, "office": "Email/IT Support", "email": "itsupport.blr@manipal.edu"},
        {"slNo": 9, "office": "Transport Office", "contactPerson": "Mr Srinivas & Mr. Prashanth", "email": "transport.maheblr@manipal.edu", "phone": "080-24497047"},
        {"slNo": 10, "office": "Student Finance", "contactPerson": "Mr Mohammed Muzammil & Mr Narayana Raju", "email": "sfin.maheblr@manipal.edu", "phone": "080-24497209 / 080-24497165"},
        {"slNo": 11, "office": "Medical facility", "contactPerson": "On Duty Medical Officer", "email": "mahe.bengaluru@manipalhospitals.com", "phone": "6364685635"},
        {"slNo": 12, "office": "Student Welfare", "contactPerson": "Dr Sumana Vishnu", "phone": "080-24497053"},
        {"slNo": 13, "office": "Office of International Relations", "contactPerson": "Dr Himakshi Mishra", "email": "intl.mitblr@manipal.edu"},
        {"slNo": 14, "office": "Students Counselling - Office of Student Affairs", "contactPerson": "Dr Devisha Sasidevan", "email": "dsa.maheblr@manipal.edu", "phone": "080-24497187"},
        {"slNo": 15, "office": "Placement and Internships", "contactPerson": "Ms Swetha S", "email": "placement.mitblr@manipal.edu"},
        {"slNo": 16, "office": "Student Research (UG/PG)", "contactPerson": "Dr Hareesh K", "email": "research.mitblr@manipal.edu", "phone": "080-24497292"},
        {"slNo": 17, "office": "Major Student Projects", "contactPerson": "Dr Manasa K", "email": "development.mitblr@manipal.edu", "phone": "080-24497088"},
        {"slNo": 18, "office": "Sports", "contactPerson": "Dr Arun Kumar T Yadav", "email": "arunkumar.yadav@manipal.edu"},
        {"slNo": 19, "office": "Help Desk AB4 Block Reception", "phone": "080-24494141"},
    ]


def build_schools(pages):
    sobshm_courses = extract_courses_from_pages(pages, 14, 28)
    soce_courses = extract_courses_from_pages(pages, 29, 69)
    soee_courses = extract_courses_from_pages(pages, 70, 147)

    return [
        {
            "id": "sobshm",
            "code": "SMS",
            "name": "School of Basic Sciences, Humanities and Management",
            "shortName": "SOBSHM",
            "pageStart": 14,
            "description": "Interdisciplinary academic environment integrating Physics, Chemistry, Mathematics, Humanities and Management.",
            "firstYearCurricula": [
                {
                    "name": "Common to all core branches - Physics Cycle",
                    "year": 2026,
                    "semesters": {"1": "first", "2": "second"},
                },
                {
                    "name": "Common to all CS branches - Physics Cycle",
                    "year": 2026,
                    "semesters": {"1": "first", "2": "second"},
                },
            ],
            "courses": sobshm_courses,
        },
        {
            "id": "soce",
            "code": "CES",
            "name": "School of Computer Science & Engineering",
            "shortName": "SOCE",
            "pageStart": 29,
            "programs": [
                "B.Tech in Computer Science & Engineering",
                "B.Tech in Computer Science and Financial Technology",
                "B.Tech in Mathematics and Computing",
            ],
            "courses": soce_courses,
        },
        {
            "id": "soee",
            "code": "EES",
            "name": "School of Electrical Engineering",
            "shortName": "SOEE",
            "pageStart": 70,
            "programs": [
                "B.Tech in Electronics & Communication Engineering",
                "B.Tech in Electronics Engineering",
                "B.Tech in Robotics and Artificial Intelligence",
            ],
            "courses": soee_courses,
        },
    ]


def build_curricula(pages):
    """Extract structured curriculum tables from key program pages."""
    curricula = []

    def parse_semester_block(text, program, branch_group=None):
        semesters = {}
        sem_patterns = [
            ("FIRST SEMESTER", "1"),
            ("SECOND SEMESTER", "2"),
            ("THIRD SEMESTER", "3"),
            ("FOURTH SEMESTER", "4"),
            ("FIFTH SEMESTER", "5"),
            ("SIXTH SEMESTER", "6"),
            ("SEVENTH SEMESTER", "7"),
            ("EIGHTH SEMESTER", "8"),
        ]
        for sem_label, sem_num in sem_patterns:
            if sem_label in text:
                idx = text.index(sem_label)
                end = len(text)
                for other_label, _ in sem_patterns:
                    if other_label != sem_label and other_label in text[idx + len(sem_label):]:
                        next_idx = text.index(other_label, idx + len(sem_label))
                        end = min(end, next_idx)
                block = text[idx:end]
                courses = parse_curriculum_courses(block)
                if courses:
                    semesters[sem_num] = {"label": sem_label.title(), "courses": courses}
        if semesters:
            entry = {"program": program, "semesters": semesters}
            if branch_group:
                entry["branchGroup"] = branch_group
            curricula.append(entry)

    program_pages = [
        (15, "First Year B.Tech (Core Branches) - Physics Cycle", "Physics Cycle"),
        (16, "First Year B.Tech (Core Branches) - Chemistry Cycle", "Chemistry Cycle"),
        (22, "First Year B.Tech (CS Branches) - Physics Cycle", "Physics Cycle"),
        (23, "First Year B.Tech (CS Branches) - Chemistry Cycle", "Chemistry Cycle"),
        (30, "B.Tech Computer Science & Engineering", None),
        (57, "B.Tech Computer Science & Financial Technology", None),
        (68, "B.Tech Mathematics and Computing", None),
        (82, "B.Tech Electronics & Communication Engineering", None),
        (98, "B.Tech Electronics Engineering - VLSI", "VLSI Design and Technology"),
        (114, "B.Tech Electronics Engineering - Instrumentation", "Instrumentation Engineering"),
        (127, "B.Tech Robotics and Artificial Intelligence", None),
    ]

    for page_num, program, group in program_pages:
        if page_num <= len(pages):
            text = pages[page_num - 1]["text"]
            if text.strip():
                parse_semester_block(text, program, group)

    return curricula


def main():
    print("Extracting handbook from PDF...")
    pages = extract_pages()
    print(f"  Read {len(pages)} pages")

    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

    handbook = {
        "metadata": build_metadata(),
        "tableOfContents": build_table_of_contents(),
        "leadership": build_leadership(),
        "academicRegulations": build_academic_regulations(pages),
        "digitalLearning": build_digital_learning(),
        "schools": build_schools(pages),
        "curricula": build_curricula(pages),
        "openElectives": build_open_electives(pages),
        "minorSpecializations": build_minor_specializations(),
        "examGuidelines": build_exam_guidelines(pages),
        "keyContacts": build_key_contacts(),
    }

    # Write main handbook JSON
    main_path = OUTPUT_DIR / "handbook.json"
    with open(main_path, "w", encoding="utf-8") as f:
        json.dump(handbook, f, indent=2, ensure_ascii=False)
    print(f"  Wrote {main_path}")

    # Write modular files for large sections
    for key in ["schools", "openElectives", "minorSpecializations", "keyContacts", "academicRegulations", "curricula"]:
        mod_path = OUTPUT_DIR / f"{key}.json"
        with open(mod_path, "w", encoding="utf-8") as f:
            json.dump(handbook[key], f, indent=2, ensure_ascii=False)
        print(f"  Wrote {mod_path}")

    # Stats
    total_courses = sum(len(s.get("courses", [])) for s in handbook["schools"])
    print(f"\nExtraction complete:")
    print(f"  Schools: {len(handbook['schools'])}")
    print(f"  Courses extracted: {total_courses}")
    print(f"  Open electives: {len(handbook['openElectives'])}")
    print(f"  Key contacts: {len(handbook['keyContacts'])}")


if __name__ == "__main__":
    main()
