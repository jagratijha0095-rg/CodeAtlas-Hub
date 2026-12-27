// Original Future Predictions, Company Exam Patterns, Aptitude Questions, and English/Interview Guides
// All content is in clear English with 100% original questions, hints, short tricks, and step-by-step solutions.

const FUTURE_PREDICTIONS = [
  {
    id: 1, name: "Python", score: 98, trend: "AI & Agents Leader", color: "#3b82f6",
    why: "Undisputed #1 language for AI, LLMs, automation, data science, and rapid prototyping well beyond 2030.",
    career: "AI Engineer, Data Scientist, Backend, Automation"
  },
  {
    id: 6, name: "TypeScript", score: 94, trend: "Web Standard", color: "#06b6d4",
    why: "The default choice for modern web apps, full-stack frameworks, SDKs, and AI application frontends.",
    career: "Frontend, Full-stack, SaaS Developer"
  },
  {
    id: 23, name: "SQL", score: 92, trend: "Evergreen Must-Have", color: "#10b981",
    why: "Every organization runs on data. Even in the AI era, structured querying and analytics remain essential.",
    career: "Every Software, Data & Analyst Role"
  },
  {
    id: 11, name: "Rust", score: 90, trend: "Fastest-Rising Systems", color: "#f97316",
    why: "Memory safety with C++ speed. Rapidly adopted in cloud infra, Linux kernel, WebAssembly, and AI runtimes.",
    career: "Systems, Cloud Infra, Security, Performance"
  },
  {
    id: 10, name: "Go", score: 88, trend: "Cloud & Microservices", color: "#38bdf8",
    why: "Simple syntax with lightweight concurrency. Powers Kubernetes, Docker, distributed APIs, and scalable backends.",
    career: "Backend, DevOps, Cloud Engineer"
  },
  {
    id: 85, name: "CUDA C++", score: 86, trend: "GPU & AI Compute Boom", color: "#84cc16",
    why: "AI training and inference depend on GPUs — a high-paying niche with low competition and massive demand.",
    career: "ML Systems, GPU Optimization, HPC"
  },
  {
    id: 3, name: "C++", score: 84, trend: "High-Performance Core", color: "#6366f1",
    why: "Irreplaceable for game engines, robotics, browsers, trading systems, and embedded AI workloads.",
    career: "Game Dev, Robotics, HFT, Core Systems"
  },
  {
    id: 4, name: "Java", score: 82, trend: "Enterprise Stability", color: "#f59e0b",
    why: "Massive ecosystem backing banking, fintech, cloud microservices, and large-scale enterprise systems.",
    career: "Enterprise Backend, Fintech, Spring Boot"
  }
];

const COMPANY_PATTERNS = [
  {
    company: "TCS (NQT / Digital)",
    level: "Medium",
    focus: "Quantitative, Number Series, Syllogisms, Verbal",
    tip: "Focus on speed with percentages, time & work, and reading comprehension."
  },
  {
    company: "Infosys",
    level: "Medium",
    focus: "Data Interpretation, Logical Puzzles, Grammar",
    tip: "Practice Venn diagrams, seating arrangements, and quick fraction-to-percent ratios."
  },
  {
    company: "Wipro / Cognizant",
    level: "Easy",
    focus: "Coding-Decoding, Blood Relations, Profit & Loss",
    tip: "Master basic shortcuts for average, ratio, and sentence correction."
  },
  {
    company: "Accenture / Capgemini",
    level: "Medium",
    focus: "Directions, Probability, Verbal Analogies, Abstract Logic",
    tip: "Use Pythagorean triplets and elimination tricks to save time."
  },
  {
    company: "Amazon / Google / Product",
    level: "Hard",
    focus: "Brainteaser Puzzles, Probability, Structured Reasoning",
    tip: "Always think out loud, divide the problem into smaller cases, and test edge cases."
  },
  {
    company: "Deloitte / Consulting",
    level: "Medium",
    focus: "Data Interpretation, Venn Diagrams, Business Math",
    tip: "Build strong mental estimation so you never waste time on long division."
  }
];

const PERSONALITY_SPOTLIGHT = [
  {
    icon: "🗣️",
    title: "Clear English Communication",
    score: 96,
    color: "#3b82f6",
    why: "Explaining your ideas simply beats complex vocabulary in every global team and interview."
  },
  {
    icon: "🎯",
    title: "Structured Thinking (STAR)",
    score: 92,
    color: "#10b981",
    why: "Answers organized into Situation, Task, Action, and Result make you sound immediately senior."
  },
  {
    icon: "📊",
    title: "Confident PPT Storytelling",
    score: 89,
    color: "#a855f7",
    why: "Turning technical projects into a clear 3-minute visual story gets you noticed by leadership."
  },
  {
    icon: "🤝",
    title: "Calm Body Language",
    score: 94,
    color: "#f59e0b",
    why: "Open posture, steady eye contact, and a relaxed smile communicate trust before you speak."
  }
];

const APTITUDE_TOPICS = [
  "All",
  "Quantitative",
  "Logical Reasoning",
  "Verbal Ability",
  "Data Interpretation",
  "Puzzles"
];

const APTITUDE_QUESTIONS = [
  {
    id: "q1",
    topic: "Quantitative",
    pattern: "TCS / Infosys Pattern",
    difficulty: "Easy",
    important: true,
    question: "A train 180 meters long passes a stationary electric pole in 9 seconds. What is its speed in km/h?",
    options: ["60 km/h", "68 km/h", "72 km/h", "80 km/h"],
    answerIndex: 2,
    hint: "When a train crosses a pole, the distance traveled equals the train's length (180 m). Find m/s first, then multiply by 18/5.",
    shortTrick: "180 / 9 = 20 m/s. Remember: 5 m/s = 18 km/h! Here 20 = 4 × 5, so simply compute 4 × 18 = 72 km/h.",
    solution: "Speed = Distance / Time = 180 / 9 = 20 m/s.\nConvert m/s to km/h by multiplying by 18/5:\nSpeed = 20 × (18/5) = 4 × 18 = 72 km/h."
  },
  {
    id: "q2",
    topic: "Quantitative",
    pattern: "Wipro / Cognizant Pattern",
    difficulty: "Easy",
    important: true,
    question: "If the price of a laptop increases by 20% and then a festive discount of 20% is offered, what is the net percentage change in price?",
    options: ["0% (no change)", "4% increase", "4% decrease", "2% decrease"],
    answerIndex: 2,
    hint: "Assume the initial price is $100. Increase it by 20%, then take 20% off the NEW value.",
    shortTrick: "When the same percentage (x) increases and then decreases, there is ALWAYS a loss of (x² / 100)%. Here (20 × 20) / 100 = 4% decrease!",
    solution: "Let the original price = 100.\nAfter a 20% increase: 100 + 20 = 120.\nAfter a 20% discount on 120: 120 - 24 = 96.\nNet change = 96 - 100 = -4 → 4% decrease."
  },
  {
    id: "q3",
    topic: "Quantitative",
    pattern: "Accenture / Capgemini Pattern",
    difficulty: "Medium",
    important: true,
    question: "A can finish a project in 12 days and B can finish it in 18 days. If both work together for 4 days, what fraction of the project is left?",
    options: ["4/9", "5/9", "1/3", "2/9"],
    answerIndex: 0,
    hint: "Take the LCM of 12 and 18 (36 units) as total work, then add both daily rates.",
    shortTrick: "Total work = LCM(12, 18) = 36 units. A = 3/day, B = 2/day. Combined = 5 units/day. In 4 days = 20 done. Remaining = 16/36 = 4/9!",
    solution: "Total work = LCM(12, 18) = 36 units.\nA's rate = 36 / 12 = 3 units/day.\nB's rate = 36 / 18 = 2 units/day.\nCombined rate = 5 units/day.\nWork done in 4 days = 4 × 5 = 20 units.\nRemaining = 36 - 20 = 16 units → 16/36 = 4/9."
  },
  {
    id: "q4",
    topic: "Quantitative",
    pattern: "TCS / Infosys Pattern",
    difficulty: "Medium",
    important: true,
    question: "A shopkeeper sells an item for $540 and earns a 20% profit. At what price should he sell it to earn a 30% profit?",
    options: ["$565", "$575", "$585", "$600"],
    answerIndex: 2,
    hint: "$540 represents 120% of the Cost Price. You need to find 130% of the Cost Price.",
    shortTrick: "120% = 540, which means 10% = 45! Just add 10%: 540 + 45 = $585 (no long division needed!).",
    solution: "120% of CP = $540.\nSo 1% of CP = 540 / 120 = $4.50.\nTherefore 130% of CP = 130 × 4.50 = $585."
  },
  {
    id: "q5",
    topic: "Quantitative",
    pattern: "Product Companies Pattern",
    difficulty: "Medium",
    important: false,
    question: "The average age of 5 friends is 22 years. When a 6th friend joins, the average becomes 23 years. What is the age of the 6th friend?",
    options: ["26 years", "27 years", "28 years", "29 years"],
    answerIndex: 2,
    hint: "Compute the total sum for 5 friends, then for 6 friends, and subtract.",
    shortTrick: "Old average (22) + extra needed for ALL 6 people (6 × 1 = 6) = 22 + 6 = 28 years!",
    solution: "Sum of 5 friends = 5 × 22 = 110.\nSum of 6 friends = 6 × 23 = 138.\nAge of 6th friend = 138 - 110 = 28 years."
  },
  {
    id: "q6",
    topic: "Quantitative",
    pattern: "Wipro / Infosys Pattern",
    difficulty: "Hard",
    important: true,
    question: "Two unbiased dice are rolled together. What is the probability of getting a sum equal to 9?",
    options: ["1/6", "1/9", "1/12", "5/36"],
    answerIndex: 1,
    hint: "Total outcomes = 36. Count all ordered pairs (a, b) that add up to 9.",
    shortTrick: "Sum 7 has 6 ways. Each step away drops by 1 (8→5 ways, 9→4 ways)! So 4/36 = 1/9.",
    solution: "Total outcomes = 6 × 6 = 36.\nFavorable pairs for sum 9: (3,6), (4,5), (5,4), (6,3) → 4 pairs.\nProbability = 4 / 36 = 1/9."
  },
  {
    id: "q7",
    topic: "Logical Reasoning",
    pattern: "TCS / Accenture Pattern",
    difficulty: "Easy",
    important: true,
    question: "Find the next number in the series: 4, 9, 19, 39, 79, ?",
    options: ["149", "158", "159", "161"],
    answerIndex: 2,
    hint: "Each number is very close to double the previous number — check the constant offset.",
    shortTrick: "Rule: ×2 + 1! Or watch the gaps double: +5, +10, +20, +40, +80 → 79 + 80 = 159.",
    solution: "Pattern is (previous × 2) + 1:\n4×2+1 = 9\n9×2+1 = 19\n19×2+1 = 39\n39×2+1 = 79\n79×2+1 = 159."
  },
  {
    id: "q8",
    topic: "Logical Reasoning",
    pattern: "Cognizant / Capgemini Pattern",
    difficulty: "Easy",
    important: false,
    question: "In a certain code language, 'CODE' is written as 'DPEF'. How is 'JAVA' written in that same code?",
    options: ["KBWB", "KBWA", "IAUZ", "KCVB"],
    answerIndex: 0,
    hint: "Compare each letter's position in the alphabet with its encoded letter.",
    shortTrick: "Every letter shifts +1 forward! J→K, A→B, V→W, A→B → KBWB.",
    solution: "C+1=D, O+1=P, D+1=E, E+1=F.\nApplying +1 to JAVA:\nJ+1=K, A+1=B, V+1=W, A+1=B → KBWB."
  },
  {
    id: "q9",
    topic: "Logical Reasoning",
    pattern: "Infosys / Wipro Pattern",
    difficulty: "Medium",
    important: true,
    question: "Pointing to a photograph, Maya says, 'He is the only son of my grandfather's only son.' How is the person in the photograph related to Maya?",
    options: ["Uncle", "Brother", "Father", "Cousin"],
    answerIndex: 1,
    hint: "Solve backwards from the end of the phrase: who is 'my grandfather's only son'?",
    shortTrick: "Back-solve trick: Grandfather's only son = Maya's Father. Father's only son = Maya's Brother!",
    solution: "Step 1: 'My grandfather's only son' = Maya's father.\nStep 2: 'The only son of Maya's father' = Maya's brother."
  },
  {
    id: "q10",
    topic: "Logical Reasoning",
    pattern: "TCS NQT Pattern",
    difficulty: "Medium",
    important: true,
    question: "Statements: (1) All coders are thinkers. (2) Some thinkers are designers.\nConclusions: (I) Some coders are designers. (II) All designers are thinkers.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
    answerIndex: 3,
    hint: "Draw a minimal-overlap Venn diagram keeping the Coders and Designers circles separate.",
    shortTrick: "The middle term ('thinkers') does not force Coders and Designers to touch → Conclusion I is uncertain, and 'All' in II is too strong → Neither!",
    solution: "From (1), Coders ⊂ Thinkers. From (2), some Thinkers overlap Designers, which can occur strictly outside Coders. Thus (I) is not guaranteed. Also (II) fails because only 'some' thinkers are designers. Answer: Neither follows."
  },
  {
    id: "q11",
    topic: "Logical Reasoning",
    pattern: "Accenture Pattern",
    difficulty: "Medium",
    important: false,
    question: "Alex walks 6 km North, turns right, and walks 8 km East. What is the shortest straight-line distance from the starting point?",
    options: ["10 km", "12 km", "14 km", "9 km"],
    answerIndex: 0,
    hint: "North and East form a 90° angle — apply the Pythagorean theorem.",
    shortTrick: "Classic triplet: double of (3, 4, 5) is (6, 8, 10) → instantly 10 km!",
    solution: "Distance = √(6² + 8²) = √(36 + 64) = √100 = 10 km."
  },
  {
    id: "q12",
    topic: "Verbal Ability",
    pattern: "TCS / Infosys Pattern",
    difficulty: "Easy",
    important: true,
    question: "Choose the grammatically correct sentence:",
    options: [
      "Neither of the candidates were selected.",
      "Neither of the candidates was selected.",
      "Neither of the candidate was selected.",
      "Neither of the candidates have been selected."
    ],
    answerIndex: 1,
    hint: "Check whether 'Neither of + plural noun' takes a singular or plural verb.",
    shortTrick: "Rule: 'Neither / Either / Each / Everyone of + plural noun' ALWAYS takes a SINGULAR verb ('was' / 'is')!",
    solution: "'Neither of' refers to one out of two (singular subject), followed by a plural noun ('candidates') and a singular verb ('was'). Correct: 'Neither of the candidates was selected.'"
  },
  {
    id: "q13",
    topic: "Verbal Ability",
    pattern: "Wipro / Accenture Pattern",
    difficulty: "Easy",
    important: false,
    question: "Choose the word closest in meaning (synonym) to 'PRAGMATIC':",
    options: ["Idealistic", "Practical", "Careless", "Stubborn"],
    answerIndex: 1,
    hint: "Think of someone who focuses on real-world results rather than abstract theory.",
    shortTrick: "Memory anchor: PRAG-matic starts almost like PRAC-tical!",
    solution: "Pragmatic means dealing with things sensibly and realistically (practical). Idealistic is closer to an antonym."
  },
  {
    id: "q14",
    topic: "Verbal Ability",
    pattern: "Capgemini Pattern",
    difficulty: "Medium",
    important: false,
    question: "Fill in the blank: 'She has been working at this startup _____ 2023.'",
    options: ["for", "from", "since", "during"],
    answerIndex: 2,
    hint: "Notice the exact starting year ('2023') paired with present perfect continuous ('has been working').",
    shortTrick: "Exact starting point (2023, Monday, 9 AM) = SINCE. Duration (2 years, 3 hours) = FOR.",
    solution: "'2023' is a specific starting point in time with present perfect continuous tense, so 'since' is the correct preposition."
  },
  {
    id: "q15",
    topic: "Data Interpretation",
    pattern: "Infosys / Cognizant Pattern",
    difficulty: "Medium",
    important: true,
    question: "A company's quarterly app downloads (in thousands) are: Q1=40, Q2=50, Q3=65, Q4=85. What is the percentage growth from Q1 to Q4?",
    options: ["92.5%", "105%", "112.5%", "120%"],
    answerIndex: 2,
    hint: "Growth % = (New - Old) / Old × 100. Make sure you divide by Q1 (40), not Q4!",
    shortTrick: "Increase = 85 - 40 = 45. Now 45 / 40 = 1 + 5/40 = 1 + 1/8 = 1.125 → 112.5%!",
    solution: "Increase = 85 - 40 = 45.\n% Growth = (45 / 40) × 100 = 1.125 × 100 = 112.5%."
  },
  {
    id: "q16",
    topic: "Data Interpretation",
    pattern: "TCS / Deloitte Pattern",
    difficulty: "Hard",
    important: true,
    question: "Out of 200 students, 120 study Python, 90 study SQL, and 40 study both. How many students study NEITHER Python nor SQL?",
    options: ["20", "30", "40", "50"],
    answerIndex: 1,
    hint: "Use the union formula (A + B - Both) to avoid double-counting, then subtract from 200.",
    shortTrick: "120 + 90 - 40 = 170 study at least one. Remaining = 200 - 170 = 30!",
    solution: "At least one subject = |P ∪ S| = 120 + 90 - 40 = 170.\nNeither = 200 - 170 = 30 students."
  },
  {
    id: "q17",
    topic: "Puzzles",
    pattern: "Amazon / Product Interview",
    difficulty: "Medium",
    important: true,
    question: "You have a 3-liter jug and a 5-liter jug with unlimited water. What is the minimum number of steps (fill, pour, or empty) to measure EXACTLY 4 liters?",
    options: ["4 steps", "6 steps", "8 steps", "Impossible"],
    answerIndex: 1,
    hint: "Fill the 5L jug and pour into the 3L jug to isolate 2L. Now think how to add 2L more.",
    shortTrick: "Sequence: Fill 5 → Pour to 3 (2 left) → Empty 3 → Move 2 to 3 → Fill 5 → Top up 3 (1L moves) → 4L remains in 5L jug! (6 steps).",
    solution: "1) Fill 5L jug (5, 0)\n2) Pour 5L into 3L (2, 3)\n3) Empty 3L jug (2, 0)\n4) Pour 2L into 3L (0, 2)\n5) Fill 5L jug (5, 2)\n6) Pour 5L into 3L until full (1L transfers) → (4, 3). Exactly 4L in the 5L jug."
  },
  {
    id: "q18",
    topic: "Puzzles",
    pattern: "Google / Product Interview",
    difficulty: "Hard",
    important: true,
    question: "You have 9 identical-looking coins, and 1 is slightly heavier. Using a balance scale, what is the MINIMUM number of weighings to guarantee finding the heavy coin?",
    options: ["1", "2", "3", "4"],
    answerIndex: 1,
    hint: "Don't split into 2 groups (4 vs 4). Dividing into 3 equal groups cuts the search space by 3× each time!",
    shortTrick: "Powers of 3 rule: 3¹ = 3 (1 weigh), 3² = 9 (2 weighs), 3³ = 27 (3 weighs). So 9 coins takes just 2 weighings!",
    solution: "Split into three groups of 3 coins: A, B, C.\nWeighing 1: Compare A vs B.\n- If A is heavier, search A. If B is heavier, search B. If balanced, search C.\nWeighing 2: Compare 1 vs 1 from the 3 suspects. The heavier coin wins; if balanced, the unweighed coin is heavier."
  }
];

const ENGLISH_MODULES = [
  {
    id: "eng-speaking",
    icon: "🗣️",
    title: "1. How to Start Speaking English",
    bullets: [
      "<strong>Think in English:</strong> Stop translating word-by-word. Start with simple daily thoughts like <em>\"I am going to practice coding now.\"</em>",
      "<strong>Shadowing Technique:</strong> Listen to 10 minutes of an English video/podcast, pause, and repeat aloud matching rhythm and tone.",
      "<strong>Mirror Intro:</strong> Practice your 60-second introduction in front of a mirror every morning.",
      "<strong>Replace Fillers:</strong> Swap \"umm\", \"like\", and \"actually\" with a calm 1-second silent pause.",
      "<strong>5 Real Words Daily:</strong> Learn just 5 useful words a day and use them in 2 real sentences immediately."
    ],
    tip: "Golden Rule: Confidence comes before perfect grammar. Speak daily without fearing small mistakes."
  },
  {
    id: "eng-personality",
    icon: "✨",
    title: "2. Personality Development",
    bullets: [
      "<strong>Clean Grooming:</strong> Neat attire, tidy hair, and upright posture instantly boost first impressions.",
      "<strong>Active Listening:</strong> Put away distractions, nod thoughtfully, and let the other person finish before replying.",
      "<strong>Voice Modulation:</strong> Speak at a steady, clear pace — vary pitch slightly on key points.",
      "<strong>Positive Energy:</strong> Carry a natural smile, relaxed shoulders, and calm composure under pressure.",
      "<strong>Growth Mindset:</strong> Own mistakes openly and explain what you learned — employers love coachability."
    ],
    tip: "Confidence Hack: Stand tall with an open chest for 2 minutes before any presentation or interview."
  },
  {
    id: "eng-ppt",
    icon: "📊",
    title: "3. Confident PPT Presentations",
    bullets: [
      "<strong>20-Second Hook:</strong> Open with a relatable question, short story, or crisp stat before stating your title.",
      "<strong>Clean Slide Design:</strong> One slide = one key idea. Keep max 5–6 bullets, large fonts (24pt+), and strong visuals.",
      "<strong>Never Read Slides:</strong> The slide is a visual anchor; your voice and eye contact tell the real story.",
      "<strong>3-Act Flow:</strong> Problem → Your Solution / Demo → Measurable Impact & Takeaway.",
      "<strong>Handle Q&A Calmly:</strong> If unsure, say: <em>\"Great question — I'll verify the exact detail and follow up.\"</em>"
    ],
    tip: "Stage Rule: Scan eye contact evenly across the left, center, and right sides of the room."
  },
  {
    id: "eng-star",
    icon: "⭐",
    title: "4. Interview Answer Formula (STAR)",
    bullets: [
      "<strong>S — Situation:</strong> Give brief context so the interviewer understands the scenario.",
      "<strong>T — Task:</strong> State your exact responsibility or the challenge you faced.",
      "<strong>A — Action:</strong> Explain the specific steps <em>you</em> took (use \"I\", not only \"we\").",
      "<strong>R — Result:</strong> Share a measurable outcome (e.g., <em>\"cut load time by 35%\"</em>)."
    ],
    tip: "Intro Template: \"I'm [Name], a [Role/Student] focused on [Skill]. Recently I built [Project] using [Stack], achieving [Result].\""
  }
];

const ENGLISH_CHECKLIST = [
  { id: "e1", group: "English Speaking", text: "Practice a 5-minute English self-introduction in front of the mirror" },
  { id: "e2", group: "English Speaking", text: "Listen to 10 minutes of English audio and shadow-repeat aloud" },
  { id: "e3", group: "English Speaking", text: "Think directly in simple English sentences instead of translating" },
  { id: "e4", group: "English Speaking", text: "Record a 2-minute voice note and reduce filler words ('umm', 'like')" },
  { id: "p1", group: "Personality", text: "Maintain comfortable eye contact (60–70% rule) during conversations" },
  { id: "p2", group: "Personality", text: "Practice active listening without interrupting the speaker" },
  { id: "p3", group: "Personality", text: "Keep neat grooming, calm speaking pace, and a genuine smile" },
  { id: "ppt1", group: "PPT Presentation", text: "Limit each slide to 5–6 concise bullets with bold keywords" },
  { id: "ppt2", group: "PPT Presentation", text: "Prepare a compelling 20-second opening hook or question" },
  { id: "ppt3", group: "PPT Presentation", text: "Speak to the audience instead of reading directly from slides" },
  { id: "i1", group: "Interview Posture", text: "Sit with a straight spine, relaxed shoulders, and slight forward lean" },
  { id: "i2", group: "Interview Posture", text: "Keep hands open on the table or lap — avoid crossing your arms" },
  { id: "i3", group: "Interview Posture", text: "Enter with a warm smile and wait to be invited to sit" },
  { id: "i4", group: "Interview Posture", text: "Prepare 3 project/experience stories using the STAR method" }
];

const POSTURE_CARDS = [
  {
    icon: "🪑",
    title: "Sitting Posture",
    status: "DO",
    desc: "Keep your back straight against the chair, both feet flat on the floor, and lean slightly forward to show genuine interest."
  },
  {
    icon: "🤝",
    title: "Entry & Handshake",
    status: "DO",
    desc: "Warm smile, steady eye contact, and a firm (not tight) handshake. Say: 'Good morning, thank you for having me.'"
  },
  {
    icon: "👐",
    title: "Open Hand Gestures",
    status: "DO",
    desc: "Keep gestures natural around chest height with open palms. Avoid clicking pens or tapping the table."
  },
  {
    icon: "👁️",
    title: "Eye Contact Triangle",
    status: "DO",
    desc: "Maintain friendly eye contact 60–70% of the time. With a panel, rotate focus naturally across every interviewer."
  },
  {
    icon: "🚫",
    title: "Crossed Arms / Slouching",
    status: "AVOID",
    desc: "Folded arms appear defensive, and slouching signals low energy or lack of confidence."
  },
  {
    icon: "😬",
    title: "Fidgeting & Face Touching",
    status: "AVOID",
    desc: "Constantly touching hair, face, phone, or bouncing knees shows nervousness. Breathe slowly and stay grounded."
  }
];

const CAREER_NOTES_DOCS = [
  {
    id: "doc-tenses",
    icon: "📘",
    category: "Grammar Notes",
    title: "All 12 English Tenses Cheat Sheet",
    summary: "Complete table of Present, Past, and Future tenses with formulas and interview-ready examples.",
    content: `ALL 12 ENGLISH TENSES — QUICK REFERENCE CHEAT SHEET

1. PRESENT TENSES
- Simple Present: Subject + V1 (s/es)
  Example: "I write clean Python code every day."
  Use: Habits, facts, daily routines.

- Present Continuous: Subject + am/is/are + V1-ing
  Example: "I am currently building a full-stack web app."
  Use: Actions happening right now or active projects.

- Present Perfect: Subject + has/have + V3
  Example: "I have completed three backend projects."
  Use: Past actions with relevance to the present.

- Present Perfect Continuous: Subject + has/have been + V1-ing (since/for)
  Example: "I have been learning JavaScript since 2024."
  Use: Ongoing actions that started in the past.

2. PAST TENSES
- Simple Past: Subject + V2
  Example: "I deployed the API yesterday."
  Use: Completed actions at a definite past time.

- Past Continuous: Subject + was/were + V1-ing
  Example: "I was debugging the server when the alert fired."
  Use: Action in progress at a past moment.

- Past Perfect: Subject + had + V3
  Example: "I had finished testing before the release began."
  Use: Earlier of two past actions.

- Past Perfect Continuous: Subject + had been + V1-ing
  Example: "I had been preparing for two months before the interview."
  Use: Duration leading up to a past event.

3. FUTURE TENSES
- Simple Future: Subject + will + V1
  Example: "I will optimize the database query tomorrow."
  Use: Promises, predictions, quick decisions.

- Future Continuous: Subject + will be + V1-ing
  Example: "I will be presenting my project at 10 AM."
  Use: Action in progress at a future time.

- Future Perfect: Subject + will have + V3
  Example: "By June, I will have completed my internship."
  Use: Action finished before a future deadline.

- Future Perfect Continuous: Subject + will have been + V1-ing
  Example: "By 2027, I will have been coding for four years."
  Use: Duration up to a future point.

QUICK INTERVIEW TIPS:
- Use Simple Past for finished project work ("I built", "I reduced").
- Use Present Perfect for skills/experience ("I have worked with SQL").
- Use Present Continuous for what you are learning now ("I am exploring Rust").`
  },
  {
    id: "doc-cover-letter",
    icon: "✉️",
    category: "Company Template",
    title: "Professional Cover Letter Format",
    summary: "Clean, customizable cover letter template for software, analyst, and fresher job applications.",
    content: `[Your Full Name]
[City, State] | [Phone Number] | [Email Address]
[LinkedIn URL] | [GitHub / Portfolio URL]

Date: [December 27, 2026]

To: Hiring Manager / Recruitment Team
[Company Name]
[Company Location]

Subject: Application for [Job Title] — [Your Name]

Dear Hiring Manager,

I am excited to apply for the [Job Title] position at [Company Name]. With a strong foundation in [Core Skills, e.g., Python, SQL, JavaScript] and hands-on experience building [Project Type], I am eager to contribute to your engineering team.

In my recent project, [Project Name], I designed and implemented [key feature] using [Tech Stack]. This helped achieve [measurable result, e.g., improved load speed by 30% / automated manual reporting]. Alongside technical skills, I actively practice problem-solving, aptitude reasoning, and clear team communication.

I admire [Company Name]'s work in [specific product/domain], and I am confident that my eagerness to learn, ownership mindset, and structured approach will add value quickly.

Thank you for considering my application. I have attached my resume for your review and would welcome the opportunity to discuss how I can contribute.

Sincerely,
[Your Full Name]
[Phone Number]`
  },
  {
    id: "doc-intro",
    icon: "🎤",
    category: "Interview Script",
    title: "Self-Introduction Templates (30s & 60s)",
    summary: "Ready-to-speak scripts for Freshers, Project-Focused interviews, and Experienced candidates.",
    content: `SELF-INTRODUCTION TEMPLATES FOR INTERVIEWS

1. FRESHER (30-SECOND VERSION)
"Good morning/afternoon. My name is [Your Name], and I am currently pursuing / recently completed [Degree] in [Branch] from [College]. My core strengths are [Skill 1], [Skill 2], and [Skill 3]. Recently, I built a project called [Project Name] that solves [short problem]. I enjoy learning new technologies and solving practical problems, and I'm excited to start my career with [Company Name]."

2. PROJECT-FOCUSED (60-SECOND VERSION)
"Thank you for this opportunity. I'm [Your Name], a [Role/Graduate] passionate about [Domain, e.g., web development / data analytics]. Over the past year, I focused on strengthening my fundamentals in [Languages/Tools].
For example, I created [Project Name] using [Tech Stack], where I was responsible for [your exact role]. It resulted in [impact/metric].
Beyond coding, I consistently practice aptitude reasoning and structured communication so I can collaborate clearly with teams. I'm looking forward to contributing to [Company Name]."

3. QUICK CHECKLIST BEFORE SPEAKING:
- Smile warmly and maintain relaxed shoulders.
- Speak at a calm, steady pace (do not rush).
- Keep eye contact 60–70% of the time.
- End confidently with: "That's a brief overview about me — I'd be happy to share more."`
  },
  {
    id: "doc-resume",
    icon: "📄",
    category: "Company Template",
    title: "ATS-Friendly Resume Format",
    summary: "Single-page, recruiter-approved resume structure that passes Applicant Tracking Systems (ATS).",
    content: `[YOUR FULL NAME]
[City, State] • [Phone] • [Email] • [LinkedIn] • [GitHub / Portfolio]

PROFESSIONAL SUMMARY
Motivated [Role / Final-Year Student] with strong skills in [Skill 1, Skill 2, Skill 3]. Built [X] practical projects focusing on clean code, performance, and user experience. Seeking a [Target Role] opportunity to deliver measurable impact.

TECHNICAL SKILLS
- Languages: Python, JavaScript, SQL, C++, Java
- Web & Frameworks: HTML, CSS, React / Node.js (edit to match yours)
- Tools & Databases: Git, GitHub, VS Code, PostgreSQL / MySQL

PROJECTS
[Project Name] | [Tech Stack] | [Live Link / GitHub]
- Built [what it does] to solve [problem] using [technologies].
- Improved [metric, e.g., response time / accuracy / usability] by [X%].
- Implemented [key feature, e.g., authentication, search, responsive UI].

EDUCATION
[Degree Name], [Branch] — [College / University Name]
[Start Year – End Year] | CGPA / Percentage: [Score]

CERTIFICATIONS & ACHIEVEMENTS
- [Certification / Hackathon / Coding Milestone]
- Solved [X]+ aptitude & coding practice problems

ATS RESUME RULES:
1. Keep it to 1 page (especially for freshers and 0–3 years experience).
2. Avoid heavy graphics, text boxes, or multi-column tables.
3. Start every bullet with a strong action verb (Built, Optimized, Designed, Automated).
4. Quantify results whenever possible (numbers, %, users, time saved).`
  },
  {
    id: "doc-emails",
    icon: "📩",
    category: "Company Notes",
    title: "Interview Follow-Up & Cold Emails",
    summary: "Short, polite email templates for thanking interviewers and reaching out to recruiters.",
    content: `PROFESSIONAL EMAIL TEMPLATES FOR PLACEMENTS & CAREERS

1. POST-INTERVIEW THANK-YOU EMAIL (Send within 24 hours)
Subject: Thank You — [Job Title] Interview | [Your Name]

Dear [Interviewer's Name],

Thank you for taking the time to speak with me today about the [Job Title] role at [Company Name]. I really enjoyed learning about [specific topic or team project mentioned in the interview].

Our conversation reinforced my excitement about contributing with my skills in [Skill 1] and [Skill 2]. Please feel free to reach out if you need any additional details.

Best regards,
[Your Name]
[Phone Number]

2. SHORT RECRUITER OUTREACH EMAIL
Subject: Interest in [Job Title] Role — [Your Name]

Hi [Recruiter's Name],

I hope you are doing well. I noticed [Company Name] is hiring for [Job Title] and would love to be considered. I have hands-on experience in [Key Skills] and recently built [Brief Project + Outcome].

I've attached my resume for convenience. Would you be open to a brief 5-minute chat next week?

Best regards,
[Your Name]
[LinkedIn URL] | [GitHub URL]`
  },
  {
    id: "doc-hr-notes",
    icon: "💼",
    category: "Company Notes",
    title: "Top HR Questions & Action Verbs Notes",
    summary: "Quick formulas for common HR questions plus high-impact vocabulary for resumes and interviews.",
    content: `TOP HR INTERVIEW QUESTIONS — QUICK ANSWER FRAMEWORKS

1. "Why should we hire you?"
Formula: Skill Match + Proof (Project/Result) + Attitude.
Sample: "You need someone strong in [Skill] who learns quickly. I've already built [Project] using [Stack] with [Result], and I bring consistent discipline to solving problems."

2. "What is your biggest weakness?"
Formula: Real mild weakness + Active step you take to improve it.
Sample: "I used to spend too long polishing details before shipping. Now I set clear timeboxes and deliver a clean working version first."

3. "Where do you see yourself in 5 years?"
Formula: Grow in skill → Lead impact → Help the company scale.

4. "Describe a challenge you solved."
Use STAR: Situation → Task → Action (use "I") → Result (add a number!).

HIGH-IMPACT ACTION VERBS FOR RESUMES & INTERVIEWS:
- Technical: Engineered, Developed, Architected, Automated, Optimized, Debugged, Deployed
- Impact: Reduced, Improved, Accelerated, Scaled, Streamlined, Delivered
- Teamwork: Collaborated, Mentored, Coordinated, Presented, Documented`
  }
];

const SPEAKING_TOPICS = [
  // ==================== 15 DEBATE TOPICS ====================
  { id: "deb-1", type: "Debate", title: "Will AI replace more jobs than it creates?", points: "FOR: Automation speeds up coding, writing, and support.\nAGAINST: AI creates new roles in AI engineering, auditing, and creative direction." },
  { id: "deb-2", type: "Debate", title: "Remote work vs. Office work: Which is better?", points: "FOR Remote: Saves commute time, widens talent pool, better focus.\nFOR Office: Faster collaboration, stronger culture, easier mentoring." },
  { id: "deb-3", type: "Debate", title: "Should coding be mandatory in all schools?", points: "FOR: Builds logic, problem-solving, and digital literacy early.\nAGAINST: Not every career needs coding; balance with arts and communication." },
  { id: "deb-4", type: "Debate", title: "Is social media doing more harm than good?", points: "FOR: Comparison culture, distraction, and misinformation hurt focus.\nAGAINST: Connects communities, enables learning, creators, and small businesses." },
  { id: "deb-5", type: "Debate", title: "University degree vs. Practical skills in tech", points: "FOR Degree: Structured fundamentals, discipline, campus network.\nFOR Skills: Faster adaptation, real portfolios, direct job readiness." },
  { id: "deb-6", type: "Debate", title: "Should smartphones be banned in classrooms?", points: "FOR: Reduces distractions and improves active note-taking.\nAGAINST: Useful for quick research, quizzes, and digital textbooks when managed." },
  { id: "deb-7", type: "Debate", title: "Cashless economy: Progress or privacy risk?", points: "FOR: Fast, transparent, convenient, reduces cash handling.\nAGAINST: Excludes offline users, increases cyber fraud and tracking risk." },
  { id: "deb-8", type: "Debate", title: "Are electric vehicles truly ready to replace petrol cars?", points: "FOR: Lower emissions, cheaper charging, quieter drives.\nAGAINST: Charging infrastructure, battery recycling, and range concerns remain." },
  { id: "deb-9", type: "Debate", title: "Privacy vs. Convenience in modern apps", points: "FOR Privacy: Personal data should never be traded silently.\nFOR Convenience: Personalization makes maps, health, and shopping effortless." },
  { id: "deb-10", type: "Debate", title: "4-day work week: Should companies adopt it?", points: "FOR: Boosts morale, reduces burnout, sharpens focus.\nAGAINST: Hard to apply in customer support, healthcare, and tight deadlines." },
  { id: "deb-11", type: "Debate", title: "Online learning vs. Traditional classroom learning", points: "FOR Online: Flexible pace, global access, lower cost.\nFOR Classroom: Face-to-face engagement, peer bonding, immediate feedback." },
  { id: "deb-12", type: "Debate", title: "Is competition healthy or stressful for students?", points: "FOR: Drives excellence, resilience, and goal setting.\nAGAINST: Excessive pressure harms mental health and kills curiosity." },
  { id: "deb-13", type: "Debate", title: "Open-source software vs. Proprietary software", points: "FOR Open-source: Transparent, community-audited, free to adapt.\nFOR Proprietary: Dedicated support, unified polish, clear SLAs." },
  { id: "deb-14", type: "Debate", title: "Space exploration funding vs. Solving Earth's problems", points: "FOR Space: Drives tech breakthroughs (GPS, weather, materials).\nAGAINST: Immediate funds could address hunger, health, and clean water." },
  { id: "deb-15", type: "Debate", title: "Are grades an accurate measure of intelligence?", points: "FOR: Shows consistency, memory, and exam discipline.\nAGAINST: Misses creativity, leadership, emotional intelligence, and real execution." },

  // ==================== 15 JAM (JUST A MINUTE) TOPICS ====================
  { id: "jam-1", type: "JAM", title: "A Technology I Cannot Live Without", points: "60s Plan: Hook (name the tool) → 2 daily benefits → 1 downside → Crisp closing line." },
  { id: "jam-2", type: "JAM", title: "My Biggest Strength & How I Use It", points: "60s Plan: State the strength → Share 1 real 20-second example → Connect to your career." },
  { id: "jam-3", type: "JAM", title: "A Failure That Taught Me a Big Lesson", points: "60s Plan: Situation briefly → What went wrong → Exact lesson learned → How you improved." },
  { id: "jam-4", type: "JAM", title: "The Importance of Time Management", points: "60s Plan: Why time beats money → 1 method you use (Pomodoro/Calendar) → Result." },
  { id: "jam-5", type: "JAM", title: "My Favorite Programming Language / App", points: "60s Plan: Name it → Why it stands out → 1 cool thing you built or want to build." },
  { id: "jam-6", type: "JAM", title: "Morning Person vs. Night Owl", points: "60s Plan: Pick a side → Describe your ideal productive hour → Wrap with humor." },
  { id: "jam-7", type: "JAM", title: "If I Had One Superpower", points: "60s Plan: Choose a superpower → 1 fun use → 1 meaningful way to help people." },
  { id: "jam-8", type: "JAM", title: "Smartphones: Servant or Master?", points: "60s Plan: Relatable opening stat/habit → Balance tip → Clear takeaway." },
  { id: "jam-9", type: "JAM", title: "What Success Means to Me", points: "60s Plan: Go beyond money → Mention growth, health, and helping others → Strong ending." },
  { id: "jam-10", type: "JAM", title: "My Dream Company & Why", points: "60s Plan: Name company/domain → Mention 1 product or value you admire → Your fit." },
  { id: "jam-11", type: "JAM", title: "The Power of a Good Habit", points: "60s Plan: Small 1% daily action → Compounding effect → Habit you practice now." },
  { id: "jam-12", type: "JAM", title: "Books vs. Videos for Learning", points: "60s Plan: Compare focus vs. speed → When each wins → Your personal mix." },
  { id: "jam-13", type: "JAM", title: "Teamwork vs. Working Solo", points: "60s Plan: When solo is faster → When teams build bigger things → Balance." },
  { id: "jam-14", type: "JAM", title: "One Thing I Would Change in Education", points: "60s Plan: State the gap (theory vs. practice) → Give 1 practical fix → Expected benefit." },
  { id: "jam-15", type: "JAM", title: "Why Communication Matters More Than Ever", points: "60s Plan: Good ideas fail without clear expression → 1 speaking tip → Close confidently." },

  // ==================== 15 GROUP DISCUSSION (GD) TOPICS ====================
  { id: "gd-1", type: "GD", title: "Artificial Intelligence: Opportunity or Threat?", points: "Opening Line: 'AI acts as a force multiplier for people who adapt — the real question is how fast we reskill.'\nKey Angle: Productivity, ethics, job shifts, and human judgment." },
  { id: "gd-2", type: "GD", title: "Startups vs. MNCs: Better for Freshers?", points: "Opening Line: 'Both paths accelerate growth differently — startups build breadth, while MNCs build process depth.'\nKey Angle: Risk appetite, mentorship, stability, and ownership." },
  { id: "gd-3", type: "GD", title: "Work From Home vs. Hybrid Model", points: "Opening Line: 'A structured hybrid model often captures the focus of remote work and the energy of in-person teams.'\nKey Angle: Commute, mentoring juniors, burnout, and fairness." },
  { id: "gd-4", type: "GD", title: "Hard Work vs. Smart Work", points: "Opening Line: 'Hard work builds endurance, while smart work directs that energy toward the highest-impact problems.'\nKey Angle: Prioritization, tools/automation, and consistency." },
  { id: "gd-5", type: "GD", title: "Data Privacy in the Age of Free Apps", points: "Opening Line: 'When a digital product is free, user attention and data often become the business model.'\nKey Angle: Informed consent, regulation, encryption, and trust." },
  { id: "gd-6", type: "GD", title: "Impact of Short-Form Video on Attention Spans", points: "Opening Line: 'Short videos make learning accessible, yet they train our brains to expect instant rewards.'\nKey Angle: Deep reading, creator economy, mindful consumption." },
  { id: "gd-7", type: "GD", title: "Climate Change & Green Technology", points: "Opening Line: 'Sustainability is shifting from a charity mindset to a core engineering and business advantage.'\nKey Angle: Renewables, efficient software, e-waste, and policy." },
  { id: "gd-8", type: "GD", title: "Digital Payments & Financial Inclusion", points: "Opening Line: 'Instant digital payments transformed small merchants, yet cybersecurity awareness must scale with adoption.'\nKey Angle: Speed, transparency, scams, and rural access." },
  { id: "gd-9", type: "GD", title: "Should Failure Be Celebrated in Innovation?", points: "Opening Line: 'Intelligent failure teaches faster than playing safe, as long as teams analyze and document the lesson.'\nKey Angle: Psychological safety, iteration speed, accountability." },
  { id: "gd-10", type: "GD", title: "Cybersecurity: Whose Responsibility Is It?", points: "Opening Line: 'Security is a shared responsibility between platforms, governments, and everyday users.'\nKey Angle: Strong passwords, phishing, patching, and corporate duty." },
  { id: "gd-11", type: "GD", title: "Mental Health & Burnout in Tech Careers", points: "Opening Line: 'Sustainable performance requires healthy boundaries — tired teams ship more bugs, not more value.'\nKey Angle: Workload, unplugging, empathy, and supportive managers." },
  { id: "gd-12", type: "GD", title: "Diversity & Inclusion in the Workplace", points: "Opening Line: 'Diverse perspectives uncover blind spots early and help products serve wider audiences better.'\nKey Angle: Innovation, fairness, inclusive communication." },
  { id: "gd-13", type: "GD", title: "Make in India / Local Manufacturing vs. Global Trade", points: "Opening Line: 'Balancing strong local manufacturing with global collaboration creates resilient supply chains.'\nKey Angle: Jobs, cost efficiency, quality, and exports." },
  { id: "gd-14", type: "GD", title: "E-Commerce vs. Local Brick-and-Mortar Stores", points: "Opening Line: 'Omnichannel retail lets customers enjoy online convenience while keeping local stores relevant.'\nKey Angle: Jobs, delivery speed, trust, and price competition." },
  { id: "gd-15", type: "GD", title: "Ethics of Social Media Algorithms", points: "Opening Line: 'Algorithms optimize for engagement, so balancing reach with user well-being is essential.'\nKey Angle: Echo chambers, transparency, healthy design." }
];
