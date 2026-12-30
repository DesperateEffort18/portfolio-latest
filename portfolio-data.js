// update with my info

export const portfolioData = {
    about: `I'm a Computer Science and Economics student at UMass Amherst passionate about building intelligent systems that make a real impact. My work blends software engineering, data-driven decision-making, and AI innovation—from developing generative AI agents to designing campus-wide platforms that help students make smarter choices.\n\nWhether I'm leading a team project or crafting a full-stack application, I enjoy solving complex problems through clean design, collaboration, and creativity. My goal is to keep building tools that bridge human insight with machine intelligence.`,
    education: [
        { school: "University of Massachusetts Amherst", degree: "Bachelors of Science in Computer Science, Bachelor of Arts in Economics", details: "Expected January 2028 | GPA: 3.85/4.0 | Relevant Coursework: Object Oriented Programming, Machine Learning, Programming in C, Discrete Mathematics, Data Structures and Algorithms, Multivariate Calculus, Linear Algebra, Microeconomics, Macroeconomics, Programming Methodologies, Reasoning under Uncertainty" },
    ],
    experience: [
        {
            role: "AI and Analytics Intern",
            company: "Cognizant",
            period: "June 2026 - August 2026",
            desc: [
                "Developed a full-stack Python-based ITSM Data Analytics Platform using Plotly Dash to transform massive ServiceNow ticket exports into actionable insights, providing real-time data visualization dashboards that optimized workflow bottlenecks.",
                "Engineered a two-pass AI classification and Retrieval-Augmented Generation (RAG) engine using the Claude API to semantically categorize complex IT tickets into root-cause themes, caching vector embeddings and results in SQLite to heavily reduce API latency.",
                "Built robust data ingestion pipelines using pandas to merge static Excel exports with live SNOW Mirror SQL Server data, enabling automated SLA compliance tracking and culminating in an accelerated full-time job offer."
            ]
        },
        {
            role: "AI Intern – Alxcelerate Program",
            company: "USEReady",
            period: "June 2025 - August 2025",
            desc: [
                "Designed and deployed production-ready generative AI agents using LangChain, OpenAI APIs, and Lyzr Studio to automate complex document processing pipelines, streamlining internal workflows and improving operational efficiency by 40%.",
                "Delivered an executive-level AI solution pitch demonstrating applied LLM orchestration, prompt engineering, and measurable business ROI.",
                "Completed 80+ hours of training in AI agent development, cloud-based deployment (AWS), and enterprise AI applications."
            ]

        }
    ],
    projects: [
        {
            name: "UMass AI Course Recommender",
            tech: "Python, pandas, scikit-learn, OpenAI API, React, SQL, HTML, CSS, JavaScript",
            date: "August 2025 – Present",
            desc: [
                "<strong>Problem:</strong> Students often struggle to identify UMass courses that best fit their interests and goals.",
                "<strong>Action:</strong> Engineered a recommendation engine that matches students with electives based on prerequisite mapping, semantic syllabus analysis, and user preferences, using vector embeddings and cosine similarity (scikit-learn, pandas) to analyze and cluster 500+ course descriptions. Integrated the OpenAI API to generate personalized course summaries and learning pathway suggestions.",
                "<strong>Result:</strong> Improved search relevance over traditional keyword filtering and deployed a responsive React frontend where students can filter recommendations by major requirements and credit hours."
            ],
            url: "https://github.com/DesperateEffort18/Course-Recommender"
        },
        {
            name: "MinuteMacros",
            tech: "JavaScript, HTML, CSS",
            date: "November 2024 – March 2025",
            desc: [
                "<strong>Problem:</strong> Students lacked a convenient tool for tracking nutrition based on UMass dining data.",
                "<strong>Action:</strong> Built a full-stack calorie tracking platform with real-time dining hall API integration and a health-based recommendation engine.",
                "<strong>Result:</strong> Achieved 50+ active users in one semester and gained campus recognition for promoting healthier eating habits."
            ],
            url: "https://github.com/DesperateEffort18/UmassCalorieTracker.py"
        },
        {
            name: "UMass Lends",
            tech: "React, Next.js, TypeScript, Supabase, PostgreSQL, CSS, Tailwind CSS, React Router, OpenAI API",
            date: "September 2025 – November 2025",
            desc: [
                "<strong>Problem:</strong> UMass students frequently purchased items they only needed temporarily, leading to unnecessary spending and waste.",
                "<strong>Action:</strong> Built a secure peer-to-peer lending platform with Supabase authentication, PostgreSQL row-level security, image uploads, real-time messaging, and an AI-powered recommendation system using the OpenAI GPT-4o-mini API to suggest relevant items based on semester events (midterms, finals, etc.).",
                "<strong>Result:</strong> Enabled 200+ users to borrow and lend campus items, reduced unnecessary purchases by 35%, and improved session engagement time by 20% through a responsive, intuitive frontend."
            ],
            url: "https://github.com/DesperateEffort18/umass_lends"
        }

    ],
    talks: [],
    leadership: [
        { role: "Project Co-Lead & Newsletter Contributor", org: "CodeCollab", period: "2024 - Present", points: ["Co-led development of student tech projects in collaboration with E-Board members, guiding planning, execution, and team coordination.", "Contributed to CodeCollab's biweekly newsletter by sourcing opportunities, highlighting AI/tech trends, and sharing resources for career growth."] },
        { role: "Member", org: "Massachusetts AI", period: "2025 - Present", points: ["Engaged in machine learning lectures and hands-on projects to deepen technical expertise in AI.", "Participated in AI-focused workshops and collaborative learning sessions."] },
        { role: "Secretary & Travel Team Member", org: "UMass Club Tennis", period: "2024 - Present", points: ["Represented UMass in intercollegiate tournaments as part of the Club Tennis travel team.", "Contributed to competitive success through dedicated practice and team collaboration."] }
    ],
    contact: { email: "adityarakshit18@gmail.com", linkedin: "https://www.linkedin.com/in/aditya-rakshit-0b2738296/", github: "https://github.com/DesperateEffort18" },
    skills: {
        "Languages": ["Java", "Python", "C/C++", "HTML", "CSS", "JavaScript", "TypeScript"],
        "Frameworks": ["React", "Next.js", "Node.js", "Angular", "Tailwind CSS"],
        "Databases": ["Supabase", "PostgreSQL"],
        "APIs & AI": ["OpenAI GPT APIs", "ChatGPT API", "LangChain"],
        "Developer Tools": ["Git", "VS Code", "Visual Studio", "PyCharm", "IntelliJ", "Eclipse"],
        "Libraries": ["pandas", "NumPy", "OpenCV", "scikit-learn", "TensorFlow", "PyTorch"],
        "Financial & Data Tools": ["Excel (pivot tables, VLOOKUP, macros)", "SQL", "Tableau", "Power BI"],
        "Soft Skills": ["Leadership", "Communication", "Project Management", "Team Collaboration", "Problem-Solving"]
    },
    languages: [
        { lang: "English", proficiency: "Native / Bilingual" },
        { lang: "French", proficiency: "Conversational" },
        { lang: "Hungarian", proficiency: "Conversational" }
    ],
    creatorArt: `
<span class="ascii-art-bg">#####*******************************************************************************************************************
###*********************************************************************************************************************
************************************************************************************************************************
************************************************************************************************************************
************************************************************************************************************************
************************************************************##*****##***************************************************
*******************************************************###%%%%%%%%%@%%#*************************************************
***********************************************+***#%%%%@@@@@@@@@@@@@@@%%%##********************************************
*******************************************+**++**%@@%%@@@@@@@@@@@@@@@@@@@@@@%#***+*++**********************************
*****************************************+******#%%@@@@@@@@@@@@@@@@@@@@@@@@@@%%#**+++++++*******************************
**************************************++++*#%%#%%@@@@@@@@%%%%@@@@@@@@@@@@@@@@%%%#**++++++++*+++*************************
****************************************++*%%@%%@@@@@@@%%@%@@@@%%%%@@@@@@@@%%%%%%**+++++++++++++************************
****************************************++*@@@@@@@@@@@@@@@@@@@@%%%%@%%%@@@@@@@%%%%***+++++++++++************************
***************************************+++#@@@@@@@@@@@@@@@@@@@%%%%%%%%%%@@@@@@@@%%###*++++++++++************************
***************************************+++#@@@@@@@@@@@@@@@@@@%%%###%#%%%%@@@@@@@@@%#*+**+++++++*************************
****************************************++#@@@@@@@@@@@@@%%%%####**###%%@@@@@@@@@@@%%%#*++++++**+************************
****************************************++#@@@@@@@@@@@@%%###***+++**+#%%%@@@@@@@@@@@@#+++++++++++++*********************
*****************************************+*#@@@@@@@@@%%###++=========*#%%%@@@@@@@@@@%*++++++++++************************
*****************************************++*%@@@@@%%%%%%%%%*+====+**###%@@@@@@@@@@@%#*++++++++++************************
****************************************++*##%@@%%##%%#%##%%#+=+*##%####%%%@@@@@@@@#**++++++++++************************
*****************************************+*###%@%###%%###*###*-+##########%%@@@@@%#*++++++++++****+++*******************
***************************************+++*#*#%@%#*++***+++**=-=++**###%####@@@@%#++++++++++++++++++++++****************
**************************************+++++**#%%%#*+======+*+--=+==+++*****#@@#*#*++++++++++++++++++++++++******+++*****
*************************************++++++**###%#*+==---=*+=--=+==--===++*#@#**#*++++++++++++++++++++++++*+++++********
**************************************++++++***#%#*++====+*+=--==+=---==++##***+*+++++++++++++++++++++++++++++**********
**************************************++++++++**###*+++=+*#%*+*#*+=====++*#*++++++++++++++++++++++++++++++++************
**************************************++++++++++*##***++++**##**+=====++*##++++++++++++++++++++++++++++++++++***********
***********************************+++*+++++++++*##***+####***+++++++++**#*++++++++++++++++++++++++++++++++*************
***********************************+++++++++++**+####*++***++++**#*+++**#*+++++++++++++++++++++++++++++++++*************
**************************************+++++++***+*####********+++++++**##*+++++++++++++++++++++****++++++++*************
********************************************+++++*#%##***++***++++++**##*++++++++++++++*+*++++***+++++++++++************
******************************************++++++**##%%#**++=====+++*####*++++++++++++++++++++++++++++++++++++++*********
*********************************************+*#@%###%%##**++++++*####*#++++++++++++++++++++++++++++++++++++++++********
**********************************************#%@%#####%%#########%##**##+++++++++++++++++++++++++++++++++++++++********
*********************************************###@%#################****%@%*+++++++++++++++++++++++++****+****++*********
********************************************###*%%#***######**++*******%@@%*+++++++++++++++++++++++++*******************
*********************************************##**##***********+*****+**##%%*+++++++++++++++++++++++++++*****************
************************************+++*******#***##**************++**###%#+*+++++++++++++++++++++++++******************
*********************************+****+*************#**+++++++++++++*****#*+***++++++++++++++++++++*********************
**************************+++++++++**#**+*+**********#*****+++++++*****+*#*+*****+++++++++++++++++**********************
********************++++*++++++++++++*****+++******++*********++++**+==+**++**+****+*++++++++++++***********************
******************++++++****+++++++++++*#*++++**+****#**++++++++=++=-=+*++++**++++++*++++++++++*************************
****************#*+++*+**++*++++++++++++**+++++**##%@@%%#*+==-=-===--++**%%*++++++++*+++++++++++************************
****************###**+++*#++#+++++++++++*****#%%%%%%%%%@%%%%#*-----=*%%%@@@@#+++++++++++++++++++++**********************
**************#*+*###*+++*#+**+++++++++++###*##*******##%%%###*----*%%%%##%%%%#**++++++++++++++++++++*******************
***************#*++*##*+++#**#+++++++++++++**++****************-:=*#%###********##++++++++++++++++++++******************
****************##*++##*++*#+#*+++++++++++++*+++***************+=#%#********++++++++++++++++++++++++++******************
*************#+***##***#**+***#++*++++++++++++++****************###********++++++++++++++++++++++++++*******************
*************#*+****##**#***#*#+++**++++++++++*++++***********###*******++*+++++++++++++++++++++++****+*****************
*************##++*****###***#*#*++***+++++++++++++++***+******#**********++++++++++++++++++++++++**#*++*****************
************#*##*+****+*##***###++****+++++++++++*++*++++*****##********+**++++++++++++++++****+******++****************
************#*###*+****++*##*###*++****+++++++++++++++*****#*#%#**********+*++++++++++++++********+*+*++****************
************#**####*+****++*#*##**++*****+++++++++++++*****#*******+******+*+++++****+*+*********+++*++*****************
************#*+**##***+*#**+**###***+*******+*+++++*+******#****++++**++++*++++++*******************+*******************
***********###++**#*****+*#*++*%#**********++*++++++*+***+****+++++++*++*+++**+*+***********#***************************
***********###*++**#*+********+#%#*************++++**+*******+*****+++*+**++****************#***************************
***********#####+++*#*++********%#***************++***+************++*****+************#***#****##****+*****************
**********##**###*++*#*+++*******%#**##***************+*************+***************#####*##**#******+******************
**********##*****##*++**++++*****##**##***************************#*+******************####*#******+********************
#*##########***+**##*++***++++****##**##*##***********************#*********************####*****++*********************
###########****++++*##*+***++++****%**###*#***********************##********************##****+++*******++**************
############*****+++**#*****++++***%#**#####**###*****##**##*##***##****##*#***********###*****+++***++*++**************
############*******++**##****++++**#%**######*#####*####**######**#%#*####*##******######*******+****+***++*************
############**********++****+*+*****%%**#%%###*#####*####**##%%#**#%###################%#********++*****+**+************
############*+**********************#%#**#%%%%#*#%##*####**####*###%###########%%%%###%##********+**********+***********
##############**********************#%@#*##%%%%#*#%######**###**###%###########%%%%%%%%##*******************++**********</span>
`};