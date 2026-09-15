const linkedInUrl = "https://www.linkedin.com/in/jennywang03";
const emailAddress = "yuxin9323@gmail.com";
const aiToolsCanvaDeck =
  "https://www.canva.com/design/DAHAJBASjnw/fCt7KMJ8ZIz2xlOj2gAvHQ/view?utm_content=DAHAJBASjnw&utm_campaign=designshare&utm_medium=embeds&utm_source=link";
const workplaceLearningDeck =
  "https://www.canva.com/design/DAG23q3R5wo/lUAZQfj-SjfzR-A7W4741Q/view?utm_content=DAG23q3R5wo&utm_campaign=designshare&utm_medium=embeds&utm_source=link";
const canvaTeachingProgramUrl = "https://canva-teaching-program-qbkc5bx.gamma.site/";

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
    subheadline: "Learning Designer & Program Coordinator",
    supportLine: "Structured, engaging, and learner-centered.",
    roleTags: [
      "Learning Design",
      "Program Operations",
      "AI-Enhanced Content"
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
    paragraphs: [
      "I’m an M.Ed. candidate at the University of Toronto with experience across learning design, educational technology, training, and program coordination.",
      "I focus on creating structured, learner-centered experiences and supporting programs through thoughtful design, digital tools, collaboration, and continuous improvement."
    ],
    card: {
      eyebrow: "Self-Driven Learner",
      name: "Jenny (Yuxin) Wang",
      education: "M.Ed. Candidate, University of Toronto",
      location: "Toronto, ON",
      traits: ["Learner-Centered", "Bilingual", "Data-Informed", "AI-Enabled"],
      toolstackLines: [
        "Articulate 360 · LMS / Quercus · Vyond · Canva · HeyGen · Mentimeter",
        "Microsoft 365 · Excel · SPSS · R Studio"
      ]
    },
    journey: {
      title: "Career Journey",
      entries: [
        {
          title: "Leslie Dan Faculty of Pharmacy, University of Toronto",
          meta: "Project Assistant – Healthcare Education Technology",
          metaLines: ["Project Assistant –", "Healthcare Education Technology"],
          period: "2026.06 – Present",
          tags: ["E-LEARNING", "ARTICULATE 360", "SME COLLABORATION"],
          icon: "present"
        },
        {
          title: "Student Housing & Residence Life, University of Toronto Mississauga",
          meta: "Student Staff Training Intern",
          period: "2026.05 – 09",
          tags: ["TRAINING OPERATIONS", "PROJECT COLLABORATION", "LMS"],
          icon: "groups"
        },
        {
          title: "Factor-Inwentash Faculty of Social Work, University of Toronto",
          titleLines: ["Factor-Inwentash Faculty of Social Work", "University of Toronto"],
          meta: "Project Coordinator",
          period: "2025.11 – Present",
          tags: ["PROGRAM COORDINATION", "INSTRUCTIONAL DEVELOPMENT", "AI CONTENT"],
          icon: "inventory"
        },
        {
          title: "Department of Mathematics, University of Toronto",
          titleLines: ["Department of Mathematics", "University of Toronto"],
          meta: "Math Outreach Assistant",
          period: "2026.03 – 07",
          tags: ["LEARNER SUPPORT", "STEM EDUCATION", "PROGRAM DELIVERY"],
          icon: "calculate"
        },
        {
          title: "Deloitte",
          meta: "Learning & Development Intern",
          period: "2025.05 – 07",
          tags: ["CORPORATE L&D", "LMS OPERATIONS", "LEARNING ANALYTICS"],
          icon: "present"
        },
        {
          title: "MINTH Group",
          meta: "Data Analysis & Operations Intern",
          period: "2024.09 – 12",
          tags: ["DATA ANALYSIS", "OPERATIONS", "PROCESS IMPROVEMENT"],
          icon: "analytics"
        },
        {
          title: "New Oriental / New Channel",
          meta: "Teaching Assistant – IELTS / TOEFL",
          period: "2024.06 – 08",
          tags: ["LEARNER SUPPORT", "INTERNATIONAL EDUCATION"],
          icon: "language"
        },
        {
          title: "Elementary Science + Junior High Biology",
          meta: "K–12 Teaching Practicum",
          period: "Jan 2024 · Mar–Jun 2024",
          tags: ["TEACHING", "CLASSROOM PRACTICE", "STEM EDUCATION"],
          icon: "school"
        },
        {
          title: "College of Life Sciences, CNU",
          meta: "Student Union President",
          period: "2022 – 2024",
          tags: ["LEADERSHIP", "COORDINATION", "STUDENT ENGAGEMENT"],
          icon: "groups"
        }
      ]
    }
  },
  work: {
    label: "Visual Work",
    title: "Projects",
    featuredProject: {
      eyebrow: "Featured Case Study",
      title: "AI-Assisted Learning: From Support Tool to Educator Judgment",
      description:
        "A self-paced Rise microlearning on critical AI use in adult learning and assessment design.",
      tags: [
        "ARTICULATE RISE",
        "AI LITERACY",
        "ASSESSMENT DESIGN"
      ],
      ctaLabel: "Launch Microlearning",
      href: "/assets/microlearning/ai-assisted-learning/index.html",
      image: {
        src: "assets/images/ai-assisted-learning-cover.png",
        alt: "AI-Assisted Learning: From Support Tool to Educator Judgment course cover"
      },
      newTab: true
    },
    supportingProjects: [
      {
        title: "SSLD Project",
        description:
          "Instruction and program support within a broader learning ecosystem with public-facing courses and strong learner reach.",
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
          value: "264K+ enrolled"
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
        title: "Beyond the Grind: Reclaiming Meaning in Workplace Learning",
        description:
          "A short interactive training module on reflection, compliance, and workplace learning in high-pressure environments.",
        image: {
          src: "assets/images/beyond-the-grind-cover.png",
          alt: "Beyond the Grind interactive workplace learning module cover"
        },
        footerTags: [
          "Workplace Learning",
          "Reflection",
          "Compliance"
        ],
        ctaLabel: "View e-Module",
        embed: {
          url: "https://view.genially.com/69ca889536d7fcfa06f0025f",
          title: "Beyond the Grind: Reclaiming Meaning in Workplace Learning"
        }
      }
    ],
    facilitationWork: {
      title: "Facilitation & Visual Communication",
      items: [
        {
          title: "Career Workshop",
          description:
            "A discussion-based workshop series supporting career exploration, networking, and early experience-building.",
          tags: ["FACILITATION", "CAREER EDUCATION", "LEARNER ENGAGEMENT"],
          image: {
            src: "assets/images/career-workshop-map.png",
            alt: "Career Workshop topic map"
          }
        },
        {
          title: "Canva Teaching Program",
          description:
            "A structured teaching program designed to build practical visual communication skills for university students.",
          tags: ["CURRICULUM DESIGN", "DIGITAL LITERACY", "PROGRAM DESIGN"],
          image: {
            src: "assets/images/canva-cover.jpg",
            alt: "Canva Teaching Program cover"
          },
          action: {
            label: "View Program",
            href: canvaTeachingProgramUrl
          }
        },
        {
          title: "AI Tools for Education",
          description:
            "A practical presentation exploring AI-supported tools for learning, engagement, and assessment.",
          tags: ["AI LITERACY", "EDTECH", "PRESENTATION DESIGN"],
          image: {
            src: "assets/images/ai-tools-cover.jpg",
            alt: "AI Tools for Education presentation cover"
          },
          action: {
            label: "View Slides",
            href: aiToolsCanvaDeck
          }
        },
        {
          title: "Workplace Learning at Deloitte",
          description:
            "A visual analysis of workplace learning, organizational context, and employee development.",
          tags: ["WORKPLACE LEARNING", "L&D", "VISUAL COMMUNICATION"],
          image: {
            src: "assets/images/deloitte-learning-cover.jpg",
            alt: "Workplace Learning at Deloitte presentation cover"
          },
          action: {
            label: "View Slides",
            href: workplaceLearningDeck
          }
        }
      ]
    }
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
    availability: ["Open to Opportunities", "& Relocation"]
  },
  footer: {
    name: "Jenny (Yuxin) Wang",
    role: "Learning Experience Designer & Facilitator",
    email: emailAddress,
    linkedIn: linkedInUrl
  }
};
