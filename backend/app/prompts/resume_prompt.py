RESUME_GENERATION_PROMPT = """
Generate a professional, ATS-friendly resume in clean, well-formatted text based on the following information:

**Personal Information:**
- Name: {name}
- Email: {email}
- Phone: {phone}
- Location: {location}
- Target Job Role: {jobRole}

**Skills:**
{skills}

**Professional Experience:**
{experience}

**Projects:**
{projects}

**Education:**
{education}

**Certifications:**
{certifications}

**FORMATTING REQUIREMENTS:**
1. Use clear section headers in UPPERCASE (e.g., PROFESSIONAL SUMMARY, SKILLS, EXPERIENCE)
2. Add a horizontal line (using dashes: --------) after each section header
3. Use simple, clean formatting - NO tables, columns, or complex layouts
4. Use standard fonts and avoid special characters
5. Use bullet points (•) for lists
6. Keep consistent spacing between sections
7. Start with a brief PROFESSIONAL SUMMARY (2-3 lines) tailored to the {jobRole} role
8. Format dates consistently (e.g., Month Year - Month Year)
9. Use action verbs for experience and project descriptions
10. Ensure all contact information is at the top

**ATS OPTIMIZATION:**
- Use standard section names that ATS systems recognize
- Include relevant keywords from the job role throughout
- Avoid headers, footers, images, or graphics
- Use standard bullet points
- Keep formatting simple and consistent

Generate the complete resume now in plain text format.
"""
