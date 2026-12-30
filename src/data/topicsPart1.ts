import { SpeakingTopic } from '../types';

export const TOPICS_PART_1: SpeakingTopic[] = [
  {
    id: 'introduce-yourself',
    number: 1,
    title: 'Introduce yourself',
    titleTa: 'உங்களை அறிமுகப்படுத்திக்கொள்ளுங்கள்',
    category: 'Personal',
    recommendedFor: ['school', 'college', 'professional'],
    beginnerSample:
      'Hello! My name is Karthik. I am from Coimbatore. I am a final-year college student. I like reading books and playing cricket. I want to speak English confidently.',
    beginnerSampleTa:
      'வணக்கம்! என் பெயர் கார்த்திக். நான் கோயம்புத்தூரைச் சேர்ந்தவன். நான் இறுதியாண்டு கல்லூரி மாணவன். எனக்கு புத்தகம் படிப்பதும் கிரிக்கெட் விளையாடுவதும் பிடிக்கும். நான் தன்னம்பிக்கையுடன் ஆங்கிலம் பேச விரும்புகிறேன்.',
    intermediateSample:
      'Good morning! I am Karthik, originally from Coimbatore. Currently, I am pursuing my degree in Computer Science. Outside of my studies, I enjoy reading biographies and playing cricket on weekends. I am actively practicing English every day because I want to communicate clearly in interviews and group discussions.',
    advancedSample:
      'Good morning, thank you for the opportunity to introduce myself. I am Karthik, a final-year Computer Science student based in Coimbatore. Over the past two years, I have built a strong foundation in problem-solving through academic projects and peer collaboration. Beyond academics, I recharge by reading non-fiction and playing team sports, which taught me discipline and communication. My immediate goal is to start my career in a collaborative environment where I can keep learning and contribute meaningfully.',
    advancedStructure: ['Warm greeting & name', 'Current role or study', 'Strength or real example', 'Short future goal'],
    vocabulary: [
      { word: 'Currently', pronunciation: 'KUR-uhnt-lee', tamil: 'தற்போது', example: 'Currently, I am studying in Chennai.' },
      { word: 'Opportunity', pronunciation: 'op-er-TOO-nuh-tee', tamil: 'வாய்ப்பு', example: 'Thank you for this opportunity.' },
      { word: 'Confidently', pronunciation: 'KON-fi-duhnt-lee', tamil: 'தன்னம்பிக்கையுடன்', example: 'She speaks English confidently.' },
      { word: 'Background', pronunciation: 'BAK-ground', tamil: 'பின்னணி', example: 'I come from a supportive family background.' },
    ],
    starters: ['Hello, my name is…', 'I am originally from…', 'Currently, I am studying / working as…', 'In my free time, I enjoy…'],
    questions: ['What is your name and where are you from?', 'What do you currently study or do for work?'],
    followUps: ['What is one skill you are proud of?', 'What made you choose your current field?'],
    speakingTask: 'Introduce yourself in 45 seconds using: Name → Place → Study/Work → One hobby → One goal.',
    speakingTaskTa: 'பெயர் → ஊர் → படிப்பு/வேலை → ஒரு விருப்பம் → ஒரு இலக்கு என்ற வரிசையில் 45 விநாடிகள் பேசுங்கள்.',
  },
  {
    id: 'your-family',
    number: 2,
    title: 'Talk about your family',
    titleTa: 'உங்கள் குடும்பத்தைப் பற்றிப் பேசுங்கள்',
    category: 'Personal',
    recommendedFor: ['school', 'college'],
    beginnerSample:
      'There are four people in my family: my father, my mother, my younger sister, and me. My father works in a shop. My mother is a homemaker. We eat dinner together every night. I love my family very much.',
    beginnerSampleTa:
      'என் குடும்பத்தில் நான்கு பேர் உள்ளனர்: அப்பா, அம்மா, தங்கை மற்றும் நான். அப்பா ஒரு கடையில் வேலை செய்கிறார். அம்மா இல்லத்தரசி. நாங்கள் தினமும் இரவு ஒன்றாகச் சாப்பிடுவோம்.',
    intermediateSample:
      'I come from a close-knit family of four. My father is hardworking and always encourages me to stay curious, while my mother manages our home with incredible patience. My younger sister is still in school and loves drawing. Even when we are busy, we try to share dinner together and talk about our day.',
    advancedSample:
      'I am fortunate to belong to a close-knit family of four who have shaped my values deeply. My parents taught me the importance of consistency and humility, often balancing demanding responsibilities without complaint. What I cherish most is our evening routine—regardless of how hectic the day gets, we reconnect over dinner and support each other’s goals. That sense of belonging gives me the confidence to pursue ambitious challenges.',
    advancedStructure: ['Family size & bond', 'Key members & qualities', 'A shared tradition', 'What they taught you'],
    vocabulary: [
      { word: 'Close-knit', pronunciation: 'klohs-NIT', tamil: 'நெருக்கமான பாசமுள்ள', example: 'We are a close-knit family.' },
      { word: 'Supportive', pronunciation: 'suh-POR-tiv', tamil: 'ஆதரவான', example: 'My parents are very supportive of my goals.' },
      { word: 'Homemaker', pronunciation: 'HOHM-may-ker', tamil: 'இல்லத்தரசி', example: 'My mother is a wonderful homemaker.' },
      { word: 'Tradition', pronunciation: 'truh-DISH-uhn', tamil: 'மரபு / பழக்கம்', example: 'Celebrating Pongal together is our tradition.' },
    ],
    starters: ['There are … members in my family.', 'What I admire about my parents is…', 'Whenever we meet, we love to…', 'My family always encourages me to…'],
    questions: ['How many members are in your family?', 'Who are you closest to in your family?'],
    followUps: ['What is a happy memory you share with your family?', 'What value did your parents teach you?'],
    speakingTask: 'Describe each family member with one kind adjective and share one family habit.',
    speakingTaskTa: 'ஒவ்வொரு குடும்ப உறுப்பினரையும் ஒரு நல்ல பண்புச்சொல்லால் விவரித்து ஒரு குடும்பப் பழக்கத்தைச் சொல்லுங்கள்.',
  },
  {
    id: 'your-hometown',
    number: 3,
    title: 'Describe your hometown',
    titleTa: 'உங்கள் சொந்த ஊரைப் பற்றி விவரியுங்கள்',
    category: 'Personal',
    recommendedFor: ['school', 'college', 'professional'],
    beginnerSample:
      'My hometown is Madurai. It is a famous city in Tamil Nadu. It is known for the Meenakshi Amman Temple and tasty food. The people are very friendly. I like visiting my hometown during holidays.',
    beginnerSampleTa:
      'என் சொந்த ஊர் மதுரை. இது தமிழ்நாட்டின் புகழ்பெற்ற நகரம். மீனாட்சி அம்மன் கோவிலுக்கும் சுவையான உணவுக்கும் இது பெயர் பெற்றது. இங்குள்ள மக்கள் மிகவும் அன்பானவர்கள்.',
    intermediateSample:
      'I grew up in Madurai, a vibrant city in southern Tamil Nadu. It is famous for its historic temples, bustling markets, and rich food culture. Although the summers can be quite hot, the warmth of the people and the lively evenings make it truly special. Whenever I visit home, I love walking near the temple streets and having idli and sambar at a local shop.',
    advancedSample:
      'I hail from Madurai, one of Tamil Nadu’s oldest cultural centers. What defines the city isn’t just its iconic architecture, but the energy of its people—hospitable, expressive, and deeply proud of their traditions. Over the last decade, Madurai has blended its heritage with growing educational institutions and modern infrastructure. Even while living elsewhere, returning home reminds me to stay grounded.',
    advancedStructure: ['Location & identity', 'Famous feature or culture', 'Honest detail (weather/traffic)', 'Personal connection'],
    vocabulary: [
      { word: 'Vibrant', pronunciation: 'VYE-bruhnt', tamil: 'சுறுசுறுப்பான / உயிர்ப்பான', example: 'Madurai is a vibrant cultural city.' },
      { word: 'Hospitable', pronunciation: 'HOS-pi-tuh-buhl', tamil: 'விருந்தோம்பல் நிறைந்த', example: 'Local people are warm and hospitable.' },
      { word: 'Heritage', pronunciation: 'HER-i-tij', tamil: 'பாரம்பரியம்', example: 'The town has a rich heritage.' },
      { word: 'Peaceful', pronunciation: 'PEES-fuhl', tamil: 'அமைதியான', example: 'My village is quiet and peaceful.' },
    ],
    starters: ['My hometown is located in…', 'It is well known for…', 'What I love most about it is…', 'Over the years, it has changed by…'],
    questions: ['Where is your hometown located?', 'What is your hometown famous for?'],
    followUps: ['What would you recommend a visitor try there?', 'How has your hometown changed recently?'],
    speakingTask: 'Pretend a visitor is coming tomorrow. Recommend 1 place to see and 1 food to try.',
    speakingTaskTa: 'ஒரு விருந்தினர் நாளை வருகிறார் எனக் கருதி, ஒரு இடம் மற்றும் ஒரு உணவைப் பரிந்துரைக்கவும்.',
  },
  {
    id: 'daily-routine',
    number: 4,
    title: 'Describe your daily routine',
    titleTa: 'உங்கள் அன்றாட வழக்கத்தைப் பற்றிப் பேசுங்கள்',
    category: 'Daily Life',
    recommendedFor: ['school', 'college', 'professional'],
    beginnerSample:
      'I wake up at 6:30 in the morning. I brush my teeth, take a bath, and have breakfast. I go to college by bus at 8:00 AM. In the evening, I study and talk to my family. I sleep around 10:30 PM.',
    beginnerSampleTa:
      'நான் காலை 6:30 மணிக்கு எழுந்திருப்பேன். பல் துலக்கி, குளித்துவிட்டு காலை உணவு சாப்பிடுவேன். 8 மணிக்கு பேருந்தில் கல்லூரிக்குச் செல்வேன். மாலை படித்துவிட்டு குடும்பத்துடன் பேசுவேன்.',
    intermediateSample:
      'On weekdays, I usually wake up around 6:30 AM and drink a glass of warm water. After getting ready and having breakfast, I leave for college by 8:00 AM. My afternoons are filled with lectures and group work. When I get home, I unwind for half an hour before practicing English and finishing my assignments. I try to put my phone away by 10:00 PM so I can sleep well.',
    advancedSample:
      'I try to structure my weekdays around energy levels rather than a rigid clock. I start early at 6:15 AM with a brief walk and fifteen minutes of English speaking practice while my mind is fresh. The middle of the day is dedicated to focused academic or professional work, broken up by short pauses to reset. In the evenings, I intentionally disconnect from work, spend time with family, and review one priority for the next morning.',
    advancedStructure: ['Morning anchor habit', 'Main work/study block', 'Evening recharge', 'Bedtime reflection'],
    vocabulary: [
      { word: 'Routine', pronunciation: 'roo-TEEN', tamil: 'அன்றாட வழக்கம்', example: 'A morning routine keeps me focused.' },
      { word: 'Unwind', pronunciation: 'un-WYND', tamil: 'ஓய்வெடுத்து மனதைத் தளர்த்துதல்', example: 'I listen to music to unwind.' },
      { word: 'Commute', pronunciation: 'kuh-MYOOT', tamil: 'பணி/கல்லூரிப் பயணம்', example: 'My daily commute takes 30 minutes.' },
      { word: 'Consistent', pronunciation: 'kuhn-SIS-tuhnt', tamil: 'தொடர்ச்சியான', example: 'Consistent practice builds fluency.' },
    ],
    starters: ['I usually wake up at…', 'After breakfast, I…', 'In the evening, I like to unwind by…', 'One habit I want to add is…'],
    questions: ['What time do you usually wake up?', 'What is the busiest part of your day?'],
    followUps: ['Which part of your routine do you enjoy most?', 'What one habit would you like to improve?'],
    speakingTask: 'Use "first", "then", "after that", and "finally" to describe your day in 60 seconds.',
    speakingTaskTa: '"first", "then", "after that", "finally" பயன்படுத்தி உங்கள் நாளை 60 விநாடிகளில் சொல்லுங்கள்.',
  },
  {
    id: 'house-or-room',
    number: 5,
    title: 'Describe your house or room',
    titleTa: 'உங்கள் வீடு அல்லது அறையை விவரியுங்கள்',
    category: 'Daily Life',
    recommendedFor: ['school', 'college'],
    beginnerSample:
      'I live in a small, comfortable house. It has two bedrooms, a hall, and a kitchen. My favorite place is my room. There is a bed, a study table, and a big window. It is very bright and clean.',
    beginnerSampleTa:
      'நான் ஒரு சிறிய, வசதியான வீட்டில் வசிக்கிறேன். அதில் இரண்டு படுக்கையறைகள், ஒரு கூடம் மற்றும் சமையலறை உள்ளது. என் அறை எனக்கு மிகவும் பிடிக்கும்.',
    intermediateSample:
      'My family lives in a cozy two-bedroom house with a small veranda outside. My favorite corner is definitely my study desk beside the window, where cool air comes in during the evenings. I keep my books neatly stacked on a shelf and a few sticky notes with English words on the wall. It feels calm and helps me focus.',
    advancedSample:
      'Rather than being extravagant, our home feels warm, practical, and lived-in. The living room naturally acts as the heart of the house where conversations unfold over tea. My own room is minimalist—a wooden desk, natural light from the east-facing window, and a dedicated shelf for books. Having a clutter-free environment noticeably improves how calmly I think and prepare for the day.',
    advancedStructure: ['Overall vibe', 'Key rooms or corner', 'Sensory detail (light/air/sound)', 'How it makes you feel'],
    vocabulary: [
      { word: 'Cozy', pronunciation: 'KOH-zee', tamil: 'அருமையான / வசதியான', example: 'We have a cozy living room.' },
      { word: 'Ventilation', pronunciation: 'ven-ti-LAY-shuhn', tamil: 'காற்றோட்டம்', example: 'The room has good ventilation.' },
      { word: 'Minimalist', pronunciation: 'MIN-uh-muh-list', tamil: 'எளிமையான அலங்காரத்துடன்', example: 'I prefer a minimalist study desk.' },
      { word: 'Clutter-free', pronunciation: 'KLUT-er free', tamil: 'குழப்பமின்றி சுத்தமான', example: 'A clutter-free room improves focus.' },
    ],
    starters: ['I live in a…', 'My favorite corner is…', 'Near the window, there is…', 'I like it because it feels…'],
    questions: ['Do you live in a house or an apartment?', 'Which room do you spend the most time in?'],
    followUps: ['What would you change about your room if you could?', 'Do you prefer a quiet room or a lively home?'],
    speakingTask: 'Describe your study corner as if you are painting a picture with words.',
    speakingTaskTa: 'உங்கள் படிக்கும் இடத்தை ஒரு ஓவியம் போல் வார்த்தைகளால் விவரியுங்கள்.',
  },
  {
    id: 'favorite-food',
    number: 6,
    title: 'Talk about your favorite food',
    titleTa: 'உங்களுக்குப் பிடித்த உணவைப் பற்றிப் பேசுங்கள்',
    category: 'Daily Life',
    recommendedFor: ['school', 'college', 'professional'],
    beginnerSample:
      'My favorite food is crispy dosa with hot sambar and coconut chutney. My mother makes the best dosa at home. It is tasty and healthy. I usually eat it for breakfast on Sundays.',
    beginnerSampleTa:
      'எனக்குப் பிடித்த உணவு மொறுமொறுப்பான தோசையும் சூடான சாம்பார், தேங்காய் சட்னியும். என் அம்மா வீட்டில் மிகச் சுவையாகச் செய்வார்.',
    intermediateSample:
      'If I had to pick just one favorite dish, it would be crispy masala dosa served with fresh coconut chutney and spicy sambar. I love the contrast between the golden, crunchy outside and the soft potato filling inside. Whenever I feel tired after a long week, a plate of homemade dosa immediately lifts my mood.',
    advancedSample:
      'Food is often tied to memory, which is why crispy homemade dosa remains my absolute comfort meal. Beyond the balanced texture and aroma of roasted ghee, it reminds me of unhurried Sunday mornings at home with my family. Even though I enjoy trying cuisines from different regions, nothing matches the simplicity and nostalgia of a freshly made South Indian breakfast.',
    advancedStructure: ['Dish name', 'Taste & texture', 'Who makes it / when', 'Emotional memory'],
    vocabulary: [
      { word: 'Crispy', pronunciation: 'KRIS-pee', tamil: 'மொறுமொறுப்பான', example: 'I love crispy dosa for breakfast.' },
      { word: 'Aroma', pronunciation: 'uh-ROH-muh', tamil: 'நறுமணம்', example: 'The aroma of filter coffee fills the kitchen.' },
      { word: 'Comfort food', pronunciation: 'KUM-fert food', tamil: 'மனதுக்கு ஆறுதல் தரும் உணவு', example: 'Curd rice is my comfort food.' },
      { word: 'Flavorful', pronunciation: 'FLAY-ver-fuhl', tamil: 'சுவை நிறைந்த', example: 'The sambar is tangy and flavorful.' },
    ],
    starters: ['My favorite food is…', 'I love the taste because…', 'It reminds me of…', 'It tastes best when served with…'],
    questions: ['What is your favorite dish?', 'Do you prefer homemade food or restaurant food?'],
    followUps: ['Have you ever tried cooking your favorite dish?', 'What dish would you introduce to a foreign friend?'],
    speakingTask: 'Describe your favorite food using 3 taste/texture words (spicy, crispy, soft, sweet, aromatic).',
    speakingTaskTa: 'சுவை மற்றும் தன்மை சொல்லும் 3 வார்த்தைகளைப் பயன்படுத்தி உங்கள் விருப்ப உணவை விவரியுங்கள்.',
  },
  {
    id: 'best-friend',
    number: 7,
    title: 'Describe your best friend',
    titleTa: 'உங்கள் நெருங்கிய நண்பரைப் பற்றிப் பேசுங்கள்',
    category: 'Personal',
    recommendedFor: ['school', 'college'],
    beginnerSample:
      'My best friend is Priya. We met in school five years ago. She is kind, funny, and very helpful. When I am sad, she listens to me. I am happy to have a friend like her.',
    beginnerSampleTa:
      'என் நெருங்கிய தோழி பிரியா. நாங்கள் ஐந்து ஆண்டுகளுக்கு முன் பள்ளியில் சந்தித்தோம். அவள் அன்பானவள், நகைச்சுவையானவள் மற்றும் உதவும் குணம் கொண்டவள்.',
    intermediateSample:
      'My closest friend is Priya, whom I met during high school. What makes our friendship strong is that we can be completely honest with each other. She has a great sense of humor and always knows how to cheer me up before exams. Even when we don’t speak for days, we pick up right where we left off.',
    advancedSample:
      'True friendship isn’t measured by daily conversations, and my best friend Priya is living proof of that. Having known each other since school, we have grown through completely different phases while keeping our mutual respect intact. What I value most about her is her quiet reliability—she celebrates my wins genuinely and gives honest feedback when I need a reality check.',
    advancedStructure: ['Name & how you met', 'Best personality traits', 'A real example of support', 'Why the friendship lasts'],
    vocabulary: [
      { word: 'Reliable', pronunciation: 'ri-LYE-uh-buhl', tamil: 'நம்பகமான', example: 'He is a reliable friend.' },
      { word: 'Sense of humor', pronunciation: 'sens uhv HYOO-mer', tamil: 'நகைச்சுவை உணர்வு', example: 'She has a wonderful sense of humor.' },
      { word: 'Genuine', pronunciation: 'JEN-yoo-in', tamil: 'உண்மையான / நேர்மையான', example: 'Her advice is always genuine.' },
      { word: 'Cheer up', pronunciation: 'cheer up', tamil: 'உற்சாகப்படுத்துதல்', example: 'He always cheers me up when I worry.' },
    ],
    starters: ['My best friend is…', 'We first met when…', 'What I appreciate most about him/her is…', 'One memory I treasure is…'],
    questions: ['Who is your best friend and how did you meet?', 'What qualities make a good friend?'],
    followUps: ['How do you stay in touch when busy?', 'Has a friend ever helped you solve a difficult problem?'],
    speakingTask: 'Tell one short story showing why you trust your best friend.',
    speakingTaskTa: 'உங்கள் நண்பரை ஏன் நம்புகிறீர்கள் என்பதைக் காட்டும் ஒரு சிறிய நிகழ்வைச் சொல்லுங்கள்.',
  },
  {
    id: 'your-hobbies',
    number: 8,
    title: 'Talk about your hobbies',
    titleTa: 'உங்கள் பொழுதுபோக்குகளைப் பற்றிப் பேசுங்கள்',
    category: 'Daily Life',
    recommendedFor: ['school', 'college', 'professional'],
    beginnerSample:
      'My hobbies are drawing, listening to music, and watching cricket. In the evening, I listen to Tamil and English songs. Hobbies help me relax and feel happy after a busy day.',
    beginnerSampleTa:
      'ஓவியம் வரைவது, இசை கேட்பது, கிரிக்கெட் பார்ப்பது ஆகியவை என் பொழுதுபோக்குகள். இவை பிஸியான நாளுக்குப் பிறகு மனதை அமைதிப்படுத்துகின்றன.',
    intermediateSample:
      'In my free time, I love sketching portraits and listening to podcasts. I started sketching during school holidays and realized how relaxing it is to stay away from screens for an hour. Recently, I also started listening to short English podcasts while walking, which doubles as fun speaking practice.',
    advancedSample:
      'I tend to gravitate toward hobbies that either spark creativity or clear my mind. Sketching forces me to slow down and notice small details, whereas evening walks with English podcasts keep me curious and mentally energized. Balancing productivity with genuinely enjoyable downtime prevents burnout and keeps my perspective fresh.',
    advancedStructure: ['Main hobbies', 'When you started', 'How it helps you mentally', 'New hobby you want to try'],
    vocabulary: [
      { word: 'Relaxing', pronunciation: 'ri-LAK-sing', tamil: 'மனதை அமைதிப்படுத்தும்', example: 'Gardening is very relaxing.' },
      { word: 'Recharge', pronunciation: 'ree-CHARJ', tamil: 'புத்துணர்வு பெறுதல்', example: 'Music helps me recharge after work.' },
      { word: 'Creative', pronunciation: 'kree-AY-tiv', tamil: 'படைப்பாற்றல் மிக்க', example: 'Photography is a creative hobby.' },
      { word: 'Downtime', pronunciation: 'DOWN-tyme', tamil: 'ஓய்வு நேரம்', example: 'Everyone needs healthy downtime.' },
    ],
    starters: ['In my free time, I love…', 'I picked up this hobby when…', 'It helps me relax because…', 'Soon, I would love to try…'],
    questions: ['What do you like to do in your free time?', 'How long have you had this hobby?'],
    followUps: ['Can a hobby turn into a career?', 'Do you prefer indoor or outdoor hobbies?'],
    speakingTask: 'Explain your favorite hobby and say how it makes you feel after 20 minutes.',
    speakingTaskTa: 'உங்கள் விருப்பப் பொழுதுபோக்கு 20 நிமிடங்களில் உங்களை எப்படி உணர வைக்கிறது என்று கூறுங்கள்.',
  },
  {
    id: 'school-college-work',
    number: 9,
    title: 'Talk about your school, college, or work',
    titleTa: 'உங்கள் பள்ளி, கல்லூரி அல்லது பணியைப் பற்றிப் பேசுங்கள்',
    category: 'Personal',
    recommendedFor: ['school', 'college', 'professional'],
    beginnerSample:
      'I study at a government college in Trichy. I am studying B.Com. My teachers are kind and explain clearly. My favorite subject is accounting. I enjoy meeting my classmates every day.',
    beginnerSampleTa:
      'நான் திருச்சியில் உள்ள அரசுக் கல்லூரியில் B.Com படிக்கிறேன். என் ஆசிரியர்கள் அன்பாகவும் தெளிவாகவும் கற்றுக்கொடுக்கிறார்கள்.',
    intermediateSample:
      'I currently work as a junior software support engineer in Chennai. My daily role involves answering customer questions, checking technical issues, and updating my team lead. What I enjoy most is solving real problems and learning something new every week. My colleagues are supportive and help me grow.',
    advancedSample:
      'Over the past year, I have been working as a customer support specialist in a fast-paced team environment. My core focus is bridging the gap between technical bugs and clear, calm communication with clients. What motivates me most is seeing how empathetic problem-solving turns a frustrated user into a loyal customer—and it has sharpened my professional English considerably.',
    advancedStructure: ['Role or course', 'Typical daily task', 'What you enjoy most', 'One skill you are building'],
    vocabulary: [
      { word: 'Colleague', pronunciation: 'KOL-eeg', tamil: 'சக ஊழியர்', example: 'My colleagues are very helpful.' },
      { word: 'Assignment', pronunciation: 'uh-SYNE-muhnt', tamil: 'பணி / ஒப்படைப்பு', example: 'I finished my college assignment early.' },
      { word: 'Collaborate', pronunciation: 'kuh-LAB-uh-rayt', tamil: 'இணைந்து செயல்படுதல்', example: 'We collaborate on team projects.' },
      { word: 'Responsibility', pronunciation: 'ri-spon-suh-BIL-uh-tee', tamil: 'பொறுப்பு', example: 'Client updates are my main responsibility.' },
    ],
    starters: ['I currently study / work at…', 'On a typical day, I…', 'What I enjoy most is…', 'Right now, I am learning how to…'],
    questions: ['Where do you study or work?', 'What do you enjoy most about your classes or job?'],
    followUps: ['What is the most challenging part of your role?', 'How has your team or school helped you grow?'],
    speakingTask: 'Explain what you do at school, college, or work in 3 simple sentences a child could understand.',
    speakingTaskTa: 'ஒரு குழந்தைக்குப் புரியும் வகையில் உங்கள் படிப்பு/வேலையை 3 எளிய வாக்கியங்களில் சொல்லுங்கள்.',
  },
  {
    id: 'favorite-movie-series',
    number: 10,
    title: 'Talk about your favorite movie or series',
    titleTa: 'உங்களுக்குப் பிடித்த திரைப்படம் அல்லது தொடர்',
    category: 'Daily Life',
    recommendedFor: ['school', 'college', 'professional'],
    beginnerSample:
      'My favorite movie is Soorarai Pottru. It is an inspiring Tamil movie. The hero works very hard to start an airline for common people. The music and acting are amazing. I watched it twice with my family.',
    beginnerSampleTa:
      'எனக்குப் பிடித்த படம் சூரரைப் போற்று. இது மிகவும் ஊக்கமளிக்கும் தமிழ் திரைப்படம். சாதாரண மக்களுக்காக விமான சேவை தொடங்க நாயகன் கடுமையாக உழைக்கிறார்.',
    intermediateSample:
      'One movie that stayed with me is Soorarai Pottru. It follows a determined young man who dreams of making air travel affordable for everyone. Even though he faces repeated failures, he refuses to give up. What really impressed me was the powerful acting and the realistic emotions around family sacrifice.',
    advancedSample:
      'If I had to recommend one film that blends strong storytelling with genuine inspiration, it would be Soorarai Pottru. Rather than relying on empty spectacle, the narrative focuses on resilience, ambition, and the quiet sacrifices behind big dreams. The pacing and performances keep you emotionally invested, leaving you motivated long after the credits roll.',
    advancedStructure: ['Title & genre', 'Simple plot (no spoilers)', 'Why it stands out', 'Who should watch it'],
    vocabulary: [
      { word: 'Inspiring', pronunciation: 'in-SPY-er-ing', tamil: 'ஊக்கமளிக்கும்', example: 'It is a deeply inspiring story.' },
      { word: 'Resilience', pronunciation: 'ri-ZIL-yuhns', tamil: 'விடாமுயற்சி / மீண்டு எழும் திறன்', example: 'The movie highlights human resilience.' },
      { word: 'Affordable', pronunciation: 'uh-FOR-duh-buhl', tamil: 'நியாயமான விலையில்', example: 'He wanted air travel to be affordable.' },
      { word: 'Recommend', pronunciation: 'rek-uh-MEND', tamil: 'பரிந்துரைத்தல்', example: 'I strongly recommend this series.' },
    ],
    starters: ['My favorite movie is…', 'It is a story about…', 'What touched me most was…', 'I would recommend it to anyone who…'],
    questions: ['What is your favorite movie or web series?', 'Why did it stay in your mind?'],
    followUps: ['Do you watch movies with English subtitles to learn?', 'What genre do you usually prefer?'],
    speakingTask: 'Summarize your favorite movie in 4 sentences WITHOUT giving away the ending!',
    speakingTaskTa: 'முடிவைச் சொல்லாமல் உங்கள் விருப்பப் படத்தை 4 வாக்கியங்களில் சுருக்கமாகச் சொல்லுங்கள்.',
  },
  {
    id: 'dream-job',
    number: 11,
    title: 'Describe your dream job',
    titleTa: 'உங்கள் கனவு வேலையைப் பற்றிப் பேசுங்கள்',
    category: 'Goals & Stories',
    recommendedFor: ['college', 'professional'],
    beginnerSample:
      'My dream job is to become a software developer. I like computers and solving problems. I want to build useful apps for people. I am learning coding and English to get this job.',
    beginnerSampleTa:
      'என் கனவு வேலை மென்பொருள் உருவாக்குநராக (Software Developer) ஆவது. எனக்குக் கணினியும் சிக்கல்களைத் தீர்ப்பதும் பிடிக்கும்.',
    intermediateSample:
      'My dream job is to work as a UX designer where I can combine creativity with technology. I love understanding how everyday people use apps and making them simpler for everyone—especially beginners. Right now, I am building small practice projects and improving my presentation skills so I can explain my ideas clearly.',
    advancedSample:
      'My ideal role sits at the intersection of product design and human impact—building accessible digital tools that genuinely simplify daily life. I am drawn to environments that value ownership, clear communication, and continuous learning. To bridge the gap between where I am today and that goal, I am sharpening both my technical portfolio and my ability to articulate design decisions concisely.',
    advancedStructure: ['Role & domain', 'Why it excites you', 'Impact you want to make', 'Steps you take today'],
    vocabulary: [
      { word: 'Career', pronunciation: 'kuh-REER', tamil: 'தொழில் வாழ்க்கை', example: 'I want a meaningful career in healthcare.' },
      { word: 'Impact', pronunciation: 'IM-pakt', tamil: 'தாக்கம் / பயன்', example: 'I want my work to have a positive impact.' },
      { word: 'Portfolio', pronunciation: 'port-FOH-lee-oh', tamil: 'பணித்தொகுப்பு', example: 'I am building my design portfolio.' },
      { word: 'Fulfilling', pronunciation: 'fool-FIL-ing', tamil: 'மனநிறைவு தரும்', example: 'Teaching is a fulfilling profession.' },
    ],
    starters: ['My dream job is to become…', 'What excites me about this field is…', 'To reach this goal, I am currently…', 'In five years, I hope to…'],
    questions: ['What is your dream job?', 'What skills are needed for that role?'],
    followUps: ['What matters more to you—salary or learning?', 'What is one step you can take this month toward it?'],
    speakingTask: 'Answer like an interview question: What is your dream role and why are you preparing for it?',
    speakingTaskTa: 'நேர்காணல் கேள்வி போல் உங்கள் கனவு வேலை மற்றும் உங்கள் தயாரிப்பைப் பற்றிப் பேசுங்கள்.',
  },
  {
    id: 'weekend-routine',
    number: 12,
    title: 'Explain your weekend routine',
    titleTa: 'உங்கள் வார இறுதி வழக்கத்தைப் பற்றிப் பேசுங்கள்',
    category: 'Daily Life',
    recommendedFor: ['school', 'college', 'professional'],
    beginnerSample:
      'On Saturdays, I wake up a little late. I help my parents clean the house. In the afternoon, I meet my friends or watch a movie. On Sunday, I relax and prepare for Monday.',
    beginnerSampleTa:
      'சனிக்கிழமைகளில் நான் சற்று தாமதமாக எழுந்திருப்பேன். வீட்டைச் சுத்தம் செய்யப் பெற்றோருக்கு உதவுவேன். ஞாயிறு அன்று ஓய்வெடுத்து திங்கட்கிழமைக்குத் தயாராவேன்.',
    intermediateSample:
      'My weekends are a mix of rest and catching up on personal tasks. On Saturday mornings, I usually go for a long walk and help with grocery shopping. Sunday afternoons are my favorite—we have a special homemade lunch, and later I spend an hour planning my goals for the upcoming week.',
    advancedSample:
      'I treat weekends as a reset rather than just two days off. Saturday is usually social and active—catching up with friends, exploring a local café, or completing personal errands. Sunday is intentionally slower: a family lunch, quiet reading, and a quick twenty-minute review of my schedule so Monday starts calmly instead of rushed.',
    advancedStructure: ['Saturday vibe', 'One enjoyable activity', 'Sunday reset habit', 'How it helps the week'],
    vocabulary: [
      { word: 'Errands', pronunciation: 'ER-uhndz', tamil: 'சிறு வெளியூர்/வீட்டு வேலைகள்', example: 'I finish my errands on Saturday morning.' },
      { word: 'Catch up', pronunciation: 'kach up', tamil: 'மீண்டும் சந்தித்துப் பேசுதல் / முடித்தல்', example: 'I love catching up with old friends.' },
      { word: 'Refresh', pronunciation: 'ri-FRESH', tamil: 'புத்துணர்வு பெறுதல்', example: 'A quiet Sunday helps refresh my mind.' },
      { word: 'Upcoming', pronunciation: 'UP-kum-ing', tamil: 'வரவிருக்கும்', example: 'I plan for the upcoming week.' },
    ],
    starters: ['On Saturdays, I usually…', 'My favorite part of the weekend is…', 'Sunday evenings are reserved for…', 'Compared to weekdays, weekends feel…'],
    questions: ['How do you usually spend your weekends?', 'Do you prefer staying home or going out on Sundays?'],
    followUps: ['What does your perfect weekend look like?', 'Do you study or work on weekends?'],
    speakingTask: 'Compare your Saturday and Sunday in 5 clear sentences.',
    speakingTaskTa: 'உங்கள் சனிக்கிழமையையும் ஞாயிற்றுக்கிழமையையும் 5 தெளிவான வாக்கியங்களில் ஒப்பிடுங்கள்.',
  },
  {
    id: 'your-childhood',
    number: 13,
    title: 'Talk about your childhood',
    titleTa: 'உங்கள் குழந்தைப் பருவத்தைப் பற்றிப் பேசுங்கள்',
    category: 'Goals & Stories',
    recommendedFor: ['school', 'college', 'professional'],
    beginnerSample:
      'My childhood was very happy. I grew up in a small town with my cousins. Every evening, we played hide-and-seek and cricket on the street. I miss those simple days.',
    beginnerSampleTa:
      'என் குழந்தைப் பருவம் மிகவும் மகிழ்ச்சியாக இருந்தது. நான் என் உறவினர்களுடன் ஒரு சிறிய ஊரில் வளர்ந்தேன். தினமும் மாலை நாங்கள் தெருவில் கிரிக்கெட் விளையாடுவோம்.',
    intermediateSample:
      'I have wonderful memories of growing up in a small town surrounded by relatives. Life felt much simpler back then—we had no smartphones, so every evening after school meant running outside to play until sunset. During summer vacations, visiting my grandparents’ village was the highlight of the entire year.',
    advancedSample:
      'Looking back, my childhood was defined by freedom, outdoor play, and the warmth of an extended family. Long before digital screens dominated free time, our afternoons were filled with street cricket, storytelling on the terrace, and imaginative games. Those unhurried years gave me a lasting appreciation for simple joys and strong community bonds.',
    advancedStructure: ['Where you grew up', 'Favorite game or memory', 'Summer vacation detail', 'How it differs from today'],
    vocabulary: [
      { word: 'Nostalgic', pronunciation: 'no-STAL-jik', tamil: 'பழைய நினைவுகளை மீட்டும்', example: 'Old photos make me feel nostalgic.' },
      { word: 'Extended family', pronunciation: 'ik-STEN-did FAM-uh-lee', tamil: 'கூட்டுக் குடும்ப உறவினர்கள்', example: 'I grew up near my extended family.' },
      { word: 'Carefree', pronunciation: 'KAIR-free', tamil: 'கவலையில்லாத', example: 'Childhood feels wonderfully carefree.' },
      { word: 'Highlight', pronunciation: 'HYE-lyte', tamil: 'மிகச் சிறந்த பகுதி', example: 'Visiting Grandma was the highlight of summer.' },
    ],
    starters: ['I grew up in…', 'One memory I still smile about is…', 'Back then, we used to…', 'Looking back, I realize…'],
    questions: ['Where did you grow up?', 'What games did you play as a child?'],
    followUps: ['How is childhood different for kids today?', 'What did you want to become when you were young?'],
    speakingTask: 'Use "used to" twice to talk about your childhood (e.g., "I used to play…").',
    speakingTaskTa: '"used to" என்பதை இரண்டு முறை பயன்படுத்தி உங்கள் குழந்தைப் பருவத்தை விவரியுங்கள்.',
  },
];
