import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const outDir = path.resolve(__dirname, '../public/data');
fs.mkdirSync(outDir, { recursive: true });

// 10 Practical Contexts × 4 Distinct Communication Skills = 40 Distinct Skills
// × 10 Distinct Scenarios per Skill = 400 Base Scenarios
// × 3 Calibrated Levels (Beginner, Intermediate, Advanced) = 1,200 Distinct Lessons!
const CONTEXTS = [
  {
    id: 'college-class',
    name: 'College Class & Lectures',
    nameTa: 'கல்லூரி வகுப்பு மற்றும் விரிவுரைகள்',
    goal: 'college',
    learnerTypes: ['school', 'college', 'professor'],
    role: 'professor',
    speakerA: 'Anitha',
    speakerARole: 'Student',
    speakerB: 'Dr. Ramesh',
    speakerBRole: 'Professor',
    vocabPool: [
      { word: 'Lecture', pronunciation: 'LEK-cher', tamil: 'விரிவுரை', pos: 'noun', ex: 'Today’s lecture explained core concepts clearly.' },
      { word: 'Clarify', pronunciation: 'KLAIR-uh-fye', tamil: 'தெளிவுபடுத்து', pos: 'verb', ex: 'Could you clarify this formula once more?' },
      { word: 'Take notes', pronunciation: 'tayk nohts', tamil: 'குறிப்பெடு', pos: 'phrase', ex: 'I take notes using short bullet points.' },
      { word: 'Participate', pronunciation: 'par-TIS-uh-payt', tamil: 'பங்கேற்கவும்', pos: 'verb', ex: 'Try to participate in every class discussion.' },
      { word: 'Example', pronunciation: 'ig-ZAM-puhl', tamil: 'உதாரணம்', pos: 'noun', ex: 'A simple example makes theory easy to remember.' },
      { word: 'Syllabus', pronunciation: 'SIL-uh-buhs', tamil: 'பாடத்திட்டம்', pos: 'noun', ex: 'We reviewed the semester syllabus on Monday.' },
    ],
    skills: [
      { name: 'Asking for clarification in class', nameTa: 'வகுப்பில் விளக்கம் கேட்பது', grammar: 'Polite Questions (Could you / Would you)', pattern: 'Excuse me, could you please + base verb…?', exTa: 'மன்னிக்கவும், தயவுசெய்து மீண்டும் விளக்க முடியுமா?' },
      { name: 'Answering lecture questions aloud', nameTa: 'வகுப்புக் கேள்விகளுக்குப் பதிலளிப்பது', grammar: 'Simple Present & Connectors', pattern: 'In my understanding, … because …', exTa: 'என் புரிதலின்படி, ... ஏனென்றால் ...' },
      { name: 'Summarizing lecture key points', nameTa: 'பாடத்தின் முக்கியக் கருத்துகளைச் சுருக்குவது', grammar: 'Sequence Words (First / Next / Finally)', pattern: 'The main takeaway from today’s lecture is…', exTa: 'இன்றைய விரிவுரையின் முக்கியக் கருத்து…' },
      { name: 'Participating in classroom debates', nameTa: 'வகுப்பறை விவாதங்களில் பங்கேற்பது', grammar: 'Opinion & Contrast (However / While)', pattern: 'While I see that point, I also think…', exTa: 'அந்தக் கருத்து புரிகிறது; இருப்பினும் நான் நினைப்பது…' },
    ],
    scenarios: [
      'a difficult formula on the board',
      'a fast-paced economics lecture',
      'an assignment instruction slide',
      'a case study about local business',
      'a new chapter in computer networks',
      'a question on exam grading criteria',
      'a reading summary from the textbook',
      'a surprise pop quiz review',
      'comparing two scientific theories',
      'connecting lecture ideas to real life',
    ],
  },
  {
    id: 'professor-office-hour',
    name: 'Professor Office Hours & Teaching',
    nameTa: 'பேராசிரியர் வழிகாட்டல் & கற்பித்தல்',
    goal: 'teaching',
    learnerTypes: ['college', 'professor'],
    role: 'professor',
    speakerA: 'Karthik',
    speakerARole: 'Student / Scholar',
    speakerB: 'Prof. Lakshmi',
    speakerBRole: 'Professor',
    vocabPool: [
      { word: 'Feedback', pronunciation: 'FEED-bak', tamil: 'பின்னூட்டம்', pos: 'noun', ex: 'Your feedback helped strengthen my literature review.' },
      { word: 'Research', pronunciation: 'ri-SERCH', tamil: 'ஆராய்ச்சி', pos: 'noun', ex: 'Our research focuses on rural education.' },
      { word: 'Revision', pronunciation: 'ri-VIZH-uhn', tamil: 'திருத்தம் / மீள்பார்வை', pos: 'noun', ex: 'One more revision will sharpen the argument.' },
      { word: 'Mentor', pronunciation: 'MEN-tor', tamil: 'வழிகாட்டி', pos: 'noun', ex: 'A good mentor listens before advising.' },
      { word: 'Citation', pronunciation: 'sye-TAY-shuhn', tamil: 'மேற்கோள் குறிப்பு', pos: 'noun', ex: 'Every data point needs an accurate citation.' },
      { word: 'Methodology', pronunciation: 'meth-uh-DOL-uh-jee', tamil: 'ஆய்வு முறை', pos: 'noun', ex: 'Explain why you chose this methodology.' },
    ],
    skills: [
      { name: 'Requesting guidance from a professor', nameTa: 'பேராசிரியரிடம் வழிகாட்டல் கேட்பது', grammar: 'Modal Requests (May I / Would it be possible)', pattern: 'Would you have ten minutes to review…?', exTa: '… ஐப் பார்க்க பத்து நிமிடங்கள் கிடைக்குமா?' },
      { name: 'Explaining research & thesis progress', nameTa: 'ஆராய்ச்சி முன்னேற்றத்தை விளக்குவது', grammar: 'Present Perfect (have completed / have found)', pattern: 'So far, I have completed … and next I plan to…', exTa: 'இதுவரை நான் … முடித்துள்ளேன்; அடுத்து … திட்டமிட்டுள்ளேன்.' },
      { name: 'Explaining complex ideas to students', nameTa: 'மாணவர்களுக்கு எளிதாகக் கற்பிப்பது', grammar: 'Imperatives & Clear Signposting', pattern: 'Think of it like … — step one is…', exTa: 'இதை … போல நினைத்துக்கொள்ளுங்கள் — முதல் படி…' },
      { name: 'Giving constructive academic feedback', nameTa: 'ஆக்கப்பூர்வமான கல்விப் பின்னூட்டம் அளிப்பது', grammar: 'Balanced Clauses (Strength + Suggestion)', pattern: 'Your section on … is strong; to improve, consider…', exTa: '… பகுதி நன்றாக உள்ளது; மேலும் சிறப்பாக்க…' },
    ],
    scenarios: [
      'a draft research proposal',
      'a missed deadline extension request',
      'choosing a final-year dissertation topic',
      'a recommendation letter request',
      'interpreting survey results honestly',
      'correcting weak citations in an essay',
      'simplifying a technical concept for freshers',
      'handling low student engagement online',
      'guiding an anxious student before exams',
      'preparing a faculty seminar handout',
    ],
  },
  {
    id: 'study-group',
    name: 'Study Group & Peer Learning',
    nameTa: 'கூட்டுப் படிப்பு மற்றும் நண்பர்கள் குழு',
    goal: 'college',
    learnerTypes: ['school', 'college'],
    role: 'classmate',
    speakerA: 'Divya',
    speakerARole: 'Group Member',
    speakerB: 'Arun',
    speakerBRole: 'Classmate',
    vocabPool: [
      { word: 'Divide', pronunciation: 'di-VYDE', tamil: 'பிரித்துக்கொள்', pos: 'verb', ex: 'Let us divide the chapters evenly today.' },
      { word: 'Schedule', pronunciation: 'SKED-jool', tamil: 'அட்டவணை', pos: 'noun', ex: 'Can we agree on a realistic study schedule?' },
      { word: 'Quiz', pronunciation: 'kwiz', tamil: 'வினாடிவினா', pos: 'noun', ex: 'Let us quiz each other on key definitions.' },
      { word: 'Explain', pronunciation: 'ik-SPLAYN', tamil: 'விளக்கு', pos: 'verb', ex: 'Could you explain that diagram in simple words?' },
      { word: 'Collaborate', pronunciation: 'kuh-LAB-uh-rayt', tamil: 'இணைந்து செயல்படு', pos: 'verb', ex: 'We learn faster when we collaborate respectfully.' },
      { word: 'Deadline', pronunciation: 'DED-lyne', tamil: 'காலக்கெடு', pos: 'noun', ex: 'Our submission deadline is Friday afternoon.' },
    ],
    skills: [
      { name: 'Planning group study sessions', nameTa: 'குழுப் படிப்பு நேரத்தைத் திட்டமிடுவது', grammar: 'Suggestions (Let’s / Shall we / How about)', pattern: 'Shall we meet at … and cover … first?', exTa: 'நாம் … மணிக்கு சந்தித்து முதலில் … படிப்போமா?' },
      { name: 'Dividing assignment responsibilities', nameTa: 'பணிகளைப் பகிர்ந்து கொள்வது', grammar: 'Future Intent (will / going to)', pattern: 'I can take care of … if you handle…', exTa: 'நீங்கள் … செய்தால், நான் … பார்த்துக்கொள்கிறேன்.' },
      { name: 'Helping a classmate understand a topic', nameTa: 'நண்பருக்கு ஒரு பாடத்தைப் புரிய வைப்பது', grammar: 'Cause & Effect (so / because / therefore)', pattern: 'The reason this works is because…', exTa: 'இது வேலை செய்யக் காரணம்…' },
      { name: 'Resolving group delays kindly', nameTa: 'குழுத் தாமதங்களை அன்பாகத் தீர்ப்பது', grammar: 'Gentle Advice (should / maybe we could)', pattern: 'To stay on track, maybe we could…', exTa: 'நேரத்திற்குள் முடிக்க, நாம் … செய்யலாமா?' },
    ],
    scenarios: [
      'preparing for a midterm math exam',
      'building a shared slide deck',
      'fixing conflicting notes from two lectures',
      'practicing English speaking before viva',
      'assigning parts of a history report',
      'catching up a teammate who was absent',
      'setting a weekend Zoom revision call',
      'checking grammar in a group essay',
      'staying focused without phone distractions',
      'combining three drafts into one report',
    ],
  },
  {
    id: 'lab-project-review',
    name: 'Lab & Project Review',
    nameTa: 'ஆய்வகம் மற்றும் திட்ட மதிப்பாய்வு',
    goal: 'college',
    learnerTypes: ['college', 'professor', 'professional'],
    role: 'professor',
    speakerA: 'Praveen',
    speakerARole: 'Project Lead',
    speakerB: 'Dr. Senthil',
    speakerBRole: 'Evaluator',
    vocabPool: [
      { word: 'Prototype', pronunciation: 'PROH-tuh-type', tamil: 'முன்மாதிரி', pos: 'noun', ex: 'Our working prototype passed three user tests.' },
      { word: 'Observation', pronunciation: 'ob-zer-VAY-shuhn', tamil: 'கூர்நோக்கு / அவதானிப்பு', pos: 'noun', ex: 'Record every observation accurately in the log.' },
      { word: 'Constraint', pronunciation: 'kuhn-STRAYNT', tamil: 'வரம்பு / தடை', pos: 'noun', ex: 'Budget was our biggest constraint this month.' },
      { word: 'Demo', pronunciation: 'DEM-oh', tamil: 'செயல்முறை விளக்கம்', pos: 'noun', ex: 'We kept the live demo under three minutes.' },
      { word: 'Test', pronunciation: 'test', tamil: 'சோதனை', pos: 'verb', ex: 'We will test edge cases tomorrow morning.' },
      { word: 'Result', pronunciation: 'ri-ZULT', tamil: 'முடிவு', pos: 'noun', ex: 'Our final result matched the hypothesis.' },
    ],
    skills: [
      { name: 'Explaining project objectives clearly', nameTa: 'திட்டத்தின் நோக்கத்தைத் தெளிவாக விளக்குவது', grammar: 'Infinitives of Purpose (to + verb)', pattern: 'The aim of this project is to … for…', exTa: 'இந்தத் திட்டத்தின் நோக்கம் … செய்வதாகும்.' },
      { name: 'Reporting test results and findings', nameTa: 'சோதனை முடிவுகளை அறிவிப்பது', grammar: 'Past Simple & Passive Voice', pattern: 'When we tested …, the result showed…', exTa: 'நாம் … சோதித்தபோது, முடிவு … காட்டியது.' },
      { name: 'Handling unexpected demo questions', nameTa: 'எதிர்பாராத மதிப்பாய்வுக் கேள்விகளைச் சமாளிப்பது', grammar: 'Buying Time & Honest Framing', pattern: 'That is a fair question; based on our tests…', exTa: 'அது நல்ல கேள்வி; எங்கள் சோதனையின்படி…' },
      { name: 'Discussing limitations and next steps', nameTa: 'வரம்புகளையும் அடுத்த படிகளையும் கூறுவது', grammar: 'Conditionals (If we had / Going forward)', pattern: 'One limitation is …; next, we plan to…', exTa: 'ஒரு வரம்பு …; அடுத்து நாங்கள் … திட்டமிட்டுள்ளோம்.' },
    ],
    scenarios: [
      'a solar-powered sensor demo',
      'a web app login bug during review',
      'an unexpected chemistry color change',
      'comparing two machine learning models',
      'explaining data cleaning choices',
      'defending your choice of sample size',
      'missing equipment in the lab',
      'walking through a database schema',
      'proposing phase-two improvements',
      'summarizing a capstone poster in 90 seconds',
    ],
  },
  {
    id: 'campus-events',
    name: 'Campus Events & Clubs',
    nameTa: 'கல்லூரி நிகழ்வுகள் மற்றும் மன்றங்கள்',
    goal: 'daily_conversation',
    learnerTypes: ['school', 'college'],
    role: 'classmate',
    speakerA: 'Meena',
    speakerARole: 'Club Coordinator',
    speakerB: 'Vikram',
    speakerBRole: 'Volunteer',
    vocabPool: [
      { word: 'Audience', pronunciation: 'AW-dee-uhns', tamil: 'பார்வையாளர்கள்', pos: 'noun', ex: 'Greet the audience warmly before starting.' },
      { word: 'Volunteer', pronunciation: 'vol-uhn-TEER', tamil: 'தன்னார்வலர்', pos: 'noun', ex: 'Twelve volunteers managed the registration desk.' },
      { word: 'Announcement', pronunciation: 'uh-NOWNS-muhnt', tamil: 'அறிவிப்பு', pos: 'noun', ex: 'Keep the stage announcement short and energetic.' },
      { word: 'Stage', pronunciation: 'stayj', tamil: 'மேடை', pos: 'noun', ex: 'She walked onto the stage with a calm smile.' },
      { word: 'Sponsor', pronunciation: 'SPON-ser', tamil: 'ஆதரவாளர்', pos: 'noun', ex: 'We thanked every local sponsor publicly.' },
      { word: 'Coordinate', pronunciation: 'koh-OR-duh-nayt', tamil: 'ஒருங்கிணை', pos: 'verb', ex: 'I will coordinate the microphone check.' },
    ],
    skills: [
      { name: 'Welcoming guests and speakers', nameTa: 'விருந்தினர்களையும் பேச்சாளர்களையும் வரவேற்பது', grammar: 'Polite Imperatives & Warm Greetings', pattern: 'Welcome everyone — it is our pleasure to host…', exTa: 'அனைவருக்கும் வணக்கம் — … வரவேற்பதில் மகிழ்ச்சி.' },
      { name: 'Giving short event announcements', nameTa: 'சுருக்கமான நிகழ்வு அறிவிப்புகளை வழங்குவது', grammar: 'Prepositions of Time & Place (at / on / in)', pattern: 'The session begins at … in … on…', exTa: 'நிகழ்வு … மணிக்கு … அரங்கில் தொடங்குகிறது.' },
      { name: 'Coordinating volunteer teams calmly', nameTa: 'தன்னார்வலர் குழுவை ஒருங்கிணைப்பது', grammar: 'Modals of Duty & Help (can / could / need to)', pattern: 'Could you take charge of … while I handle…?', exTa: 'நான் … பார்க்கும்போது நீங்கள் … பொறுப்பேற்க முடியுமா?' },
      { name: 'Introducing yourself and networking', nameTa: 'நிகழ்வில் அறிமுகமாகிப் பழகுவது', grammar: 'Follow-up Questions (What brought you / How long)', pattern: 'Hi, I am … — what brought you to today’s event?', exTa: 'வணக்கம், நான் … — இன்றைய நிகழ்விற்கு எப்படி வந்தீர்கள்?' },
    ],
    scenarios: [
      'hosting a department symposium',
      'inviting a chief guest to the stage',
      'announcing a venue change quickly',
      'running an English speaking club icebreaker',
      'welcoming alumni back to campus',
      'delivering a crisp vote of thanks',
      'handling a microphone audio glitch',
      'introducing a hackathon team pitch',
      'recruiting first-year club volunteers',
      'thanking judges at a cultural contest',
    ],
  },
  {
    id: 'internship-prep',
    name: 'Internship & Career Prep',
    nameTa: 'பயிற்சிப் பணி (Internship) மற்றும் தொழில் தயாரிப்பு',
    goal: 'interview',
    learnerTypes: ['college', 'professional'],
    role: 'interviewer',
    speakerA: 'Sneha',
    speakerARole: 'Intern',
    speakerB: 'Arvind',
    speakerBRole: 'Recruiter / Mentor',
    vocabPool: [
      { word: 'Internship', pronunciation: 'IN-tern-ship', tamil: 'பயிற்சிப் பணி', pos: 'noun', ex: 'My summer internship taught me real teamwork.' },
      { word: 'Initiative', pronunciation: 'i-NISH-uh-tiv', tamil: 'முன்முயற்சி', pos: 'noun', ex: 'Mentors notice interns who show initiative.' },
      { word: 'Portfolio', pronunciation: 'port-FOH-lee-oh', tamil: 'பணித்தொகுப்பு', pos: 'noun', ex: 'I shared two live projects in my portfolio.' },
      { word: 'Apply', pronunciation: 'uh-PLYE', tamil: 'விண்ணப்பி', pos: 'verb', ex: 'I want to apply my classroom learning here.' },
      { word: 'Exposure', pronunciation: 'ik-SPOH-zher', tamil: 'நடைமுறை அனுபவம்', pos: 'noun', ex: 'This role offers great industry exposure.' },
      { word: 'Reflect', pronunciation: 'ri-FLEKT', tamil: 'சிந்தித்துப் பார்', pos: 'verb', ex: 'Take five minutes weekly to reflect on growth.' },
    ],
    skills: [
      { name: 'Introducing yourself as an applicant', nameTa: 'விண்ணப்பதாரராக அறிமுகமாகுவது', grammar: 'Present → Past → Future Framing', pattern: 'I am currently studying …, previously built …, and aim to…', exTa: 'நான் தற்போது … படித்து, முன்பு … உருவாக்கி, அடுத்து … விரும்புகிறேன்.' },
      { name: 'Asking smart mentor questions', nameTa: 'வழிகாட்டியிடம் நல்ல கேள்விகள் கேட்பது', grammar: 'Indirect Questions (Could you tell me how)', pattern: 'Could you share what success looks like in week four?', exTa: 'நான்காவது வாரத்தில் நல்ல முன்னேற்றம் எப்படி இருக்கும்?' },
      { name: 'Describing internship achievements', nameTa: 'பயிற்சிப் பணி சாதனைகளை விளக்குவது', grammar: 'Action Verbs in Past Simple', pattern: 'I streamlined …, which reduced … by…', exTa: 'நான் … மேம்படுத்தியதால் … குறைந்தது.' },
      { name: 'Writing polite follow-up messages', nameTa: 'பணிவான தொடர் செய்திகள் எழுதுவது', grammar: 'Formal Email Register', pattern: 'Thank you for your time yesterday — I wanted to follow up on…', exTa: 'நேற்றைய நேரத்திற்கு நன்றி — … குறித்து அறிய எழுதுகிறேன்.' },
    ],
    scenarios: [
      'a LinkedIn outreach message to an alum',
      'a first-day intern desk introduction',
      'explaining a gap in your resume honestly',
      'asking for a mid-internship performance check',
      'walking a mentor through your GitHub project',
      'requesting feedback on a weak draft task',
      'sharing your weekly intern learning log',
      'declining an overlapping shift politely',
      'presenting your final internship takeaway',
      'following up one week after applying',
    ],
  },
  {
    id: 'team-meetings',
    name: 'Team Meetings & Updates',
    nameTa: 'குழுக் கூட்டங்கள் மற்றும் பணி நிலைத் தகவல்கள்',
    goal: 'workplace',
    learnerTypes: ['college', 'professor', 'professional'],
    role: 'colleague',
    speakerA: 'Deepak',
    speakerARole: 'Team Member',
    speakerB: 'Nandhini',
    speakerBRole: 'Product Peer',
    vocabPool: [
      { word: 'Update', pronunciation: 'UP-dayt', tamil: 'புதிய நிலைத் தகவல்', pos: 'noun', ex: 'Here is a quick update on the dashboard.' },
      { word: 'Blocker', pronunciation: 'BLOK-er', tamil: 'தடை / சிக்கல்', pos: 'noun', ex: 'Our main blocker is waiting for API access.' },
      { word: 'Agenda', pronunciation: 'uh-JEN-duh', tamil: 'கூட்ட நிரல்', pos: 'noun', ex: 'Let us stick to today’s three-item agenda.' },
      { word: 'Action item', pronunciation: 'AK-shuhn EYE-tuhm', tamil: 'அடுத்தகட்டப் பணி', pos: 'noun', ex: 'I will note every action item and owner.' },
      { word: 'Consensus', pronunciation: 'kuhn-SEN-suhs', tamil: 'ஒருமித்த முடிவு', pos: 'noun', ex: 'We reached consensus on the release date.' },
      { word: 'Align', pronunciation: 'uh-LYNE', tamil: 'ஒரே புரிதலுக்கு வா', pos: 'verb', ex: 'Let us align on priorities before Friday.' },
    ],
    skills: [
      { name: 'Giving concise stand-up updates', nameTa: 'சுருக்கமான தினசரி பணி நிலையைச் சொல்வது', grammar: 'Yesterday / Today / Blockers Structure', pattern: 'Yesterday I finished …; today I am focusing on…', exTa: 'நேற்று … முடித்தேன்; இன்று … கவனம் செலுத்துகிறேன்.' },
      { name: 'Sharing ideas without interrupting', nameTa: 'குறுக்கிடாமல் கருத்துகளைப் பகிர்வது', grammar: 'Softening Language (might / could / quick thought)', pattern: 'Adding to that point, one idea we might try is…', exTa: 'அந்தக் கருத்துடன், நாம் முயற்சிக்கக்கூடிய ஒரு யோசனை…' },
      { name: 'Disagreeing politely in discussions', nameTa: 'மரியாதையுடன் மாற்றுக் கருத்தைக் கூறுவது', grammar: 'Concessive Clauses (While / Although)', pattern: 'I appreciate that idea; however, another risk is…', exTa: 'அந்த யோசனை நல்லது; இருப்பினும் ஒரு சிறிய சவால்…' },
      { name: 'Summarizing decisions and owners', nameTa: 'முடிவுகளையும் பொறுப்பாளர்களையும் சுருக்குவது', grammar: 'Reported Speech & Future Will', pattern: 'Just to recap, Priya will handle … by…', exTa: 'சுருக்கமாக, பிரியா … ஐ … தேதிக்குள் முடிப்பார்.' },
    ],
    scenarios: [
      'a Monday morning sprint stand-up',
      'proposing a simpler workflow tool',
      'flagging an API dependency blocker',
      'joining a hybrid video call smoothly',
      'handling two teammates talking at once',
      'asking to revisit a decision respectfully',
      'confirming ownership of three action items',
      'presenting a five-minute demo slide',
      'pushing back on an extra meeting request',
      'sending a crisp post-meeting recap note',
    ],
  },
  {
    id: 'manager-checkin',
    name: 'Manager Check-Ins & Reviews',
    nameTa: 'மேலாளர் சந்திப்புகள் மற்றும் பணி மதிப்பீடு',
    goal: 'workplace',
    learnerTypes: ['professional', 'professor'],
    role: 'manager',
    speakerA: 'Harish',
    speakerARole: 'Associate',
    speakerB: 'Kavitha',
    speakerBRole: 'Manager',
    vocabPool: [
      { word: 'Priority', pronunciation: 'prye-OR-uh-tee', tamil: 'முன்னுரிமை', pos: 'noun', ex: 'Which of these two tasks is top priority?' },
      { word: 'Workload', pronunciation: 'WERK-lohd', tamil: 'பணிச்சுமை', pos: 'noun', ex: 'I want to flag my workload early this week.' },
      { word: 'Milestone', pronunciation: 'MYLE-stohn', tamil: 'மைல்கல்', pos: 'noun', ex: 'We reached our Q2 milestone ahead of plan.' },
      { word: 'Ownership', pronunciation: 'OH-ner-ship', tamil: 'பொறுப்பேற்பு', pos: 'noun', ex: 'She took full ownership of the migration.' },
      { word: 'Transparent', pronunciation: 'trans-PAIR-uhnt', tamil: 'வெளிப்படையான', pos: 'adj', ex: 'Stay transparent about delays early.' },
      { word: 'Growth', pronunciation: 'grohth', tamil: 'வளர்ச்சி', pos: 'noun', ex: 'This quarter helped my leadership growth.' },
    ],
    skills: [
      { name: 'Discussing workload and priorities', nameTa: 'பணிச்சுமை மற்றும் முன்னுரிமைகளைப் பேசுவது', grammar: 'Comparatives & Polite Trade-offs', pattern: 'If I prioritize …, then … may shift to…', exTa: 'நான் … க்கு முன்னுரிமை அளித்தால், … சற்று தாமதமாகலாம்.' },
      { name: 'Reporting delays with solutions', nameTa: 'தாமதங்களைத் தீர்வுடன் தெரிவிப்பது', grammar: 'Cause, Impact & Next Step', pattern: 'We hit a delay due to …; my plan to recover is…', exTa: '… காரணமாக தாமதம் ஏற்பட்டது; சரிசெய்ய என் திட்டம்…' },
      { name: 'Receiving feedback gracefully', nameTa: 'பின்னூட்டத்தை அமைதியாக ஏற்றுக்கொள்வது', grammar: 'Active Listening & Reflective Replies', pattern: 'Thank you for flagging that — I will apply it by…', exTa: 'சுட்டிக்காட்டியதற்கு நன்றி — இதை … மூலம் சரிசெய்கிறேன்.' },
      { name: 'Asking for training and career growth', nameTa: 'பயிற்சி மற்றும் பதவி வளர்ச்சி கேட்பது', grammar: 'Conditional Requests (Would it make sense to)', pattern: 'To contribute more broadly, I would love to learn…', exTa: 'இன்னும் சிறப்பாகப் பணியாற்ற நான் … கற்க விரும்புகிறேன்.' },
    ],
    scenarios: [
      'negotiating a realistic project deadline',
      'asking for help during peak workload',
      'sharing quarterly achievements with numbers',
      'responding calmly to critical feedback',
      'requesting remote-work flexibility for one day',
      'discussing a new cross-team responsibility',
      'admitting a mistake without blaming others',
      'setting two clear goals for the next quarter',
      'asking to shadow a senior lead call',
      'updating a manager while a colleague is on leave',
    ],
  },
  {
    id: 'client-calls',
    name: 'Client Calls & Customer Support',
    nameTa: 'வாடிக்கையாளர் அழைப்புகள் மற்றும் சேவை',
    goal: 'workplace',
    learnerTypes: ['professional'],
    role: 'client',
    speakerA: 'Sowmya',
    speakerARole: 'Account Specialist',
    speakerB: 'Mr. Nair',
    speakerBRole: 'Client',
    vocabPool: [
      { word: 'Assure', pronunciation: 'uh-SHOOR', tamil: 'உறுதியளி', pos: 'verb', ex: 'I assure you our team is investigating this now.' },
      { word: 'Scope', pronunciation: 'skohp', tamil: 'பணி வரம்பு', pos: 'noun', ex: 'That feature sits outside our original scope.' },
      { word: 'Timeline', pronunciation: 'TYME-lyne', tamil: 'கால அட்டவணை', pos: 'noun', ex: 'We will send a revised timeline by 4 PM.' },
      { word: 'Resolution', pronunciation: 'rez-uh-LOO-shuhn', tamil: 'தீர்வு', pos: 'noun', ex: 'Our priority is a smooth, lasting resolution.' },
      { word: 'Appreciate', pronunciation: 'uh-PREE-shee-ayt', tamil: 'பாராட்டு / நன்றி கொள்', pos: 'verb', ex: 'We truly appreciate your patience today.' },
      { word: 'Confirm', pronunciation: 'kuhn-FERM', tamil: 'உறுதிப்படுத்து', pos: 'verb', ex: 'Let me confirm those three requirements.' },
    ],
    skills: [
      { name: 'Gathering requirements politely', nameTa: 'தேவைகளைப் பணிவாகக் கேட்டறிவது', grammar: 'Confirming Clauses (Just to confirm)', pattern: 'Just to confirm I captured this accurately, you need…?', exTa: 'நான் சரியாகப் புரிந்துகொண்டேனா என உறுதிசெய்ய…?' },
      { name: 'Calming frustrated customers', nameTa: 'கோபமான வாடிக்கையாளர்களை அமைதிப்படுத்துவது', grammar: 'Empathy First + Action Plan', pattern: 'I understand how frustrating that is — here is what I will do now…', exTa: 'அந்தச் சிரமம் எனக்குப் புரிகிறது — நான் உடனே செய்வது…' },
      { name: 'Explaining scope and trade-offs', nameTa: 'பணி வரம்பு மற்றும் மாற்றங்களை விளக்குவது', grammar: 'Diplomatic Conditionals (We can… if…)', pattern: 'We can include … either by adjusting … or scheduling…', exTa: '… ஐச் சேர்க்க நாம் … மாற்றலாம் அல்லது … திட்டமிடலாம்.' },
      { name: 'Closing calls with clear next steps', nameTa: 'அடுத்தகட்ட நடவடிக்கைகளுடன் அழைப்பை முடிப்பது', grammar: 'Summary & Future Commitment', pattern: 'Before we wrap up, I will email … by…', exTa: 'முடிக்கும் முன், நான் … மணிக்குள் மின்னஞ்சல் அனுப்புகிறேன்.' },
    ],
    scenarios: [
      'a billing discrepancy complaint',
      'a sudden out-of-scope feature request',
      'explaining a scheduled maintenance window',
      'walking a non-technical client through a report',
      'apologizing for a delayed shipment',
      'checking in after a product launch',
      'reassuring a client after a brief outage',
      'negotiating a phased delivery timeline',
      'asking for missing client documents politely',
      'handling an audio echo on an international call',
    ],
  },
  {
    id: 'job-interviews',
    name: 'Job Interviews & Career Growth',
    nameTa: 'வேலை நேர்காணல் மற்றும் தொழில் வளர்ச்சி',
    goal: 'interview',
    learnerTypes: ['college', 'professor', 'professional'],
    role: 'interviewer',
    speakerA: 'Surya',
    speakerARole: 'Candidate',
    speakerB: 'Ms. Priya',
    speakerBRole: 'Interviewer',
    vocabPool: [
      { word: 'Strength', pronunciation: 'strength', tamil: 'சிறப்புத் திறன் / பலம்', pos: 'noun', ex: 'Back every strength with one real example.' },
      { word: 'Adaptable', pronunciation: 'uh-DAP-tuh-buhl', tamil: 'விரைவாகப் பொருந்தும்', pos: 'adj', ex: 'My adaptable mindset helped during remote work.' },
      { word: 'Outcome', pronunciation: 'OWT-kum', tamil: 'முடிவு / பலன்', pos: 'noun', ex: 'End every STAR story with the final outcome.' },
      { word: 'Motivation', pronunciation: 'moh-tuh-VAY-shuhn', tamil: 'உந்துதல் / ஆர்வம்', pos: 'noun', ex: 'User impact is my strongest motivation.' },
      { word: 'Collaborate', pronunciation: 'kuh-LAB-uh-rayt', tamil: 'இணைந்து பணியாற்று', pos: 'verb', ex: 'I love collaborating across diverse teams.' },
      { word: 'Contribution', pronunciation: 'kon-tri-BYOO-shuhn', tamil: 'பங்களிப்பு', pos: 'noun', ex: 'I focus on practical, measurable contribution.' },
    ],
    skills: [
      { name: 'Structuring interview introductions', nameTa: 'நேர்காணல் அறிமுகத்தை அமைப்பது', grammar: 'Present-Past-Future Tense Shift', pattern: 'I am …, previously …, and now I am excited to…', exTa: 'நான் …, முன்பு …, இப்போது … விரும்புகிறேன்.' },
      { name: 'Answering behavioral STAR stories', nameTa: 'STAR முறையில் அனுபவக் கேள்விகள்', grammar: 'Past Simple & Result Linkers', pattern: 'The situation was …; I took action by …, resulting in…', exTa: 'சூழல் …; நான் … செய்ததால், முடிவு …' },
      { name: 'Explaining strengths & growth areas', nameTa: 'பலங்களையும் வளரும் பகுதிகளையும் கூறுவது', grammar: 'Reflective Gerunds (improving / practicing)', pattern: 'I have been improving … by practicing…', exTa: 'நான் … பயிற்சியின் மூலம் … மேம்படுத்துகிறேன்.' },
      { name: 'Discussing salary, goals & questions', nameTa: 'சம்பளம், இலக்கு மற்றும் கேள்விகளைப் பேசுவது', grammar: 'Polite Diplomatic Phrasing', pattern: 'Based on the role and market, I am open to discussing…', exTa: 'பணிப் பொறுப்பு மற்றும் சந்தை மதிப்பின்படி நான் பேசத் தயாராக உள்ளேன்.' },
    ],
    scenarios: [
      'answering Tell me about yourself concisely',
      'handling a conflict with a teammate',
      'explaining why you chose this career path',
      'talking about a failure you learned from',
      'describing a proud team achievement',
      'answering Where do you see yourself in 3 years',
      'handling a question you do not know yet',
      'asking insightful questions to the panel',
      'discussing salary expectations politely',
      'explaining why you left your previous role',
    ],
  },
];

const LEVEL_META = {
  beginner: {
    prefix: 'Basics',
    ta: 'தொடக்க நிலை',
    duration: 10,
    buildTitle: (skillName, scenario) => `${skillName}: ${scenario}`,
    buildTitleTa: (skillTa, scIdx) => `${skillTa} — தொடக்கப் பயிற்சி ${scIdx + 1}`,
    buildReading: (ctx, skill, scenario) =>
      `In ${ctx.name.toLowerCase()}, you may face ${scenario}. Keep your words short and polite. First, greet the other person calmly. Next, share your main idea in one clear sentence. Finally, listen carefully and say thank you. Simple English is easy to understand.`,
    buildReadingTa: (ctx, scenario) =>
      `${ctx.nameTa} சூழலில் "${scenario}" போன்ற நிலை வரலாம். எளிய, பணிவான வார்த்தைகளைப் பயன்படுத்துங்கள். முதலில் வாழ்த்துச் சொல்லுங்கள்; பிறகு உங்கள் முக்கிய கருத்தை ஒரு தெளிவான வாக்கியத்தில் கூறுங்கள்.`,
    buildDialogue: (ctx, skill, scenario) => [
      { speaker: ctx.speakerA, role: ctx.speakerARole, line: `Excuse me, I have a simple question about ${scenario}.`, lineTa: `மன்னிக்கவும், இது குறித்து ஒரு சிறிய கேள்வி உள்ளது.` },
      { speaker: ctx.speakerB, role: ctx.speakerBRole, line: `Of course! Please take your time and tell me clearly.`, lineTa: `நிச்சயம்! மெதுவாகத் தெளிவாகக் கூறுங்கள்.` },
      { speaker: ctx.speakerA, role: ctx.speakerARole, line: `Thank you. I understand the first part, and I need help with the next step.` },
      { speaker: ctx.speakerB, role: ctx.speakerBRole, line: `Good! Let us go through it step by step together.` },
    ],
    buildStarters: (skill) => [
      'Excuse me, can you help me with…?',
      'I think the main point is…',
      'Thank you, now I understand…',
    ],
    buildPhrases: () => [
      { en: 'Could you please speak a little slowly?', ta: 'தயவுசெய்து சற்று மெதுவாகப் பேச முடியுமா?' },
      { en: 'Let me try that sentence again.', ta: 'அந்த வாக்கியத்தை மீண்டும் முயற்சி செய்கிறேன்.' },
      { en: 'Thank you for your patience and help.', ta: 'உங்கள் பொறுமைக்கும் உதவிக்கும் நன்றி.' },
    ],
    buildSpeakingTask: (scenario) => `Speak 4 short, clear sentences about ${scenario}. Pause calmly between sentences.`,
    buildSpeakingTaskTa: () => `4 சிறிய, தெளிவான வாக்கியங்களில் அமைதியாகப் பேசுங்கள்.`,
  },
  intermediate: {
    prefix: 'Practice',
    ta: 'இடைநிலை',
    duration: 15,
    buildTitle: (skillName, scenario) => `Applying ${skillName.toLowerCase()} to ${scenario}`,
    buildTitleTa: (skillTa, scIdx) => `${skillTa} — நடைமுறைப் பயிற்சி ${scIdx + 1}`,
    buildReading: (ctx, skill, scenario) =>
      `When handling ${scenario} inside ${ctx.name.toLowerCase()}, clarity and structure help you sound confident. Start by briefly naming the situation so everyone shares context. Then connect your main point with words like "because", "so", or "for example". If you disagree or need more time, acknowledge the other person first before offering a practical next step.`,
    buildReadingTa: (ctx) =>
      `${ctx.nameTa} சூழலில் தெளிவாகப் பேச முதலில் சூழலைச் சுருக்கமாகச் சொல்லுங்கள்; பிறகு "because", "so", "for example" போன்ற இணைப்புச் சொற்களால் உங்கள் கருத்தையும் அடுத்தகட்டத்தையும் இணைத்துக் கூறுங்கள்.`,
    buildDialogue: (ctx, skill, scenario) => [
      { speaker: ctx.speakerA, role: ctx.speakerARole, line: `Hi, could we spend five minutes on ${scenario}? I want to make sure I am on the right track.`, lineTa: `நான் சரியான பாதையில் உள்ளேனா என்பதை உறுதிப்படுத்த ஐந்து நிமிடங்கள் பேசலாமா?` },
      { speaker: ctx.speakerB, role: ctx.speakerBRole, line: `Sure! Walk me through what you have done so far and what feels unclear.` },
      { speaker: ctx.speakerA, role: ctx.speakerARole, line: `So far I covered the main points, because that seemed most urgent. However, I am unsure about the final step.` },
      { speaker: ctx.speakerB, role: ctx.speakerBRole, line: `That makes sense. Try checking one concrete example first, and then send me a short update tomorrow.` },
    ],
    buildStarters: () => [
      'So far, I have completed …, because…',
      'One challenge I noticed is …, so I suggest…',
      'Just to confirm I understood clearly…',
    ],
    buildPhrases: () => [
      { en: 'Could we align on the next step?', ta: 'அடுத்தகட்ட நடவடிக்கை குறித்து ஒரே புரிதலுக்கு வரலாமா?' },
      { en: 'For example, here is what worked before.', ta: 'உதாரணத்திற்கு, முன்பு பயனளித்தது இதுதான்.' },
      { en: 'I will share a quick summary afterward.', ta: 'பிறகு ஒரு சுருக்கமான அறிக்கையை அனுப்புகிறேன்.' },
    ],
    buildSpeakingTask: (scenario) => `Give a 60-second explanation about ${scenario} using: Situation → Reason → Next step.`,
    buildSpeakingTaskTa: () => `சூழல் → காரணம் → அடுத்த படி என்ற வரிசையில் 60 விநாடிகள் பேசுங்கள்.`,
  },
  advanced: {
    prefix: 'Mastery',
    ta: 'மேம்பட்ட நிலை',
    duration: 20,
    buildTitle: (skillName, scenario) => `Executive & fluent ${skillName.toLowerCase()}: ${scenario}`,
    buildTitleTa: (skillTa, scIdx) => `${skillTa} — உயர்மட்டப் பயிற்சி ${scIdx + 1}`,
    buildReading: (ctx, skill, scenario) =>
      `Strong communicators navigate ${scenario} with composure, brevity, and empathy. Rather than over-explaining background details, open with a headline takeaway. Frame trade-offs objectively, separate facts from assumptions, and invite alignment on measurable outcomes. When challenged unexpectedly, pause for one breath, validate the intent behind the question, and answer with structured reasoning.`,
    buildReadingTa: (ctx) =>
      `${ctx.nameTa} சூழலில் உயர்மட்டத் தொடர்பிற்கு நிதானமும் சுருக்கமும் முக்கியம். முக்கிய முடிவை முதலில் கூறி, நிறை-குறைகளை நடுநிலையாக முன்வைத்து, தெளிவான அடுத்தகட்டத்தை முடிவு செய்யுங்கள்.`,
    buildDialogue: (ctx, skill, scenario) => [
      { speaker: ctx.speakerA, role: ctx.speakerARole, line: `Thanks for making time. Regarding ${scenario}, my headline recommendation is to prioritize clarity over speed this week.`, lineTa: `இந்த வாரம் வேகத்தை விட தெளிவிற்கு முன்னுரிமை கொடுப்பதே என் பரிந்துரை.` },
      { speaker: ctx.speakerB, role: ctx.speakerBRole, line: `I hear you—though some stakeholders worry that might push our schedule back. How would you manage that risk?` },
      { speaker: ctx.speakerA, role: ctx.speakerARole, line: `That is a fair concern. While a brief review adds half a day, it avoids rework later. We can share a phased milestone update so everyone stays confident.` },
      { speaker: ctx.speakerB, role: ctx.speakerBRole, line: `Balanced approach. Let us confirm the revised milestone date and brief the team concisely.` },
    ],
    buildStarters: () => [
      'My headline recommendation is …, because…',
      'While I appreciate that concern, the trade-off we should weigh is…',
      'To keep stakeholders aligned, I propose…',
    ],
    buildPhrases: () => [
      { en: 'Let us separate immediate blockers from longer-term risks.', ta: 'உடனடி தடைகளையும் நீண்டகால அபாயங்களையும் பிரித்துப் பார்ப்போம்.' },
      { en: 'I see merit in both approaches—here is why I lean toward…', ta: 'இரு அணுகுமுறைகளிலும் நன்மைகள் உள்ளன; நான் … தேர்ந்தெடுக்கக் காரணம்…' },
      { en: 'Success here looks like a clear, measurable outcome by Friday.', ta: 'வெள்ளிக்கிழமைக்குள் தெளிவான, அளவிடக்கூடிய முடிவே வெற்றி.' },
    ],
    buildSpeakingTask: (scenario) => `Deliver a crisp 90-second persuasive response about ${scenario}, addressing one possible objection politely.`,
    buildSpeakingTaskTa: () => `ஒரு மாற்றுக் கேள்விக்குப் பணிவாகப் பதிலளித்தபடி 90 விநாடிகள் உறுதியாகப் பேசுங்கள்.`,
  },
};

function makeExercises(lessonId, ctx, skill, scenario, level) {
  const bestOption =
    level === 'beginner'
      ? `Excuse me, could you explain ${scenario} slowly?`
      : level === 'intermediate'
        ? `Could we review ${scenario} together so I stay aligned?`
        : `While I appreciate the urgency around ${scenario}, I recommend prioritizing accuracy first.`;

  const q1 = {
    id: `${lessonId}-ex1`,
    prompt: `Which response sounds clearest and most polite for "${ctx.name}" (${level})?`,
    options: [
      'Tell me now, fast.',
      bestOption,
      'I no understand nothing.',
      'Not my problem right now.',
    ],
    answerIndex: 1,
    explanation: `Option B uses polite framing and directly addresses ${scenario} in a ${level}-appropriate tone.`,
    explanationTa: `இரண்டாவது பதில்தான் பணிவாகவும் சூழலுக்கு ஏற்றதாகவும் தெளிவாகவும் உள்ளது.`,
  };

  const q2 = {
    id: `${lessonId}-ex2`,
    prompt: `When practicing "${skill.name}", what should you do right after stating your main point?`,
    options: [
      'Stop talking abruptly without checking understanding',
      'Repeat the exact same sentence three times',
      'Give one short reason, example, or practical next step',
      'Switch completely to a different unrelated topic',
    ],
    answerIndex: 2,
    explanation: 'Adding a brief reason, example, or next step makes your message clear and memorable.',
    explanationTa: 'ஒரு சிறிய காரணம், உதாரணம் அல்லது அடுத்தகட்டத்தைச் சேர்த்தால் உங்கள் பேச்சு மிகவும் தெளிவாக இருக்கும்.',
  };

  return [q1, q2];
}

const titleSet = new Set();
const allByLevel = { beginner: [], intermediate: [], advanced: [] };
const indexList = [];

let globalNum = 1;

for (const level of ['beginner', 'intermediate', 'advanced']) {
  const lMeta = LEVEL_META[level];
  for (const ctx of CONTEXTS) {
    for (let sIdx = 0; sIdx < ctx.skills.length; sIdx += 1) {
      const skill = ctx.skills[sIdx];
      for (let scIdx = 0; scIdx < ctx.scenarios.length; scIdx += 1) {
        const scenario = ctx.scenarios[scIdx];
        const title = lMeta.buildTitle(skill.name, scenario);
        if (titleSet.has(title.toLowerCase())) {
          throw new Error(`Duplicate lesson title detected: ${title}`);
        }
        titleSet.add(title.toLowerCase());

        const id = `${level.slice(0, 3)}-${String(allByLevel[level].length + 1).padStart(3, '0')}`;
        const vocabRotated = [];
        for (let v = 0; v < 4; v += 1) {
          const item = ctx.vocabPool[(sIdx + scIdx + v) % ctx.vocabPool.length];
          vocabRotated.push({
            word: item.word,
            pronunciation: item.pronunciation,
            tamil: item.tamil,
            partOfSpeech: item.pos,
            example: item.ex,
          });
        }

        const lesson = {
          id,
          number: globalNum,
          title,
          titleTa: lMeta.buildTitleTa(skill.nameTa, scIdx),
          level,
          context: ctx.name,
          contextTa: ctx.nameTa,
          skill: skill.name,
          skillTa: skill.nameTa,
          goal: ctx.goal,
          learnerTypes: ctx.learnerTypes,
          durationMinutes: lMeta.duration,
          grammarFocus: skill.grammar,
          summary: `Practice ${skill.name.toLowerCase()} in the context of ${scenario} with Tamil support and guided speaking.`,
          objective: `Confidently handle ${scenario} by applying "${skill.name.toLowerCase()}" with clear ${level} phrasing.`,
          objectiveTa: `${ctx.nameTa} சூழலில் ${skill.nameTa} திறனைத் தன்னம்பிக்கையுடன் பயன்படுத்துவது.`,
          readingPassage: lMeta.buildReading(ctx, skill, scenario),
          readingPassageTa: lMeta.buildReadingTa(ctx, scenario),
          dialogue: lMeta.buildDialogue(ctx, skill, scenario),
          vocabulary: vocabRotated,
          grammarExplanation: `Focus on ${skill.grammar}. Notice how the core pattern "${skill.pattern}" keeps your sentence polite, structured, and easy to follow.`,
          grammarExplanationTa: `${skill.grammar} அமைப்பைப் பயன்படுத்துங்கள். தமிழ் குறிப்பு: ${skill.exTa}`,
          grammarPattern: skill.pattern,
          starters: lMeta.buildStarters(skill),
          usefulPhrases: lMeta.buildPhrases(),
          exercises: makeExercises(id, ctx, skill, scenario, level),
          speakingTask: lMeta.buildSpeakingTask(scenario),
          speakingTaskTa: lMeta.buildSpeakingTaskTa(),
          aiQuestions: [
            `How would you start the conversation about ${scenario}?`,
            `What polite phrase from this lesson fits best here?`,
          ],
          followUpQuestions: [
            `What if the other person disagrees or asks for faster results?`,
            `How would you summarize your final next step in one sentence?`,
          ],
          recommendedRole: ctx.role,
        };

        allByLevel[level].push(lesson);
        indexList.push({
          id: lesson.id,
          number: lesson.number,
          title: lesson.title,
          titleTa: lesson.titleTa,
          level: lesson.level,
          context: lesson.context,
          contextTa: lesson.contextTa,
          skill: lesson.skill,
          skillTa: lesson.skillTa,
          goal: lesson.goal,
          learnerTypes: lesson.learnerTypes,
          durationMinutes: lesson.durationMinutes,
          grammarFocus: lesson.grammarFocus,
          summary: lesson.summary,
        });

        globalNum += 1;
      }
    }
  }
}

// Strict verification before writing
if (allByLevel.beginner.length !== 400 || allByLevel.intermediate.length !== 400 || allByLevel.advanced.length !== 400) {
  throw new Error('Lesson count mismatch!');
}
if (titleSet.size !== 1200) {
  throw new Error(`Expected 1200 unique titles, got ${titleSet.size}`);
}

const meta = {
  total: indexList.length,
  beginner: allByLevel.beginner.length,
  intermediate: allByLevel.intermediate.length,
  advanced: allByLevel.advanced.length,
  contexts: CONTEXTS.map((c) => ({ id: c.id, name: c.name, nameTa: c.nameTa, count: 120 })),
  skillsCount: CONTEXTS.reduce((acc, c) => acc + c.skills.length, 0),
};

fs.writeFileSync(path.join(outDir, 'lessons-index.json'), JSON.stringify(indexList));
fs.writeFileSync(path.join(outDir, 'lessons-beginner.json'), JSON.stringify(allByLevel.beginner));
fs.writeFileSync(path.join(outDir, 'lessons-intermediate.json'), JSON.stringify(allByLevel.intermediate));
fs.writeFileSync(path.join(outDir, 'lessons-advanced.json'), JSON.stringify(allByLevel.advanced));
fs.writeFileSync(path.join(outDir, 'lessons-meta.json'), JSON.stringify(meta, null, 2));

console.log('Generated lessons successfully:', meta);
