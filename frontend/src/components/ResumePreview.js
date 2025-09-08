import React, { useState } from 'react';
import ResumeDetails from './ResumeDetails';

const sample = {
  "name": "Pradeep M",
  "email": "pradeep.m.developer@gmail.com",
  "phone": "+91 9361401471",
  "linkedin_url": "www.linkedin.com/in/pradeep-m07",
  "portfolio_url": null,
  "summary": "Motivated B.Sc. Computer Science graduate with a strong foundation in programming and problem-solving. Passionate about technology and data analytics, with a keen interest in developing innovative solutions and expanding technical expertise. Continuously exploring new trends and applications in the field to enhance skills and knowledge. Eager to develop practical skills and contribute to innovative projects.",
  "work_experience": [
    {
      "role": "Intern",
      "company": "Scode Software Solution",
      "duration": null,
      "description": [
        "Gained hands-on experience in UI/UX design, including prototyping and user research.",
        "Enhanced UI/UX design model efficiency by 10%, improving user experience and interface responsiveness",
        "Enhanced UI/UX design model efficiency by 10% using Figma and user-centered design principles, improving user engagement.",
        "Collaborated with the team to create user-friendly interfaces and improve design workflows.",
        "Enhanced understanding of design principles and tools through practical exposure."
      ]
    }
  ],
  "education": [
    {
      "degree": "Bachelor’s degree in Computer Science",
      "institution": "St. Joseph’s College of Arts & Science (Autonomous), Cuddalore",
      "graduation_year": "2022 - Present"
    }
  ],
  "technical_skills": ["HTML5","CSS","JavaScript","React.js","Node.js","Express.js","SQLite","MongoDB","Responsive Design","RESTful APIs","Cross-Browser Compatibility","UI/UX Optimization","Frontend Development","User-Centered Design","Python","Streamlit","Pandas","NumPy","VS Code","Jupyter Notebook","Visual Studio","ChatGPT","ollama","Ideogram","Blackbox","Figma","Cursor"],
  "soft_skills": ["Team Collaboration","Problem-Solving","Time Management","Adaptability","Critical Thinking","English (Write, Speak, Read)"],
  "resume_rating": 6,
  "improvement_areas": "Quantify achievements with metrics whenever possible. Elaborate on project details, emphasizing the technologies used and the challenges overcome. Consider adding a dedicated 'Awards and Recognition' section if applicable. Proofread carefully for typos and grammatical errors.",
  "upskill_suggestions": ["Advanced JavaScript frameworks (e.g., Angular, Vue.js)","Cloud computing platforms (e.g., AWS, Azure, GCP)","DevOps tools and practices (e.g., Docker, Kubernetes)","Cybersecurity fundamentals","Advanced database management (e.g., NoSQL databases)"]
};

const ResumePreview = () => {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button className="btn btn-outline" onClick={() => setOpen(true)}>Preview Sample Resume</button>
      {open && (
        <ResumeDetails sampleData={{ gemini_parsed: sample, file_name: 'sample_resume.pdf' }} onClose={() => setOpen(false)} />
      )}
    </div>
  );
};

export default ResumePreview;
