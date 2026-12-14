const panels = {};
const sections = {
  "about": [
    "HENGLY TE · FALL 2026",
    "A little about me",
    "Suosdei! I’m Hengly, a Fulbright student from Cambodia. I’m in my second year of the MA in Teaching, Learning and Teacher Education at the University of Nebraska–Lincoln, specializing in Innovative Learning Technologies.",
    "I keep coming back to one question from teaching English in Phnom Penh. When a child opens a textbook at home and has no teacher beside them, what would help them practice on their own?",
    "Open the laptop to try my English review projects or the TV to read how my thinking changed."
  ],
  "big": [
    "SOMETHING BIG · WEEKS 12–15",
    "English practice beyond the classroom",
    "I wanted children in Cambodia to practice the English from their own textbooks at home. A teacher could also use the same activity to warm up a class.",
    [
      "EK1 · Can a child play by listening?",
      "WEEK 12 · TEACHER FEEDBACK",
      "A teacher pointed out that children could recognize a picture before they could choose a written word. She also noticed every answer in one Yes or No game was No. A child could get everything right without listening.",
      "Design note",
      "My next version should let children hear a word and tap a picture. I would mix yes and no answers, check each recording against its picture and keep Mystery Box as a hands-on classroom game.",
      "Try the EK1 activity|https://claude.ai/public/artifacts/c4492ba6-d60f-4716-b697-304ad0e4f824",
      "Watch the project video|https://www.youtube.com/watch?v=bLyw0bLIXCE"
    ],
    [
      "A textbook unit becomes a game",
      "WEEKS 13–14 · YOUNG LEARNERS",
      "I used class feedback to revise my visual design instructions and built an English unit app. The challenge was to offer variety while keeping the same target language.",
      "Design note",
      "I start with the unit objective and choose what children should do to show understanding. If I want to check listening, pictures can serve as answers without adding a reading test.",
      "Explore the unit app on Claude|https://claude.ai/artifact/49129WRLggXesrqa6NUKqd"
    ],
    [
      "YL1 Unit 8 · One lesson, two versions",
      "WEEK 15 · CODEX AND CLAUDE",
      "I tried building the same review app with two tools. The voice in the Codex version made me question whether a child could hear the target word clearly. For Claude, I combined my English review prompts with visual design guidance.",
      "Design note",
      "Try a round with the screen turned away. Can you tell which word to look for? Then check whether the picture matches. These are the checks I want to run before using either version with children.",
      "Try the Codex version|https://yl1-unit8-playground-review.pastelmoose41.chatgpt.site",
      "Compare the Claude version|https://claude.ai/artifact/BVwZPjyxaDaFSkAs1jxWn4",
      "Watch my review process|https://www.youtube.com/watch?v=8K2IXeuhYOg"
    ]
  ],
  "new": [
    "SOMETHING NEW · SMALL EXPERIMENTS",
    "What I tried this semester",
    [
      "Quizizz and a daily planner",
      "WEEK 12",
      "I used ChatGPT to help create a Quizizz link for my class. I also tried building a daily to-do app to organize my own work.",
      "Design note",
      "For a class quiz, the first test is whether a student can reach the right activity from the shared link. For a planner, I want to see today’s priorities at a glance.",
      "Explore my Week 12 prototype|https://claude.ai/artifact/F9tTg1BymViduEFcv7T7fG"
    ],
    [
      "Money Tracker",
      "WEEK 14",
      "I tried building a tool for tracking my everyday spending. It gave me a simple way to judge an AI-generated app using a task I already knew how to do.",
      "Design note",
      "My test is to enter a few sample expenses and compare the total with my own calculation. Use sample amounts if you try it.",
      "Try Money Tracker|https://my-spending-tracker.pastelmoose41.chatgpt.site"
    ],
    [
      "Learning with questions",
      "WEEK 15 · CHATGPT STUDY MODE",
      "I used Study Mode to think through how to prompt an English review app. I had to explain why students might use it independently and why I wanted different kinds of practice.",
      "Design note",
      "Asking me to explain my choice made my assumptions visible. I want to give learners that same chance to think before showing feedback.",
      "Watch the walkthrough|https://www.youtube.com/watch?v=HN_6x6ogtmE"
    ],
    [
      "This portfolio",
      "WEEK 15 · GITHUB PAGES",
      "I learned to publish a page and troubleshoot a missing character image. The picture was in the repository, but the page was looking in a different folder.",
      "Design note",
      "The objects in this room give each project a home. The four shortcuts offer a quicker route for visitors who already know what they want to read."
    ]
  ],
  "skills": [
    "TOOLBOX · SKILLS I SHARED",
    "From a prompt to a teaching resource",
    [
      "English Review App Prompts",
      "FOR ENGLISH TEACHERS",
      "I put together reusable instructions for building review games from a student book and teacher guide. The teacher supplies the unit, the learner level and the target language.",
      "Design note",
      "Keep the same objective while varying what the child does. For example, children might first pick the picture they hear and then decide if a spoken word matches a picture. Check that both tasks require listening.",
      "Read my skill share on Canvas (course login)|https://mynu.instructure.com/courses/41943/discussion_topics/771313?entryId=683083"
    ],
    [
      "Making visual choices explicit",
      "WEEK 13 · CLAUDE",
      "I used my professor’s taste-to-direction skill and class feedback to develop visual instructions for a young learner app.",
      "Design note",
      "Instead of asking for a cute interface, I can ask for one clear picture per choice, enough space to tap it and a visible replay button. A teacher can check those decisions directly.",
      "Watch the visual design demonstration|https://drive.google.com/file/d/1okyZA7M9vgc5pmM6rzZhxe8aXPLskba-/view"
    ]
  ],
  "log": [
    "PINBOARD · FALL 2026",
    "My AI learning log",
    [
      "August",
      "STARTING POINT",
      "I used AI for grammar checks, article summaries and educational apps. I also tried turning a reading into a podcast and video with NotebookLM.",
      "Open my NotebookLM project on intellectual ownership and academic debt|https://notebook.google.com/notebook/0fe42ed2-6461-499b-9313-d5e592bbf1e4",
      "Explore an early English activity|https://claude.ai/public/artifacts/60037266-dfec-4bd2-9982-944f17a44e94"
    ],
    [
      "Weeks 11–12",
      "CHANGING HOW I CHECK WORK",
      "I started giving more context in prompts and checking apps step by step. I asked ChatGPT to review a Claude app before my own review. Then a teacher caught problems in EK1 that mattered for young learners."
    ],
    [
      "Weeks 13–14",
      "BUILDING WITH FEEDBACK",
      "I turned class feedback into visual instructions for Claude. I used the new approach on an English unit and tried building Money Tracker for myself."
    ],
    [
      "Week 15",
      "LISTENING CLOSELY",
      "I compared two versions of Unit 8, explored Study Mode and built this room on GitHub Pages. The voice issue gave me a concrete question to carry forward. Can a child understand the recording without help?"
    ]
  ],
  "agents": [
    "ROBOT · MY PROGRESSION",
    "From Step 11 to Step 21",
    [
      "Step 11 · Save a useful prompt",
      "BEGINNING OF THE SEMESTER",
      "When a prompt worked well, I saved a copy to paste into a new conversation. I still had to decide what information to add for each new unit."
    ],
    [
      "Step 21 · Give a second agent a job",
      "LATER IN THE SEMESTER",
      "Claude built an activity. I asked ChatGPT to check it, then reviewed it myself. A teacher brought a different perspective by explaining what children could recognize and what they could read."
    ],
    [
      "A weekly academic job search",
      "APPLIED PROJECT · AGENT BRIEF",
      "I wrote a brief for a weekly search of selected job sites. The agent would compare postings with my CV, rank the matches and report locations, salaries, deadlines and original links in a table. It would never contact employers.",
      "Design note",
      "A ranking needs evidence. My plan is to have a second agent check the table and then verify promising positions against their original listings myself."
    ]
  ],
  "readings": [
    "BOOKSHELF · RESEARCH PRACTICE",
    "How I work with readings",
    [
      "Listening to an article",
      "NOTEBOOKLM",
      "I explored a podcast and video as ways to revisit a reading. Before using a claim in my writing, I want to find the passage in the article and check what the authors actually studied."
    ],
    [
      "From readings to a research task",
      "KOCH (2026) AND MEHRA ET AL. (2026)",
      "In my class brief, I used questions about scope, constraints and evidence to plan a weekly job search. Screening postings reminded me of screening studies for a review. Someone else should be able to see why each item was included.",
      "Open the robot to read my agent brief."
    ]
  ],
  "journey": [
    "MAP · MY LEARNING JOURNEY",
    "From Cambodia to Nebraska",
    "I earned my B.Ed. in Teaching English as a Foreign Language in Cambodia and taught in Phnom Penh. Now I’m studying innovative learning technologies at the University of Nebraska–Lincoln as a Fulbright student.",
    "<h3>MY INTERESTS</h3><ul style=\"line-height:1.6;padding-left:1.4em\"><li style=\"margin-bottom:.6em\">Integrating AI in education</li><li style=\"margin-bottom:.6em\">Educational apps for student textbooks that build independent learning for English language learners in Cambodia</li><li style=\"margin-bottom:.6em\">Innovative curriculum design</li><li style=\"margin-bottom:.6em\">Personalized and project-based learning</li></ul>"
  ],
  "reflection": [
    "FINAL REFLECTION · TEAC 960",
    "What changed in how I work",
    [
      "How did this course connect to my interests?",
      "01 · INDEPENDENT LEARNING",
      "I came into TEAC 960 wanting to build better English practice apps for children in Cambodia. Learning about the history of AI and experimenting with agentic AI helped me understand how software development is changing. Through vibe coding, I could describe an activity in everyday language, try it and revise it.",
      "The most useful moment for me came when a teacher explained that children could recognize a picture but might struggle to choose a written word. I had been thinking about the game. She was thinking about what a child would have to know to play it."
    ],
    [
      "How did my practice change?",
      "02 · FROM STEP 11 TO STEP 21",
      "At Step 11, I saved prompts that worked. By Step 21, I was giving two agents different jobs. I could ask Claude to build something and ChatGPT to check it before I reviewed it myself.",
      "The Yes or No activity showed me why my own review still matters. If every answer is No, a perfect score tells me very little about listening. I want to bring that question to my research too. What evidence would actually support the conclusion I’m drawing?"
    ],
    [
      "What comes next?",
      "03 · AUDIO AND CLASSROOM FEEDBACK",
      "I want to keep developing the textbook app. My first priority is audio. I’d like to explore funding for clearer recordings and ask teachers to review the voice, pace and picture matches.",
      "The question I want to test next is simple. Can a child listen, choose a picture and keep practicing without an adult explaining what to do?"
    ]
  ]
};

function paragraph(line) {
  if (line === 'Design note') return '<strong>Design note</strong>';
  const [label, url] = line.split('|');
  if (url) return '<p><a href="' + url + '" target="_blank" rel="noopener noreferrer">' + label + ' ↗</a></p>';
  if (line.startsWith('<h3>')) return line;
  return '<p>' + line + '</p>';
}
for (const [key, [kicker, title, ...items]] of Object.entries(sections)) {
  const body = items.map(item => {
    if (typeof item === 'string') return paragraph(item);
    const [heading, tag, ...lines] = item;
    return '<div class="project-card"><b>' + heading + '</b><small>' + tag + '</small>' + lines.map(paragraph).join('') + '</div>';
  }).join('');
  panels[key] = {kicker, title, body};
}
const modal=document.getElementById('modal');
const closeButton=document.getElementById('close-modal');
const title=document.getElementById('modal-title');
const kicker=document.getElementById('modal-kicker');
const content=document.getElementById('modal-content');
let previousFocus=null;
function openPanel(key){const panel=panels[key];if(!panel)return;previousFocus=document.activeElement;kicker.textContent=panel.kicker;title.textContent=panel.title;content.innerHTML=panel.body;modal.hidden=false;content.scrollTop=0;title.parentElement.scrollTop=0;modal.scrollTop=0;closeButton.focus();document.body.style.overflow='hidden';}
function closePanel(){modal.hidden=true;document.body.style.overflow='';if(previousFocus)previousFocus.focus();}
document.querySelectorAll('[data-panel]').forEach(button=>button.addEventListener('click',()=>openPanel(button.dataset.panel)));
closeButton.addEventListener('click',closePanel);
modal.addEventListener('click',event=>{if(event.target===modal)closePanel();});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!modal.hidden)closePanel();});
