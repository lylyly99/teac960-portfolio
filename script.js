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
    "SOMETHING BIG · ENGLISH UNIT APPS",
    "English practice beyond the classroom",
    "I wanted children in Cambodia to practice the English from their own textbooks at home. A teacher could also use the same activity to warm up a class.",
    [
      "My Body and My Feelings · EK3 Unit 3",
      "AUGUST · FIRST ENGLISH APP",
      "Design note",
      "A former colleague in Cambodia asked what I had learned at UNL. I suggested turning textbook units into games teachers could use in class and children could revisit at home. For this early teacher-led version, I made eight tap-to-start activities with stars and sound controls and shared a public link. Looking back through 10(D) 8(Re), I reached Deliver. Olmanson et al. (2026, p. 490) give me my next step. I need to watch children try the activities before I decide what to redesign.",
      "Explore an early English activity|https://claude.ai/public/artifacts/60037266-dfec-4bd2-9982-944f17a44e94"
    ],
    [
      "My Clothes Adventure · Unit 4",
      "WEEK 12 · CROSS-MODEL REVIEW",
      "Design note",
      "I wanted young learners to practice clothing words and sentences from their textbook. I changed the roles of my tools. Claude built the games and ChatGPT checked them before I reviewed them myself. This was my 10(D) 8(Re) Dog Food step, where I tried the prototype. Feng et al. (2026, p. 9) and Xu et al. (2026, p. 7) helped me see why a second model can support my review. A teacher or small group still needs to try it.",
      "Explore My Clothes Adventure|https://claude.ai/artifact/3L2XJc9AmMk1kPV29nKyzz"
    ],
    [
      "Hello! My Classroom · EK1 Unit 1",
      "WEEK 12 · TEACHER FEEDBACK",
      "Design note",
      "I wanted a short classroom vocabulary warm-up for children just beginning English. This time I shared the prototype with a teacher, moving from Deliver to Discover in 10(D) 8(Re). She pointed out that children could recognize pictures before reading the choices and that every answer in one game was No. Olmanson et al. (2026, pp. 485, 490) helped me see why a working game can miss its objective. My next revision will use picture choices, match audio to images and mix Yes and No answers.",
      "Try the EK1 activity|https://claude.ai/public/artifacts/c4492ba6-d60f-4716-b697-304ad0e4f824"
    ],
    [
      "What I Wear! · Nursery Unit 4",
      "WEEK 13 · VISUAL DESIGN",
      "Design note",
      "Class feedback prompted me to rethink how I designed clothing games for nursery children. I used my professor’s taste-to-direction skill and chose the illustrations with Claude during development. I added replayable audio and Teacher Help on each screen. This 10(D) 8(Re) redesign moved my review earlier. Kazemitabaar et al. (2024, p. 2) helped explain why checking in stages gave me more control. My final check took about ten minutes, down from about an hour on earlier builds.",
      "Explore the nursery prototype|https://claude.ai/artifact/8FE89L8mWrrDKGwyK7r7WQ",
      "Watch my Week 13 project video|https://www.youtube.com/watch?v=bLyw0bLIXCE"
    ],
    [
      "I Am Hungry! · Unit 7",
      "WEEK 14 · TEACHER-LED WARM-UPS",
      "Design note",
      "I wanted teachers to turn the food lessons on pages 55–63 into quick warm-ups. I used my reusable prompt skill to map textbook objectives to ten activities, chose an illustration style and added Bao as a guide. Lucas (2026, p. 7) helped me explain why I let teachers choose the activity order. They know what their class needs that day. I reached Develop in 10(D) 8(Re). My next step is to check the answers, sound and screen fit in all ten games.",
      "Explore the unit app on Claude|https://claude.ai/artifact/49129WRLggXesrqa6NUKqd"
    ],
    [
      "Playground Quest · Unit 8",
      "WEEK 15 · CODEX AND CLAUDE",
      "Design note",
      "I wanted children to review playground language at home or in class. I built versions of the same unit in Codex and Claude. When I heard a serious voice problem in the Codex version, I compared the two builds. I used both visual guidance and my textbook prompt skill in Claude. This was the Discover and Re-derive part of 10(D) 8(Re). Chou et al. (2026, p. 1) helped me interpret the variation. Olmanson et al. (2026, p. 492) informed my next test on learners’ actual devices.",
      "Try the Codex version|https://yl1-unit8-playground-review.pastelmoose41.chatgpt.site",
      "Compare the Claude version|https://claude.ai/artifact/BVwZPjyxaDaFSkAs1jxWn4",
      "Watch my review process|https://www.youtube.com/watch?v=8K2IXeuhYOg"
    ],
    [
      "I Love My Family! · Unit 5",
      "DESIGN RESEARCH · DATE UNRECORDED",
      "Design note",
      "Our course asked what educators without programming experience could build. I chose family vocabulary, grammar and letter sounds as a test. I made six three-to-five-minute games with class stars and teacher controls, then shared a public version. That took me through Deliver in 10(D) 8(Re). Fawzy et al. (2026, p. 1) helped me recognize the limits of my technical review. I still need to test each game on a classroom device and observe how children respond.",
      "Try the family warm-ups|https://claude.ai/public/artifacts/14aa07b1-aefb-4858-ac3c-2c1a9d696d42"
    ]
  ],
  "new": [
    "SOMETHING NEW · SEPTEMBER–DECEMBER",
    "What I tried this semester",
    [
      "NotebookLM · A reading in two formats",
      "SEPTEMBER 2 · STUDY EXPERIMENT",
      "Design note",
      "I wanted another way to revisit a course article. This time I started with a PDF instead of a textbook game. I generated a podcast and a short video, then compared the discussion with my own reading. The debate made the ideas easier to follow, but it left some points out and added others. The article itself was my reference for checking the summaries. I used a simple read, listen and compare process.",
      "Open my NotebookLM project on intellectual ownership and academic debt|https://notebook.google.com/notebook/0fe42ed2-6461-499b-9313-d5e592bbf1e4"
    ],
    [
      "Qualtrics · Setting up a survey",
      "OCTOBER 29 · RESEARCH TOOL",
      "Design note",
      "I wanted to save time entering survey questions. I used Claude Cowork in the browser to transfer them into Qualtrics. This was my first pass at delegating data entry. My log records the setup, with no completed revision cycle. Looking back, Suchikova et al. (2026, p. 22) give me a check for the next pass. I would compare each item and response option with the original questionnaire before using it."
    ],
    [
      "Quizizz · A class reading quiz",
      "WEEK 12 · TEACHING ASSISTANT PROJECT",
      "Design note",
      "I wanted my class to practice ideas from an assigned reading. I gave ChatGPT the reading website, had it draft 20 questions, set the timing myself and shared the quiz link. In 10(D) 8(Re) terms, I moved from Define to Develop and Deliver. Suchikova et al. (2026, p. 22) helped me identify what I still need to check. I plan to answer every item, verify the key against the reading and use class responses to revise confusing questions."
    ],
    [
      "Daily planner",
      "WEEK 12 · PERSONAL TOOL",
      "Design note",
      "Seeing classmates build planners made me want one for organizing my own week. I tried a two-step process. ChatGPT drafted the prompt and Claude built the prototype. Unlike the quiz, this experiment came from a practical need and peer examples. I used my own schedule as the design brief, with no formal educational framework or reading recorded.",
      "Explore my Week 12 prototype|https://claude.ai/artifact/F9tTg1BymViduEFcv7T7fG"
    ],
    [
      "Money Tracker",
      "WEEK 14 · PERSONAL TOOL",
      "Design note",
      "I wanted to keep track of everyday spending. I used an AI-assisted prototype to explore a simpler task than my classroom games. My next check is to enter sample expenses and compare the total with my own calculation. This was a personal experiment. My notes record no formal framework or educational reading for it.",
      "Try Money Tracker|https://my-spending-tracker.pastelmoose41.chatgpt.site"
    ],
    [
      "ChatGPT Study Mode",
      "WEEK 15 · LEARNING EXPERIMENT",
      "Design note",
      "I wanted to learn how to write a better prompt for a textbook app. Instead of starting with a generated prompt, I answered questions, explained my choices and used feedback to reconsider what independent practice should look like. Shen and Tamkin (2026, pp. 1–2) and Buçinca et al. (2021, p. 188) helped me reflect on the trade-off. Asking learners to think first can support learning, but too many interruptions may discourage them.",
      "Watch the walkthrough|https://www.youtube.com/watch?v=HN_6x6ogtmE"
    ],
    [
      "This interactive portfolio",
      "WEEK 15 · GITHUB PAGES",
      "Design note",
      "I wanted classmates to explore my semester through a study room. I built a clickable page, published it and tried opening the projects myself. A missing character led me to correct the image path. When the TV covered the robot, I moved the robot and retested both buttons. I used a build, publish and test cycle. Looking back, these fixes illustrate Olmanson et al.’s (2026, p. 492) point about testing where visitors actually use a prototype."
    ]
  ],
  "skills": [
    "TOOLBOX · SKILLS I SHARED",
    "From a prompt to a teaching resource",
    [
      "English Review App Prompts",
      "FOR ENGLISH TEACHERS",
      "Design note",
      "I kept repeating the same textbook instructions for each app, so I saved them as a skill for English teachers. I mapped activities to objectives, added audio rules and shared the skill with my class. In 10(D) 8(Re), this was Deposit and Re-disseminate. Lyu et al. (2026, p. 5) inspired my next improvement. I want to track versions and compare their results on the same unit.",
      "Read my skill share on Canvas (course login)|https://mynu.instructure.com/courses/41943/discussion_topics/771313?entryId=683083"
    ],
    [
      "Making visual choices explicit",
      "WEEK 13 · CLAUDE",
      "Design note",
      "Class feedback led me to adapt my professor’s taste-to-direction skill for young learners. I tried making decisions about pictures and controls while Claude was building the app. Huang et al. (2025, p. 2) helped me understand this shift toward planning and supervising. I now ask for a clear picture per choice and an easy-to-find replay button.",
      "Watch the visual design demonstration|https://drive.google.com/file/d/1okyZA7M9vgc5pmM6rzZhxe8aXPLskba-/view"
    ]
  ],
  "log": [
    "PINBOARD · FALL 2026",
    "My AI learning log",
    [
      "August",
      "STARTING POINT",
      "I used AI for grammar checks, article summaries and educational apps. I shared an early English app for young learners.",
      "Explore an early English activity|https://claude.ai/public/artifacts/60037266-dfec-4bd2-9982-944f17a44e94"
    ],
    [
      "September 2",
      "NOTEBOOKLM",
      "I made a podcast and video from a reading and compared them with the article.",
      "Open my NotebookLM project on intellectual ownership and academic debt|https://notebook.google.com/notebook/0fe42ed2-6461-499b-9313-d5e592bbf1e4"
    ],
    [
      "October 29",
      "QUALTRICS",
      "I used Claude Cowork to enter survey questions in Qualtrics."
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
// The Week 13 nursery project appears in both categories and once in the timeline.
sections.new.splice(6, 0, sections.big[6]);
for (const [key, [kicker, title, ...items]] of Object.entries(sections)) {
  const body = items.map(item => {
    if (typeof item === 'string') return paragraph(item);
    const [heading, tag, ...lines] = item;
    return '<div class="project-card"><b>' + heading + '</b><small>' + tag + '</small>' + lines.map(paragraph).join('') + '</div>';
  }).join('');
  panels[key] = {kicker, title, body};
}
panels.timeline = {kicker:"PROJECT DESIGN NOTES · FALL 2026", title:"How my process changed", body:"<p>I started with a teacher-led game, then tried new ways to check my work. These projects follow my course log. I grouped work from the same week together. Where I mention 10(D) 8(Re), I’m using the design framework from Olmanson et al. (2026).</p>" + [sections.big[3],sections.new[2],sections.new[3],sections.new[4],sections.new[5],sections.big[4],sections.big[5],sections.big[6],sections.new[7],sections.big[7],sections.new[8],sections.big[8],sections.new[9],sections.big[9]].map(([heading,tag,...lines]) => '<div class="project-card"><b>' + heading + '</b><small>' + tag + '</small>' + lines.map(paragraph).join("") + '</div>').join("")};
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
