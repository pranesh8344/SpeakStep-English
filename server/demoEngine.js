// Clearly-labelled LOCAL-PRACTICE engine used ONLY when server AI credentials are missing
// or when the learner explicitly chooses local practice during a live AI outage.
// Rules:
// - NEVER pretend to be live generative AI (always returns mode: 'local-practice').
// - NEVER invent grammar mistakes when the learner's sentence matches no real error rule.
// - NEVER claim to evaluate pronunciation from a text transcript.

const ROLE_OPENERS = {
  'friendly tutor': {
    beginner: (topic) => `Vanakkam! Let's practice "${topic}" slowly together. Can you share two simple sentences to start?`,
    intermediate: (topic) => `Hi! I'm glad to practice "${topic}" with you. How would you explain your thoughts on this in 3 or 4 sentences?`,
    advanced: (topic) => `Welcome! Let's discuss "${topic}" clearly and naturally. How would you frame your main point in under a minute?`,
  },
  professor: {
    beginner: (topic) => `Good morning. Take your time with "${topic}". What is one simple question or idea you have about this topic?`,
    intermediate: (topic) => `Welcome to office hours. Regarding "${topic}", could you walk me through what you understand so far and where you need clarity?`,
    advanced: (topic) => `Glad you stopped by. On "${topic}", how would you defend your core argument or methodology briefly?`,
  },
  classmate: {
    beginner: (topic) => `Hey friend! Today let's chat about "${topic}". What is one thing you find interesting about it?`,
    intermediate: (topic) => `Hey! For our study group on "${topic}", how would you explain your part in simple words?`,
    advanced: (topic) => `Hey! Before our seminar on "${topic}", what's the strongest point you're planning to highlight?`,
  },
  interviewer: {
    beginner: (topic) => `Hello, nice to meet you. For "${topic}", could you share a short, clear answer in two or three sentences?`,
    intermediate: (topic) => `Thank you for joining today. Regarding "${topic}", can you share a specific example from your studies or work?`,
    advanced: (topic) => `Good to meet you. Looking at "${topic}", please walk me through your approach using a clear situation, action, and result.`,
  },
  colleague: {
    beginner: (topic) => `Hi! We have a quick check-in about "${topic}". What is one simple update you can share?`,
    intermediate: (topic) => `Hi there! For our team sync on "${topic}", how would you summarize what's done and what's next?`,
    advanced: (topic) => `Hi! Before we share "${topic}" with the wider team, what key risk or recommendation should we highlight?`,
  },
  manager: {
    beginner: (topic) => `Good morning. Let's talk about "${topic}". Can you tell me in simple steps how things are going?`,
    intermediate: (topic) => `Good morning. On "${topic}", what is going well right now, and do you need any support?`,
    advanced: (topic) => `Thanks for the check-in. Regarding "${topic}", what priority change or plan would you recommend this week?`,
  },
  client: {
    beginner: (topic) => `Hello! Thanks for speaking with me about "${topic}". Could you explain the first step simply?`,
    intermediate: (topic) => `Hello! I had a quick question about "${topic}". Could you update me on the current status and timeline?`,
    advanced: (topic) => `Thanks for making time. On "${topic}", we're concerned about scope and delivery—how would you reassure our team?`,
  },
};

const FOLLOW_UPS = {
  beginner: [
    'Can you add one more simple detail about that?',
    'When do you usually do or experience this?',
    'Who helps or joins you when this happens?',
    'Why is this important to you?',
  ],
  intermediate: [
    'Could you share one real-life example to support that point?',
    'What was one challenge you faced, and how did you handle it?',
    'How would you explain this differently to someone hearing it for the first time?',
    'What do you plan to do next based on this?',
  ],
  advanced: [
    'If someone politely disagreed with that view, how would you respond?',
    'What trade-off or risk would you flag before moving forward?',
    'How would you condense that insight into one clear sentence for a senior leader?',
    'What measurable outcome would tell you this approach succeeded?',
  ],
};

const TAMIL_HINTS = {
  beginner: [
    {
      hint: 'இரண்டு எளிய வாக்கியங்கள் போதும்: "I am...", "I have...", அல்லது "I like..." பயன்படுத்தி உங்கள் கருத்தைச் சொல்லுங்கள்.',
      starters: ['I think this is useful because…', 'In my daily life, I…', 'One simple example is…'],
    },
    {
      hint: 'நேரம், இடம் அல்லது ஒரு காரணத்தைச் சேர்த்துக் கூறுங்கள் — முழுமையான இலக்கணத்திற்குப் பதட்டப்பட வேண்டாம்.',
      starters: ['Usually, I…', 'I want to improve…', 'It helps me when…'],
    },
  ],
  intermediate: [
    {
      hint: '"because", "so", "for example", "however" போன்ற இணைப்புச் சொற்களைப் பயன்படுத்தி உங்கள் பதிலை விரிவாக்குங்கள்.',
      starters: ['For example, recently I…', 'Because of this, I learned…', 'One challenge was…, so I…'],
    },
    {
      hint: 'முதலில் முக்கிய கருத்து, பிறகு ஒரு உதாரணம், கடைசியாக அதன் பலன் என்று வரிசையாகக் கூறுங்கள்.',
      starters: ['From my experience…', 'The main reason is that…', 'Moving forward, I plan to…'],
    },
  ],
  advanced: [
    {
      hint: 'STAR (Situation → Task → Action → Result) அல்லது PREP (Point → Reason → Example → Point) முறையில் தெளிவாகப் பதிலளியுங்கள்.',
      starters: ['While I see the trade-off, I recommend…', 'To summarize the key takeaway…', 'A measurable result we saw was…'],
    },
  ],
};

// Authentic grammar checks commonly needed by Tamil-medium learners.
// Every match triggers ONLY when actually present in the learner's text.
const GRAMMAR_RULES = [
  {
    regex: /\bmyself\s+([A-Z][a-z]+|[a-z]+(?:\s+from|\s+is|\s*,|\s*\.))/i,
    original: 'Myself [Name]',
    correction: 'I am [Name]',
    fix: (s) => s.replace(/\bmyself\b/i, 'I am'),
    explanation: 'In standard English, use "I am" or "My name is" to introduce yourself instead of "Myself".',
    explanationTa: 'அறிமுகப்படுத்தும்போது "Myself" என்பதற்குப் பதில் "I am" அல்லது "My name is" பயன்படுத்துங்கள்.',
    avoid: {
      phrase: 'Myself [Name]',
      betterAlternative: 'I am [Name] / My name is [Name]',
      explanation: 'Sounds overly formal or non-standard in interviews and classrooms.',
      explanationTa: 'நேர்காணல் மற்றும் வகுப்பறையில் "I am" என்பது மிகவும் இயல்பானது.',
    },
  },
  {
    regex: /\bi\s+am\s+having\s+(two|three|four|a\s+brother|a\s+sister|a\s+car|a\s+doubt|a\s+question|one\s+doubt|many\s+friends|experience|interest|a\s+family|a\s+good|fever|cold)/i,
    original: 'I am having ...',
    correction: 'I have ...',
    fix: (s) => s.replace(/\bi\s+am\s+having\b/gi, 'I have'),
    explanation: 'Use simple "I have" (not "I am having") for family, skills, possessions, or questions.',
    explanationTa: 'குடும்பம், திறமை, வைத்திருக்கும் பொருட்கள் அல்லது கேள்விகளுக்கு "I am having" அல்ல — "I have" பயன்படுத்துங்கள்.',
    avoid: {
      phrase: 'I am having',
      betterAlternative: 'I have',
      explanation: 'Stative verbs like "have" rarely take the continuous "-ing" form for ownership or family.',
      explanationTa: 'உடைமை அல்லது உறவுகளைக் குறிப்பிடும்போது "have" உடன் "-ing" சேர்க்கத் தேவையில்லை.',
    },
  },
  {
    regex: /\breturn\s+back\b/i,
    original: 'return back',
    correction: 'return',
    fix: (s) => s.replace(/\breturn\s+back\b/gi, 'return'),
    explanation: '"Return" already means "go/come back", so "back" is repeated unnecessarily.',
    explanationTa: '"return" என்பதிலேயே "திரும்பு" என்ற பொருள் உள்ளதால் "back" சேர்க்க வேண்டாம்.',
    avoid: {
      phrase: 'return back',
      betterAlternative: 'return / come back',
      explanation: 'Using both words repeats the same meaning.',
      explanationTa: 'இரண்டு சொற்களும் ஒரே பொருளைத் தருவதால் ஒன்றே போதும்.',
    },
  },
  {
    regex: /\bdiscuss\s+about\b/i,
    original: 'discuss about',
    correction: 'discuss',
    fix: (s) => s.replace(/\bdiscuss\s+about\b/gi, 'discuss'),
    explanation: 'Say "discuss the topic" directly without "about" (or say "talk about the topic").',
    explanationTa: '"discuss" பிறகு "about" சேர்க்கக் கூடாது ("talk about" சொல்லலாம்).',
    avoid: {
      phrase: 'discuss about',
      betterAlternative: 'discuss (something) / talk about (something)',
      explanation: 'A very common extra preposition in Indian English.',
      explanationTa: 'அதிகம் நடக்கும் சிறிய தவறு; "about" இன்றி நேராகச் சொல்லுங்கள்.',
    },
  },
  {
    regex: /\bdidn'?t\s+went\b/i,
    original: "didn't went",
    correction: "didn't go",
    fix: (s) => s.replace(/\bdidn'?t\s+went\b/gi, "didn't go"),
    explanation: 'After "did" or "didn’t", always use the base verb ("go", not "went").',
    explanationTa: '"did / didn\'t" பிறகு எப்போதும் அடிப்படை வினைச்சொல்லை ("go") பயன்படுத்துங்கள்.',
  },
  {
    regex: /\bmore\s+better\b/i,
    original: 'more better',
    correction: 'much better / better',
    fix: (s) => s.replace(/\bmore\s+better\b/gi, 'much better'),
    explanation: '"Better" is already comparative, so say "better" or "much better".',
    explanationTa: '"better" என்பது ஏற்கனவே ஒப்பீட்டுச் சொல்; "more better" வேண்டாம்.',
  },
  {
    regex: /\byesterday\s+i\s+go\b/i,
    original: 'yesterday I go',
    correction: 'yesterday I went',
    fix: (s) => s.replace(/\byesterday\s+i\s+go\b/gi, 'yesterday I went'),
    explanation: 'For completed past time like "yesterday", use the past tense verb ("went").',
    explanationTa: '"yesterday" போன்ற கடந்த காலத்திற்கு "went" பயன்படுத்த வேண்டும்.',
  },
  {
    regex: /\bone\s+of\s+my\s+(friend|teacher|colleague|brother|sister|student|manager|client)\b/i,
    original: 'one of my [singular]',
    correction: 'one of my [plural]',
    fix: (s) => s.replace(/\bone\s+of\s+my\s+(friend|teacher|colleague|brother|sister|student|manager|client)\b/gi, (_m, w) => `one of my ${w}s`),
    explanation: 'After "one of my", use the plural noun (e.g., "one of my friends").',
    explanationTa: '"one of my" பிறகு பன்மைச் சொல் வர வேண்டும் ("one of my friends").',
  },
  {
    regex: /\bi\s+have\s+(a|one)\s+doubt\b/i,
    original: 'I have a doubt',
    correction: 'I have a question',
    fix: (s) => s.replace(/\bi\s+have\s+(?:a|one)\s+doubt\b/gi, 'I have a question'),
    explanation: 'When asking for clarification, international English uses "question" rather than "doubt".',
    explanationTa: 'விளக்கம் கேட்கும்போது "doubt" என்பதைவிட "question" என்பது இயல்பான ஆங்கிலம்.',
    avoid: {
      phrase: 'I have one doubt',
      betterAlternative: 'I have a quick question / Could you clarify…',
      explanation: '"Doubt" can sound like disbelief in global academic or office settings.',
      explanationTa: 'வகுப்பு மற்றும் அலுவலகங்களில் "quick question" இன்னும் தெளிவாக இருக்கும்.',
    },
  },
  {
    regex: /\bpassed\s+out\s+from\b/i,
    original: 'passed out from',
    correction: 'graduated from',
    fix: (s) => s.replace(/\bpassed\s+out\s+from\b/gi, 'graduated from'),
    explanation: 'In international English, "passed out" means fainted! Use "graduated from" for finishing college.',
    explanationTa: '"passed out" என்றால் மயங்கி விழுதல்! கல்லூரி படிப்பு முடித்ததற்கு "graduated from" கூறுங்கள்.',
    avoid: {
      phrase: 'passed out from college',
      betterAlternative: 'graduated from college',
      explanation: 'Clear and professional phrasing for resumes and interviews.',
      explanationTa: 'நேர்காணல்களில் "graduated" என்பதே சரியான தொழில்முறை சொல்.',
    },
  },
  {
    regex: /\bvery\s+much\s+(happy|excited|interested|confident|tired|good)\b/i,
    original: 'very much [adjective]',
    correction: 'really / very [adjective]',
    fix: (s) => s.replace(/\bvery\s+much\s+(happy|excited|interested|confident|tired|good)\b/gi, 'very $1'),
    explanation: 'Use "very" or "really" before adjectives ("very happy", not "very much happy").',
    explanationTa: 'பண்புச்சொல்லுக்கு முன் "very much" வேண்டாம் — "very" அல்லது "really" போதும்.',
  },
  {
    regex: /\bopen\s+the\s+(fan|light|tv|ac|laptop)\b/i,
    original: 'open the fan/light',
    correction: 'turn on the fan/light',
    fix: (s) => s.replace(/\bopen\s+the\s+(fan|light|tv|ac|laptop)\b/gi, 'turn on the $1'),
    explanation: 'Use "turn on / turn off" for appliances and "open / close" for doors or books.',
    explanationTa: 'மின்சாதனங்களுக்கு "turn on / turn off" பயன்படுத்துங்கள்; கதவுகளுக்கு "open / close".',
  },
  {
    regex: /\breply\s+back\b/i,
    original: 'reply back',
    correction: 'reply',
    fix: (s) => s.replace(/\breply\s+back\b/gi, 'reply'),
    explanation: '"Reply" already means "answer back", so drop "back".',
    explanationTa: '"reply" என்ற சொல்லிலேயே பதில் அளித்தல் உள்ளது; "back" தேவையில்லை.',
  },
  {
    regex: /\b(he|she)\s+(go|work|study|learn|speak|like|want|come)\b(?!\w)/i,
    original: 'he/she + base verb',
    correction: 'he/she + verb-s',
    fix: (s) =>
      s.replace(/\b(he|she)\s+(go|work|study|learn|speak|like|want|come)\b/gi, (_m, pron, verb) => {
        const forms = { go: 'goes', work: 'works', study: 'studies', learn: 'learns', speak: 'speaks', like: 'likes', want: 'wants', come: 'comes' };
        return `${pron} ${forms[verb.toLowerCase()] || verb + 's'}`;
      }),
    explanation: 'In the simple present tense, add -s/-es after he, she, or it (e.g., "She works").',
    explanationTa: 'நிகழ்காலத்தில் He / She / It வரும்போது வினைச்சொல்லுடன் -s / -es சேர்க்க வேண்டும்.',
  },
];

const TOPIC_VOCAB_POOLS = {
  interview: [
    { word: 'Initiative', tamil: 'முன்முயற்சி', partOfSpeech: 'noun', pronunciation: 'i-NISH-uh-tiv', example: 'I took the initiative to organize our project checklist.' },
    { word: 'Outcome', tamil: 'விளைவு / முடிவு', partOfSpeech: 'noun', pronunciation: 'OWT-kum', example: 'As a result, the outcome exceeded our target.' },
    { word: 'Adaptable', tamil: 'சூழலுக்கு ஏற்ப மாறும்', partOfSpeech: 'adj', pronunciation: 'uh-DAP-tuh-buhl', example: 'I am adaptable when priorities change quickly.' },
    { word: 'Consistent', tamil: 'தொடர்ச்சியான', partOfSpeech: 'adj', pronunciation: 'kuhn-SIS-tuhnt', example: 'Consistent effort helped me improve my speaking.' },
  ],
  academic: [
    { word: 'Clarify', tamil: 'தெளிவுபடுத்துதல்', partOfSpeech: 'verb', pronunciation: 'KLAIR-uh-fye', example: 'Could you clarify this concept with one example?' },
    { word: 'Perspective', tamil: 'பார்வைக்கோணம்', partOfSpeech: 'noun', pronunciation: 'per-SPEK-tiv', example: 'Hearing another perspective improved our assignment.' },
    { word: 'Methodology', tamil: 'ஆய்வு முறை', partOfSpeech: 'noun', pronunciation: 'meth-uh-DOL-uh-jee', example: 'We revised our methodology after the pilot test.' },
    { word: 'Summarize', tamil: 'சுருக்கமாகக் கூறுதல்', partOfSpeech: 'verb', pronunciation: 'SUM-uh-ryze', example: 'Let me summarize our key findings in two minutes.' },
  ],
  workplace: [
    { word: 'Alignment', tamil: 'ஒருமித்த புரிதல்', partOfSpeech: 'noun', pronunciation: 'uh-LYNE-muhnt', example: 'Let us confirm alignment on the deadline before we proceed.' },
    { word: 'Prioritize', tamil: 'முன்னுரிமை அளித்தல்', partOfSpeech: 'verb', pronunciation: 'prye-OR-uh-tyze', example: 'We should prioritize the client blocker today.' },
    { word: 'Follow up', tamil: 'தொடர்ந்து விசாரித்தல்', partOfSpeech: 'phrasal verb', pronunciation: 'FOL-oh up', example: 'I will follow up by email before 5 PM.' },
    { word: 'Feasible', tamil: 'நடைமுறைக்கு சாத்தியமான', partOfSpeech: 'adj', pronunciation: 'FEE-zuh-buhl', example: 'A phased rollout looks more feasible this week.' },
  ],
  everyday: [
    { word: 'Comfortable', tamil: 'இயல்பான / வசதியான', partOfSpeech: 'adj', pronunciation: 'KUMF-ter-buhl', example: 'I feel more comfortable speaking slowly.' },
    { word: 'Routine', tamil: 'அன்றாட வழக்கம்', partOfSpeech: 'noun', pronunciation: 'roo-TEEN', example: 'A short morning routine keeps me focused.' },
    { word: 'Supportive', tamil: 'ஆதரவான', partOfSpeech: 'adj', pronunciation: 'suh-POR-tiv', example: 'My friends are very supportive of my goals.' },
    { word: 'Confident', tamil: 'தன்னம்பிக்கையான', partOfSpeech: 'adj', pronunciation: 'KON-fi-duhnt', example: 'Daily speaking helps me feel more confident.' },
  ],
};

function pickVocabPool(topic, role) {
  const t = `${topic || ''} ${role || ''}`.toLowerCase();
  if (/interview|career|job|resume|role/.test(t)) return TOPIC_VOCAB_POOLS.interview;
  if (/professor|class|college|lab|research|study|exam|assign|teach/.test(t)) return TOPIC_VOCAB_POOLS.academic;
  if (/manager|client|colleague|meeting|deadline|email|project|work|team/.test(t)) return TOPIC_VOCAB_POOLS.workplace;
  return TOPIC_VOCAB_POOLS.everyday;
}

function normalizeSentence(input) {
  let clean = (input || '').trim().replace(/\s+/g, ' ');
  if (!clean) return '';
  clean = clean.replace(/\bi\b/g, 'I');
  clean = clean.charAt(0).toUpperCase() + clean.slice(1);
  if (!/[.!?]$/.test(clean)) clean += '.';
  return clean;
}

export function createDemoStart({ topic, level = 'beginner', role = 'friendly tutor' }) {
  const safeRole = ROLE_OPENERS[role] ? role : 'friendly tutor';
  const safeLevel = ROLE_OPENERS[safeRole][level] ? level : 'beginner';
  const question = ROLE_OPENERS[safeRole][safeLevel](topic || 'everyday speaking');
  const hints = TAMIL_HINTS[safeLevel] || TAMIL_HINTS.beginner;

  return {
    mode: 'local-practice',
    provider: 'Local Practice Mode (no live AI connected)',
    model: 'local-rule-analyzer',
    question,
    tamilHint: hints[0].hint,
    starters: hints[0].starters,
    encouragement: 'Local practice mode is active — take your time and write or speak your natural answer!',
  };
}

export function createDemoHint({ level = 'beginner', topic = 'this topic', turnIndex = 0 }) {
  const safeLevel = TAMIL_HINTS[level] ? level : 'beginner';
  const list = TAMIL_HINTS[safeLevel];
  const item = list[turnIndex % list.length];
  return {
    mode: 'local-practice',
    tamilHint: `${item.hint} (தலைப்பு: ${topic})`,
    starters: item.starters,
  };
}

export function createDemoTurn({ message, topic, level = 'beginner', role = 'friendly tutor', turnIndex = 0 }) {
  const raw = (message || '').trim();
  const words = raw.split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const safeLevel = FOLLOW_UPS[level] ? level : 'beginner';

  let fixedText = raw;
  const grammarErrors = [];
  const phrasesToAvoid = [];

  // Only report REAL matches detected in the learner's sentence — never invent mistakes!
  for (const rule of GRAMMAR_RULES) {
    if (rule.regex.test(fixedText)) {
      fixedText = rule.fix(fixedText);
      grammarErrors.push({
        original: rule.original,
        correction: rule.correction,
        explanation: rule.explanation,
        explanationTa: rule.explanationTa,
      });
      if (rule.avoid) {
        phrasesToAvoid.push(rule.avoid);
      }
    }
  }

  const correctedSentence = normalizeSentence(fixedText);

  const hasConnector = /\b(because|so|although|however|while|when|for example|since|therefore)\b/i.test(raw);
  const strength =
    grammarErrors.length === 0 && wordCount >= 10
      ? `Your answer is already clear and natural (${wordCount} words) with no common grammar issues detected in local checks.`
      : hasConnector
        ? `Great structure! You connected your ideas smoothly using a linking word, which keeps your message easy to follow.`
        : wordCount >= 8
          ? `Nice clarity! You stayed focused on "${topic || 'the topic'}" and shared a complete thought (${wordCount} words).`
          : `Good start! You got your main idea across clearly — short sentences are a great way to build confidence.`;

  const tamilSummary =
    grammarErrors.length === 0
      ? `நல்ல முயற்சி! உங்கள் வாக்கியத்தில் பொதுவான இலக்கணப் பிழை எதுவும் கண்டறியப்படவில்லை. கீழேயுள்ள புதிய வார்த்தைகளை அடுத்த பதிலில் முயன்று பாருங்கள்.`
      : `${grammarErrors.length} சிறிய திருத்தம் மட்டும் உள்ளது — அதை மாற்றினால் உங்கள் வாக்கியம் மேலும் இயல்பாக இருக்கும். தொடர்ந்து பேசுங்கள்!`;

  const followUps = FOLLOW_UPS[safeLevel];
  const followUpQuestion = followUps[turnIndex % followUps.length];

  const tutorReply =
    grammarErrors.length === 0
      ? `Thank you for sharing that — your message came through clearly.`
      : `Thanks for sharing your answer! I understood your point right away, and one small phrasing tweak will make it even smoother.`;

  const pool = pickVocabPool(topic, role);
  const suggestedVocabulary = pool.slice(0, 3);
  const hints = TAMIL_HINTS[safeLevel];
  const hintObj = hints[(turnIndex + 1) % hints.length];

  const interviewScores =
    role === 'interviewer'
      ? {
          clarity: grammarErrors.length === 0 ? 4 : 3,
          structure: hasConnector ? 4 : 3,
          confidence: wordCount >= 14 ? 4 : 3,
          relevance: wordCount >= 5 ? 4 : 3,
          note:
            wordCount >= 14
              ? 'Local-practice estimate: good detail. Add one specific result or metric to strengthen your real interview answer.'
              : 'Local-practice estimate: clear start. Try Point → Example → Result to add depth.',
        }
      : undefined;

  return {
    mode: 'local-practice',
    provider: 'Local Practice Mode (no live AI connected)',
    model: 'local-rule-analyzer',
    correctedSentence,
    grammarErrors,
    suggestedVocabulary,
    phrasesToAvoid,
    strength,
    tamilSummary,
    tutorReply,
    followUpQuestion,
    tamilHint: hintObj.hint,
    starters: hintObj.starters,
    interviewScores,
  };
}
