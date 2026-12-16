export type CourseDay = {
  day: number;
  title: string;
  objective: string;
  topics: string[];
  practicalTask: string;
  outcome: string;
};

export const beginnerCourse = {
  title: "AI for Beginners",
  subtitle: "Understand AI, practise useful prompts and build two small portfolio projects.",
  level: "Beginner",
  codingRequired: false,
  dailyTime: "About 30 minutes",
  duration: "7 days",
  disclaimer:
    "This is an independent educational course from DHANUNJAYA AI WORLD. It is not an accredited qualification, a university award or an official certification from any AI provider.",
  days: [
    {
      day: 1,
      title: "What AI is — and what it is not",
      objective: "Understand artificial intelligence, generative AI and common limitations in plain language.",
      topics: [
        "AI, machine learning and generative AI: a simple distinction",
        "How an AI assistant generates responses at a high level",
        "Hallucinations, bias, outdated information and the need to verify important claims",
      ],
      practicalTask: "Ask an AI assistant to explain one familiar topic at beginner, intermediate and expert levels. Compare the answers and check one factual claim using a reliable source.",
      outcome: "A short note explaining one useful AI application and one limitation.",
    },
    {
      day: 2,
      title: "Meet AI assistants: ChatGPT, Claude and others",
      objective: "Learn how to choose and use AI assistants thoughtfully rather than assuming one tool is always best.",
      topics: [
        "ChatGPT from OpenAI and Claude from Anthropic: different products from different providers",
        "Other assistants, such as Gemini, Microsoft Copilot and Meta AI",
        "Compare clarity, accuracy, citations, file handling and suitability for the task",
        "Check current plan limits, privacy settings and feature availability before use",
      ],
      practicalTask: "If you have access to more than one assistant, give each the same non-sensitive question. Compare usefulness, factual accuracy and clarity. If you only have one, assess its answer against a trusted source.",
      outcome: "A simple comparison table and a reasoned tool choice for one task.",
    },
    {
      day: 3,
      title: "Write clear, effective prompts",
      objective: "Give an AI assistant enough direction and context to produce a useful response.",
      topics: [
        "State the task, audience, context and desired output",
        "Set constraints, tone, length and a clear success criterion",
        "Provide examples or a preferred structure when useful",
        "Use headings or tagged sections to separate instructions, context and source text",
        "Ask for assumptions and uncertainty to be identified; verify the result",
      ],
      practicalTask: "Improve a vague prompt by adding a role or perspective, task, context, constraints and output format. Compare the first and revised answers.",
      outcome: "A reusable prompt template for study or work.",
    },
    {
      day: 4,
      title: "AI for learning and career preparation",
      objective: "Use AI as a study and career assistant while keeping your own experience and judgement central.",
      topics: [
        "Create a study plan and explain difficult concepts",
        "Improve a resume using only truthful experience",
        "Practise interview questions and evaluate answers",
        "Never invent qualifications, employment history or achievements",
      ],
      practicalTask: "Draft a one-page skills profile from your real experience. Ask an assistant to improve clarity, then check every statement yourself.",
      outcome: "A truthful skills profile and a short interview-practice plan.",
    },
    {
      day: 5,
      title: "AI for business and communication",
      objective: "Explore practical uses of AI in small-business planning and content creation.",
      topics: [
        "Brainstorm customer problems and testable business ideas",
        "Draft a simple value proposition and customer profile",
        "Create an outline for an educational post or presentation",
        "Check claims, copyright, permissions and platform rules before publishing",
      ],
      practicalTask: "Choose one business idea. Ask an assistant to identify its target customer, problem, proposed solution, assumptions and three low-cost ways to test demand.",
      outcome: "A one-page business concept brief.",
    },
    {
      day: 6,
      title: "Responsible AI, privacy and daily productivity",
      objective: "Use AI safely, ethically and effectively in everyday work.",
      topics: [
        "Do not paste passwords, personal identifiers, confidential company data or sensitive records into unapproved tools",
        "Check the provider's current privacy and data-use settings",
        "Use AI for planning and general education, not as a substitute for qualified medical, legal or financial judgement",
        "Review generated images, text and code for accuracy, bias, rights and safety",
      ],
      practicalTask: "Create a personal AI-use checklist with five rules for privacy, verification, fairness, copyright and human review.",
      outcome: "A practical responsible-AI checklist.",
    },
    {
      day: 7,
      title: "Your first AI portfolio project",
      objective: "Combine the week's learning into a small, reviewable project.",
      topics: [
        "Define a real problem and intended audience",
        "Use a prompt plan and record the tools used",
        "Check facts and improve the draft",
        "Document limitations and what you would improve next",
      ],
      practicalTask: "Complete Mini Project 1: an AI-assisted study or career plan. Complete Mini Project 2: a one-page business idea brief. Include your prompts, your edits and a short verification note.",
      outcome: "Two beginner portfolio samples created and reviewed by you.",
    },
  ] satisfies CourseDay[],
};

export const courseProjects = [
  {
    title: "Mini Project 1 — Personal learning or career plan",
    description:
      "Create a realistic one-week learning plan or a truthful career skills profile using an AI assistant, then review and personalise every recommendation.",
  },
  {
    title: "Mini Project 2 — One-page business idea brief",
    description:
      "Describe a customer problem, proposed solution, target audience, assumptions and small experiments to test whether the idea is useful.",
  },
];
