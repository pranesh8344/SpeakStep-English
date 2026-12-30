import { Milestone } from '../types';

export const MILESTONES: Milestone[] = [
  { id: 'm1', label: 'Getting started', labelTa: 'தொடக்கம்', requiredLessons: 0 },
  { id: 'm2', label: 'First 3 lessons done', labelTa: 'முதல் 3 பாடங்கள் முடிந்தன', requiredLessons: 3 },
  { id: 'm3', label: 'Steady daily speaker', labelTa: 'தொடர்ச்சியான பேச்சாளர்', requiredLessons: 10 },
  { id: 'm4', label: 'Class & team confident', labelTa: 'வகுப்பு & குழு தன்னம்பிக்கை', requiredLessons: 25 },
  { id: 'm5', label: 'Presentation ready', labelTa: 'விளக்கக்காட்சித் தயார்நிலை', requiredLessons: 50 },
  { id: 'm6', label: 'Interview & leadership fluent', labelTa: 'நேர்காணல் & தலைமைத்துவச் சரளம்', requiredLessons: 100 },
];

export interface AlphabetItem {
  letter: string;
  sound: string;
  soundTa: string;
  word: string;
  wordTa: string;
}

export const ALPHABET_DATA: AlphabetItem[] = [
  { letter: 'A', sound: 'ay / æ', soundTa: 'ஏ / அ', word: 'Apple', wordTa: 'ஆப்பிள்' },
  { letter: 'B', sound: 'bee / b', soundTa: 'பி / ப்', word: 'Book', wordTa: 'புத்தகம்' },
  { letter: 'C', sound: 'see / k', soundTa: 'ஸி / க்', word: 'Class', wordTa: 'வகுப்பு' },
  { letter: 'D', sound: 'dee / d', soundTa: 'டி / ட்', word: 'Deadline', wordTa: 'காலக்கெடு' },
  { letter: 'E', sound: 'ee / e', soundTa: 'இ / எ', word: 'Email', wordTa: 'மின்னஞ்சல்' },
  { letter: 'F', sound: 'eff / f', soundTa: 'எஃப்', word: 'Feedback', wordTa: 'பின்னூட்டம்' },
  { letter: 'G', sound: 'jee / g', soundTa: 'ஜி / க்', word: 'Goal', wordTa: 'இலக்கு' },
  { letter: 'H', sound: 'aitch / h', soundTa: 'எச் / ஹ்', word: 'Help', wordTa: 'உதவி' },
  { letter: 'I', sound: 'eye / i', soundTa: 'ஐ / இ', word: 'Idea', wordTa: 'யோசனை' },
  { letter: 'J', sound: 'jay / dʒ', soundTa: 'ஜே / ஜ்', word: 'Job', wordTa: 'வேலை' },
  { letter: 'K', sound: 'kay / k', soundTa: 'கே / க்', word: 'Kind', wordTa: 'அன்பான' },
  { letter: 'L', sound: 'ell / l', soundTa: 'எல் / ல்', word: 'Lecture', wordTa: 'விரிவுரை' },
  { letter: 'M', sound: 'em / m', soundTa: 'எம் / ம்', word: 'Meeting', wordTa: 'கூட்டம்' },
  { letter: 'N', sound: 'en / n', soundTa: 'என் / ன்', word: 'Notes', wordTa: 'குறிப்புகள்' },
  { letter: 'O', sound: 'oh / ɒ', soundTa: 'ஓ / ஆ', word: 'Office', wordTa: 'அலுவலகம்' },
  { letter: 'P', sound: 'pee / p', soundTa: 'பி / ப்', word: 'Project', wordTa: 'திட்டம்' },
  { letter: 'Q', sound: 'cue / kw', soundTa: 'க்யூ / க்வ', word: 'Question', wordTa: 'கேள்வி' },
  { letter: 'R', sound: 'ar / r', soundTa: 'ஆர் / ர்', word: 'Research', wordTa: 'ஆராய்ச்சி' },
  { letter: 'S', sound: 'ess / s', soundTa: 'எஸ் / ஸ்', word: 'Slide', wordTa: 'ஸ்லைடு' },
  { letter: 'T', sound: 'tee / t', soundTa: 'டி / ட்', word: 'Team', wordTa: 'குழு' },
  { letter: 'U', sound: 'you / ʌ', soundTa: 'யூ / அ', word: 'Update', wordTa: 'புதுப்பிப்பு' },
  { letter: 'V', sound: 'vee / v', soundTa: 'வீ / வ்', word: 'Voice', wordTa: 'குரல்' },
  { letter: 'W', sound: 'double-u / w', soundTa: 'டபிள்யூ / வ்', word: 'Work', wordTa: 'பணி' },
  { letter: 'X', sound: 'ex / ks', soundTa: 'எக்ஸ்', word: 'Exam', wordTa: 'தேர்வு' },
  { letter: 'Y', sound: 'why / j', soundTa: 'ஒய் / ய்', word: 'Yes', wordTa: 'ஆம்' },
  { letter: 'Z', sound: 'zed / z', soundTa: 'ஸெட் / ஸ்', word: 'Zoom', wordTa: 'காணொலி அழைப்பு' },
];

export const SENTENCE_PATTERNS = [
  {
    starter: 'I am',
    tamilHint: 'நான் ... ஆக இருக்கிறேன்',
    options: [
      { en: 'a college student preparing for interviews.', ta: 'நேர்காணலுக்குத் தயாராகும் கல்லூரி மாணவர்.' },
      { en: 'an assistant professor improving spoken fluency.', ta: 'பேச்சுச் சரளத்தை மேம்படுத்தும் உதவிப் பேராசிரியர்.' },
      { en: 'learning English step by step every morning.', ta: 'தினமும் காலையில் படிப்படியாக ஆங்கிலம் கற்கிறேன்.' },
      { en: 'ready to share a quick update today.', ta: 'இன்று சுருக்கமான தகவல் கொடுக்கத் தயாராக இருக்கிறேன்.' },
    ],
  },
  {
    starter: 'Could you please',
    tamilHint: 'தயவுசெய்து ... முடியுமா?',
    options: [
      { en: 'explain that concept one more time?', ta: 'அந்தக் கருத்தை மீண்டும் ஒருமுறை விளக்க முடியுமா?' },
      { en: 'share your feedback on my draft?', ta: 'என் வரைவு குறித்த பின்னூட்டத்தைப் பகிர முடியுமா?' },
      { en: 'confirm tomorrow’s meeting time?', ta: 'நாளைய கூட்ட நேரத்தை உறுதிப்படுத்த முடியுமா?' },
      { en: 'speak a little slowly?', ta: 'சற்று மெதுவாகப் பேச முடியுமா?' },
    ],
  },
  {
    starter: 'In my opinion,',
    tamilHint: 'என் கருத்தில்,',
    options: [
      { en: 'simple sentences sound clearest.', ta: 'எளிய வாக்கியங்களே மிகத் தெளிவாகக் கேட்கும்.' },
      { en: 'we should test the prototype first.', ta: 'முதலில் முன்மாதிரியைச் சோதிப்பது நல்லது.' },
      { en: 'daily speaking builds lasting confidence.', ta: 'தினசரி பேச்சு நிலைத்த தன்னம்பிக்கையைக் கொடுக்கும்.' },
      { en: 'breaking tasks into steps saves time.', ta: 'பணிகளைப் பிரிப்பது நேரத்தை மிச்சப்படுத்தும்.' },
    ],
  },
];
