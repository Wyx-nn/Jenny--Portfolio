const linkedInUrl = "https://www.linkedin.com/in/jennywang03";
const emailAddress = "yuxin9323@gmail.com";
const aiToolsCanvaDeck =
  "https://www.canva.com/design/DAHAJBASjnw/fCt7KMJ8ZIz2xlOj2gAvHQ/view?utm_content=DAHAJBASjnw&utm_campaign=designshare&utm_medium=embeds&utm_source=link";
const workplaceLearningDeck =
  "https://www.canva.com/design/DAG23q3R5wo/lUAZQfj-SjfzR-A7W4741Q/view?utm_content=DAG23q3R5wo&utm_campaign=designshare&utm_medium=embeds&utm_source=link";

export const siteContent = {
  meta: {
    title: "Jenny (Yuxin) Wang | Learning Experience Designer",
    description:
      "Structured, engaging, and learner-centered portfolio website for Jenny (Yuxin) Wang."
  },
  navigation: {
    items: [
      { label: "Home", href: "#home" },
      { label: "About", href: "#about" },
      { label: "Visual Work", href: "#work" },
      { label: "Contact", href: "#contact" }
    ],
    cta: {
      label: "Let's Talk",
      href: `mailto:${emailAddress}`
    }
  },
  home: {
    headline: "I'm Jenny (Yuxin) Wang.",
    headlineDesktopLines: ["I'm Jenny (Yuxin)", "Wang."],
    subheadline: "Learning Experience Designer & Facilitator",
    supportLine: "Structured, engaging, and learner-centered.",
    roleTags: [
      "Program Coordinator",
      "Learning Support Professional",
      "Learning Analyst"
    ],
    shortcuts: [
      {
        label: "Email",
        href: `mailto:${emailAddress}`,
        icon: "mail"
      },
      {
        label: "LinkedIn",
        href: linkedInUrl,
        icon: "link"
      }
    ],
    heroImage: {
      src: "assets/images/hero-portrait.jpg",
      alt: "Portrait of Jenny (Yuxin) Wang"
    }
  },
  about: {
    label: "About",
    title: "Where Learning, Support, and Structure Meet",
    paragraph:
      "I'm a University of Toronto MEd candidate with a background in STEM, education, and bilingual communication. My work sits at the intersection of learning design, facilitation, and structured support - grounded in learner needs, analytical thinking, and practical execution.",
    card: {
      eyebrow: "Self-Driven Learner",
      name: "Jenny (Yuxin) Wang",
      education: "MEd, University of Toronto",
      location: "Toronto, ON",
      traits: ["Bilingual", "Learner-Centered", "Data-Informed"],
      toolstackLines: [
        "Storyline · Rise · Vyond · CapCut · Canva · HeyGen · Mentimeter",
        "SPSS · R Studio · Excel"
      ],
      currentlyLearning: "Vibe Coding & AI-Assisted Web Development"
    },
    journey: {
      title: "Career Journey",
      leftLabel: "Projects",
      rightLabel: "Experiences",
      projects: [
        {
          title: "College of Life Science, CNU",
          meta: "Student Union President",
          period: "2023-2024",
          tags: ["Student Engagement", "Coordination", "Team Leadership"]
        },
        {
          title: "Canva Teaching Program",
          meta: "Learning Designer",
          period: "2025.09-12",
          tags: ["Curriculum Design", "Digital Learning"],
          accent: "teal"
        },
        {
          title: "Career Workshop",
          meta: "Workshop Facilitator",
          period: "2025.10-Present",
          tags: ["Workshop Design", "Facilitation", "Learner Engagement"]
        },
        {
          title: "SSLD Project",
          meta: "Instruction & Program Support",
          period: "2025.11-Present",
          tags: ["Content Design", "Volunteer Recruitment"],
          accent: "teal"
        },
        {
          title: "Islam & Mental Health",
          meta: "Program Assistant",
          period: "2026.03-Present",
          tags: [
            "Mental Health Learning",
            "Inclusion",
            "Expanding Perspective"
          ]
        }
      ],
        experiences: [
          {
            title: "Elementary Teaching Practicum",
            meta: "Science Intern Teacher",
            period: "2024.01",
            tags: ["Classroom Support", "Learner Engagement", "Event Facilitation"]
          },
          {
            title: "Junior High School Practicum",
            meta: "Biology Intern Teacher",
            period: "2024.03-05",
            tags: ["STEM Education", "Instruction", "Classroom Practice"]
          },
          {
            title: "IELTS / TOEFL Program",
            meta: "Teaching Assistant",
            period: "2024.06-08",
            tags: ["Learning Support", "Student Service", "International Education"]
          },
          {
            title: "MINTH Group",
            meta: "Data Analysis & Operation Intern",
            period: "2024.09-12",
            tags: ["Data Analysis", "Operations", "Process Support"]
          },
          {
            title: "Deloitte",
            meta: "Learning & Development Intern",
          period: "2025.05-07",
          tags: ["LMS Operations", "Data Analytics", "eLearning Support"],
          accent: "ink"
          },
          {
            title: "University of Toronto",
            meta: "Math Outreach Assistant",
            period: "2026.03-Present",
            tags: ["STEM Education", "Student Service", "Event Coordination"]
          }
        ]
    }
  },
  work: {
    label: "Visual Work",
    title: "Projects",
    featuredProject: {
      eyebrow: "Featured Case Study",
      title: "Canva Teaching Program",
      description:
        "A structured learning program designed to help university students strengthen visual communication for academic and career development.",
      tags: [
        "Curriculum Design",
        "Digital Literacy",
        "Academic & Career Development"
      ],
      ctaLabel: "Course Detail Page",
      href: "https://canva-teaching-program-qbkc5bx.gamma.site/",
      image: {
        src: "assets/images/canva-cover.jpg",
        alt: "Canva Teaching Program presentation cover"
      }
    },
    supportingProjects: [
      {
        title: "SSLD Project",
        description:
          "Instruction and program support within a broader learning ecosystem with public-facing courses and strong learner reach.",
        status: "Active Ecosystem",
        coursePreviews: [
          {
            title: "SSLD Framework / 6D Diagram",
            image: {
              src: "assets/images/ssld-6d-diagram.png",
              alt: "Preview artifact for the SSLD framework and 6D diagram",
              position: "center center",
              fit: "contain"
            },
            tone: "teal"
          },
          {
            title: "Arts & Science of Relationships",
            subtitle: "Understanding Human Needs",
            image: {
              src: "assets/images/ssld-relationships-preview.png",
              alt: "Preview artifact for The Arts and Science of Relationships course",
              position: "top left",
              fit: "cover"
            },
            tone: "ink"
          }
        ],
        proof: {
          label: "Published courses",
          value: "262K+ enrolled"
        },
        review: {
          label: "SSLD Self-Learning Course",
          value: "In Review"
        },
        tags: ["Learning Ecosystem", "Program Support", "Content Development"],
        actions: [
          {
            label: "Coursera Page",
            href: "https://www.coursera.org/instructor/tsangkatat",
            tone: "primary"
          },
          {
            label: "Official Website",
            href: "https://spire.getlearnworlds.com/home",
            tone: "secondary"
          }
        ]
      },
      {
        title: "Career Workshop",
        description:
          "A discussion-based workshop series on career clarity, networking, and early experience-building.",
        image: {
          src: "assets/images/career-workshop-map.png",
          alt: "Career Workshop topic map and session preview"
        },
        bubbles: [
          {
            label: "Career Direction Check-In",
            x: "10%",
            y: "11%",
            tone: "light"
          },
          {
            label: "Strategic Networking",
            x: "50%",
            y: "46%",
            tone: "accent",
            featured: true
          },
          {
            label: "AI and Education Hiring",
            x: "79%",
            y: "16%",
            tone: "dark"
          },
          {
            label: "Building Experience from Zero",
            x: "73%",
            y: "74%",
            tone: "light"
          }
        ],
        footerTags: [
          "Discussion-Based",
          "Career Clarity",
          "Networking",
          "Early Experience-Building"
        ]
      }
    ]
  },
  visualWork: {
    label: "Visual Work",
    title: "Presentations & Posters",
    items: [
      {
        title: "Protein Translation",
        type: "Poster",
        href: "https://www.canva.cn/design/DAGCpFOSp3Y/QZhrQm7L6qnEaV0RPTd_dg/view?utm_content=DAGCpFOSp3Y&utm_campaign=designshare&utm_medium=embeds&utm_source=link",
        previewKind: "poster",
        image: {
          src: "assets/images/protein-translation.jpg",
          alt: "Protein Translation poster preview",
          fit: "contain",
          position: "center center"
        }
      },
      {
        title: "Bird Observation",
        type: "Poster",
        href: "https://www.canva.cn/design/DAF1aTkLP1E/K_Fi_pI-gzSyCLYJ8idFDg/view?utm_content=DAF1aTkLP1E&utm_campaign=designshare&utm_medium=embeds&utm_source=link",
        previewKind: "poster",
        image: {
          src: "assets/images/bird-observation.jpg",
          alt: "Bird Observation poster preview",
          fit: "contain",
          position: "center center"
        }
      },
      {
        title: "AI Tools for Education",
        type: "Slides",
        href: aiToolsCanvaDeck,
        previewKind: "slides",
        slides: [
          {
            kind: "image",
            src: "assets/images/ai-tools-cover.jpg",
            alt: "AI Tools for Education cover slide",
            fit: "contain",
            position: "center center",
            label: "Cover"
          },
          {
            kind: "image",
            src: "assets/images/ai-tools-framework.jpg",
            alt: "AI Tools for Education framework slide",
            fit: "contain",
            position: "center center",
            label: "Framework"
          },
          {
            kind: "image",
            src: "assets/images/ai-tools-collection.jpg",
            alt: "AI Tools for Education collection slide",
            fit: "contain",
            position: "center center",
            label: "Collection"
          },
          {
            kind: "image",
            src: "assets/images/ai-tools-toolkit.jpg",
            alt: "AI Tools for Education toolkit slide",
            fit: "contain",
            position: "center center",
            label: "Toolkit"
          }
        ]
      },
      {
        title: "Workplace Learning at Deloitte",
        type: "Slides",
        href: workplaceLearningDeck,
        previewKind: "slides",
        slides: [
          {
            kind: "image",
            src: "assets/images/deloitte-learning-cover.jpg",
            alt: "Workplace Learning at Deloitte cover slide",
            fit: "contain",
            position: "center center",
            label: "Cover"
          },
          {
            kind: "image",
            src: "assets/images/deloitte-context.jpg",
            alt: "Workplace Learning at Deloitte context slide",
            fit: "contain",
            position: "center center",
            label: "Context"
          },
          {
            kind: "image",
            src: "assets/images/deloitte-assessment-map.jpg",
            alt: "Workplace Learning at Deloitte assessment map slide",
            fit: "contain",
            position: "center center",
            label: "Assessment"
          }
        ]
      }
    ]
  },
  contact: {
    headline: "Let's build something structured and engaging together.",
    supportLine:
      "I'm always open to conversations around learning design, facilitation, and learner-centered projects.",
    visualImage:
      "assets/images/contact-toronto-cn-tower.jpg",
    actions: [
      {
        label: "Direct Email",
        href: `mailto:${emailAddress}`,
        tone: "primary",
        icon: "mail"
      },
      {
        label: "LinkedIn Profile",
        href: linkedInUrl,
        tone: "secondary",
        icon: "link"
      }
    ],
    location: "Toronto, ON",
    availability: "Open to Opportunities"
  },
  footer: {
    name: "Jenny (Yuxin) Wang",
    role: "Learning Experience Designer & Facilitator",
    email: emailAddress,
    linkedIn: linkedInUrl
  }
};
