import { AIRole, Level } from '../types';

export interface InterviewQuestion {
  id: string;
  question: string;
  questionTa: string;
  framework: string;
  frameworkTa: string;
  sampleAnswer: string;
  tipTa: string;
}

export const INTERVIEW_QUESTIONS: InterviewQuestion[] = [
  {
    id: 'iq-1',
    question: 'Tell me about yourself.',
    questionTa: 'உங்களைப் பற்றிச் சொல்லுங்கள்.',
    framework: 'Present (who you are) → Past (project/experience) → Future (why this role)',
    frameworkTa: 'தற்போதைய நிலை → அனுபவம்/திட்டம் → இந்த வேலையின் நோக்கம்',
    sampleAnswer:
      'Thank you for the opportunity. I am a recent B.Sc. Computer Science graduate from Trichy with a strong interest in software quality and client support. During my final semester, I led a four-member project where I coordinated testing and clear documentation. I am now eager to join a collaborative team where I can contribute immediately and keep growing.',
    tipTa: '“Myself…” என்று தொடங்காமல் “I am…” என்று தொடங்குங்கள். 60–90 விநாடிகள் போதும்.',
  },
  {
    id: 'iq-2',
    question: 'What are your greatest strengths?',
    questionTa: 'உங்களின் மிகப்பெரிய பலங்கள் என்ன?',
    framework: '1–2 strengths + 1 real example proving each',
    frameworkTa: '1–2 திறன்கள் + அதை நிரூபிக்கும் உண்மை உதாரணம்',
    sampleAnswer:
      'My biggest strengths are calm problem-solving and consistency. During our college symposium, a speaker slot shifted at the last minute. Rather than panicking, I coordinated quickly with volunteers and briefed the audience calmly so the schedule recovered within ten minutes.',
    tipTa: '“I am hardworking” என்று மட்டும் சொல்லாமல், ஒரு சிறிய உதாரணத்தைக் கூறுங்கள்.',
  },
  {
    id: 'iq-3',
    question: 'What is one area you are working to improve?',
    questionTa: 'நீங்கள் மேம்படுத்த விரும்பும் ஒரு பகுதி எது?',
    framework: 'Honest skill area + Action you take now + Progress seen',
    frameworkTa: 'நேர்மையான பகுதி → நீங்கள் எடுக்கும் முயற்சி → கண்ட முன்னேற்றம்',
    sampleAnswer:
      'Coming from a Tamil-medium background, I used to hesitate when speaking in large English meetings. To improve, I started practicing aloud for 15 minutes every morning and volunteering for short updates in class. My clarity and confidence have improved noticeably over the last few months.',
    tipTa: 'பலவீனத்தை அதைச் சரிசெய்யும் நேர்மறை முயற்சியுடன் சேர்த்துக் கூறுங்கள்.',
  },
  {
    id: 'iq-4',
    question: 'Why do you want to work with our company?',
    questionTa: 'எங்கள் நிறுவனத்தில் ஏன் பணியாற்ற விரும்புகிறீர்கள்?',
    framework: 'What you admire about them + How your skills fit',
    frameworkTa: 'நிறுவனத்தின் சிறப்பு + உங்கள் திறன் எப்படிப் பொருந்துகிறது',
    sampleAnswer:
      'I admire how your company solves practical user problems while investing in continuous learning. Because I value clear communication and teamwork, I feel this environment matches how I work best.',
    tipTa: 'நேர்காணலுக்கு முன் நிறுவனத்தின் 2 முக்கிய தயாரிப்புகள்/செய்திகளைப் பார்த்துச் செல்லுங்கள்.',
  },
  {
    id: 'iq-5',
    question: 'Describe a challenge or mistake and how you handled it.',
    questionTa: 'ஒரு சவால் அல்லது தவறை எப்படிச் சமாளித்தீர்கள்?',
    framework: 'STAR: Situation → Task → Action → Result',
    frameworkTa: 'சூழல் → பணி → நீங்கள் எடுத்த நடவடிக்கை → முடிவு',
    sampleAnswer:
      'In my second semester, I underestimated the time needed for a group report and we nearly missed the deadline. I immediately owned the mistake, split the remaining sections clearly, and reviewed the final draft carefully. We submitted on time, and since then I always build a two-day buffer into my plans.',
    tipTa: 'பிறரைக் குறை சொல்லாமல், நீங்களே பொறுப்பேற்றுத் தீர்த்ததைக் காட்டுங்கள்.',
  },
  {
    id: 'iq-6',
    question: 'Do you have any questions for us?',
    questionTa: 'எங்களிடம் ஏதாவது கேள்விகள் உள்ளதா?',
    framework: 'Ask 1 thoughtful question about growth, team, or first 90 days',
    frameworkTa: 'வளர்ச்சி, குழு அல்லது முதல் 90 நாட்கள் குறித்து ஒரு அர்த்தமுள்ள கேள்வி',
    sampleAnswer:
      'Yes, thank you! What does success look like for someone in this role during the first ninety days, and which skills would be most helpful to strengthen early?',
    tipTa: 'எப்போதும் “No questions” என்று சொல்லாதீர்கள்; குறைந்தது ஒரு நல்ல கேள்வியைக் கேளுங்கள்.',
  },
];

export interface PhraseCategory {
  id: string;
  title: string;
  titleTa: string;
  phrases: { situation: string; phrase: string; ta: string }[];
}

export const WORKPLACE_PHRASES: PhraseCategory[] = [
  {
    id: 'professor-teaching',
    title: 'Professors, Office Hours & Teaching',
    titleTa: 'பேராசிரியர் & கற்பித்தல் தொடர்பு',
    phrases: [
      { situation: 'Asking a professor', phrase: 'Excuse me, Professor — would you have five minutes to clarify this concept?', ta: 'மன்னிக்கவும் பேராசிரியர், இந்தக் கருத்தைத் தெளிவுபடுத்த ஐந்து நிமிடங்கள் கிடைக்குமா?' },
      { situation: 'Teaching simply', phrase: 'Think of this like a real-life example first, and then we will look at the formula.', ta: 'முதலில் இதை ஒரு நடைமுறை உதாரணத்துடன் புரிந்துகொள்வோம்.' },
      { situation: 'Encouraging students', phrase: 'That is a thoughtful question — thank you for bringing it up in class.', ta: 'நல்ல கேள்வி — வகுப்பில் கேட்டதற்கு நன்றி.' },
    ],
  },
  {
    id: 'clarify',
    title: 'Asking for Clarification',
    titleTa: 'தெளிவுபடுத்திக் கேட்பது',
    phrases: [
      { situation: 'Didn’t hear clearly', phrase: 'Sorry, could you please repeat that a little slower?', ta: 'மன்னிக்கவும், அதைச் சற்று மெதுவாக மீண்டும் சொல்ல முடியுமா?' },
      { situation: 'Confirming meaning', phrase: 'Just to confirm I understood accurately, you mean…?', ta: 'நான் சரியாகப் புரிந்துகொண்டேனா என உறுதி செய்ய…?' },
      { situation: 'Requesting example', phrase: 'Could you share one quick example so I can follow smoothly?', ta: 'நன்றாகப் புரிய ஒரு சிறிய உதாரணம் தர முடியுமா?' },
    ],
  },
  {
    id: 'updates',
    title: 'Giving Calm Progress Updates',
    titleTa: 'பணி நிலைத் தகவல் கொடுப்பது',
    phrases: [
      { situation: 'On track', phrase: 'I’ve completed the first draft and I’m on track to finish by 4 PM.', ta: 'முதல் வரைவை முடித்துவிட்டேன்; மாலை 4 மணிக்குள் முடிக்கிறேன்.' },
      { situation: 'Small delay', phrase: 'Quick update: I hit a minor issue and expect to deliver by tomorrow morning.', ta: 'சிறிய சிக்கல் காரணமாக நாளை காலைக்குள் வழங்குவேன்.' },
      { situation: 'Handing off', phrase: 'I’ve shared the updated file — please flag anything that needs adjustment.', ta: 'புதுப்பிக்கப்பட்ட கோப்பை அனுப்பியுள்ளேன்; மாற்றம் இருந்தால் சொல்லுங்கள்.' },
    ],
  },
  {
    id: 'disagree',
    title: 'Disagreeing Respectfully & Negotiating',
    titleTa: 'மரியாதையுடன் மாறுபட்ட கருத்தைக் கூறுவது',
    phrases: [
      { situation: 'With a colleague', phrase: 'I see your point. Another angle we might consider is…', ta: 'உங்கள் கருத்து புரிகிறது. நாம் பார்க்கக்கூடிய இன்னொரு கோணம்…' },
      { situation: 'With a manager', phrase: 'That makes sense — may I share one concern about the timeline?', ta: 'அது சரிதான் — காலக்கெடு பற்றி ஒரு கவலையைப் பகிரலாமா?' },
      { situation: 'Finding balance', phrase: 'I agree with the goal; maybe we can test a smaller pilot first.', ta: 'இலக்கில் உடன்படுகிறேன்; முதலில் சிறிய அளவில் முயற்சிப்போமா?' },
    ],
  },
  {
    id: 'email-meeting',
    title: 'Meetings, Client Calls & Emails',
    titleTa: 'கூட்டங்கள், வாடிக்கையாளர் அழைப்புகள் & மின்னஞ்சல்',
    phrases: [
      { situation: 'Email opener', phrase: 'I hope your week is going well. I’m writing to follow up on…', ta: 'இந்த வாரம் நன்றாகச் செல்கிறது என நம்புகிறேன். … பற்றித் தெரிவிக்க எழுதுகிறேன்.' },
      { situation: 'Reassuring client', phrase: 'I understand the urgency — our team is actively investigating and will update you by 3 PM.', ta: 'அவசரம் புரிகிறது; எங்கள் குழு ஆய்வு செய்து மாலை 3 மணிக்குள் தெரிவிக்கும்.' },
      { situation: 'Polite email closing', phrase: 'Thank you for your time. Looking forward to your thoughts.', ta: 'உங்கள் நேரத்திற்கு நன்றி. உங்கள் பதிலை எதிர்பார்க்கிறேன்.' },
    ],
  },
];

export interface RolePlayScenario {
  id: string;
  title: string;
  titleTa: string;
  role: AIRole;
  topic: string;
  description: string;
  descriptionTa: string;
  level: Level;
}

export const ROLEPLAY_SCENARIOS: RolePlayScenario[] = [
  {
    id: 'rp-interview',
    title: 'Fresher / Career Job Interview',
    titleTa: 'வேலை நேர்காணல் பயிற்சி',
    role: 'interviewer',
    topic: 'Structuring interview introductions: answering Tell me about yourself concisely',
    description: 'Practice answering HR and behavioral questions with structured rubric coaching.',
    descriptionTa: 'HR கேள்விகளுக்குப் பதிலளித்து தெளிவு, அமைப்பு, தன்னம்பிக்கை மதிப்பெண் பெறுங்கள்.',
    level: 'intermediate',
  },
  {
    id: 'rp-professor',
    title: 'Professor Office Hour & Research',
    titleTa: 'பேராசிரியர் வழிகாட்டல் உரையாடல்',
    role: 'professor',
    topic: 'Requesting guidance from a professor: a draft research proposal',
    description: 'Ask politely for clarification, discuss draft progress, or practice explaining a lecture concept.',
    descriptionTa: 'பணிவாக விளக்கம் கேட்டு ஆராய்ச்சி/பாட முன்னேற்றத்தை விளக்குங்கள்.',
    level: 'intermediate',
  },
  {
    id: 'rp-manager',
    title: 'Project Update with Manager',
    titleTa: 'மேலாளருடன் பணி நிலை உரையாடல்',
    role: 'manager',
    topic: 'Reporting delays with solutions: negotiating a realistic project deadline',
    description: 'Explain completed work, mention a delay calmly, and propose next steps.',
    descriptionTa: 'முடிந்த பணிகள் மற்றும் சிறிய தாமதத்தைத் தீர்வுடன் விளக்குங்கள்.',
    level: 'intermediate',
  },
  {
    id: 'rp-colleague',
    title: 'Team Meeting & Polite Disagreement',
    titleTa: 'சக ஊழியருடன் நயமான கருத்து வேறுபாடு',
    role: 'colleague',
    topic: 'Disagreeing politely in discussions: asking to revisit a decision respectfully',
    description: 'Acknowledge a peer’s view, offer an alternative respectfully, and align on action items.',
    descriptionTa: 'மற்றவரின் கருத்தை மதித்து மாற்று யோசனையைத் தெளிவாகப் பகிருங்கள்.',
    level: 'advanced',
  },
  {
    id: 'rp-client',
    title: 'Client Escalation & Support Call',
    titleTa: 'வாடிக்கையாளர் அழைப்பு மற்றும் தீர்வு',
    role: 'client',
    topic: 'Calming frustrated customers: a billing discrepancy complaint',
    description: 'Show empathy first, confirm the issue clearly, and commit to a realistic update time.',
    descriptionTa: 'வாடிக்கையாளரின் உணர்வைப் புரிந்து கொண்டு அமைதியாகத் தீர்வை உறுதியளியுங்கள்.',
    level: 'advanced',
  },
  {
    id: 'rp-classmate',
    title: 'Study Group & Peer Collaboration',
    titleTa: 'கூட்டுப் படிப்பு உரையாடல்',
    role: 'classmate',
    topic: 'Dividing assignment responsibilities: building a shared slide deck',
    description: 'Divide chapters fairly, set a friendly schedule, and help a peer understand a tricky point.',
    descriptionTa: 'பணிகளை நியாயமாகப் பிரித்து நண்பர்களுடன் திட்டமிடுங்கள்.',
    level: 'beginner',
  },
];
