const STORAGE_KEY = "pomogochi_pet";
const HISTORY_STORAGE_KEY = "pomogochi_history";

function loadHistory() {
  const saved = localStorage.getItem(HISTORY_STORAGE_KEY);
  return saved ? JSON.parse(saved) : [];
}

function saveQuizToHistory(record) {
  const history = loadHistory();
  history.unshift(record);
  localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
}

const DEFAULT_PET = {
  species: "pup",
  level: 1,
  exp: 0,
  totalScore: 0,
  streak: 0,
};

/* Multi-Pet Species Catalog, Habitats & 3-Stage Evolution Names */
const PET_CATALOG = {
  pup: {
    habitatClass: "habitat-meadow",
    stages: {
      1: { name: "PomoPup", label: "Stage 1: PomoPup" },
      2: { name: "PomoPaw", label: "Stage 2: PomoPaw" },
      3: { name: "PomoChamp", label: "Stage 3: PomoChamp" },
    },
  },
  ember: {
    habitatClass: "habitat-volcano",
    stages: {
      1: { name: "EmberKit", label: "Stage 1: EmberKit" },
      2: { name: "BlazeFox", label: "Stage 2: BlazeFox" },
      3: { name: "SolarFang", label: "Stage 3: SolarFang" },
    },
  },
  volt: {
    habitatClass: "habitat-storm",
    stages: {
      1: { name: "VoltKit", label: "Stage 1: VoltKit" },
      2: { name: "SparkLynx", label: "Stage 2: SparkLynx" },
      3: { name: "StormClaw", label: "Stage 3: StormClaw" },
    },
  },
};

/* Detailed Cute Creature Vector Sprites (3 Species x 3 Evolution Stages) */
const PET_SPRITES = {
  pup: {
    1: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M22 72 Q6 60 16 48 Q26 42 32 62 Z" fill="#facc15" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
        <ellipse cx="42" cy="98" rx="11" ry="8" fill="#fde047" stroke="#1e293b" stroke-width="3.5"/>
        <ellipse cx="78" cy="98" rx="11" ry="8" fill="#fde047" stroke="#1e293b" stroke-width="3.5"/>
        <ellipse cx="60" cy="70" rx="34" ry="30" fill="#fde047" stroke="#1e293b" stroke-width="3.5"/>
        <ellipse cx="60" cy="76" rx="20" ry="17" fill="#fef9c3"/>
        <path d="M35 45 L24 16 L48 36 Z" fill="#fde047" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M28 24 L24 16 L36 25 Z" fill="#1e293b"/>
        <path d="M85 45 L96 16 L72 36 Z" fill="#fde047" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M92 24 L96 16 L84 25 Z" fill="#1e293b"/>
        <circle cx="46" cy="60" r="6.5" fill="#1e293b"/>
        <circle cx="44" cy="58" r="2.2" fill="#ffffff"/>
        <circle cx="74" cy="60" r="6.5" fill="#1e293b"/>
        <circle cx="72" cy="58" r="2.2" fill="#ffffff"/>
        <circle cx="35" cy="71" r="6" fill="#fb7185"/>
        <circle cx="85" cy="71" r="6" fill="#fb7185"/>
        <ellipse cx="60" cy="67" rx="3.5" ry="2.5" fill="#1e293b"/>
        <path d="M51 74 Q60 83 69 74" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
      </svg>
    `,
    2: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M24 76 L6 62 L20 56 L10 42 L34 60 Z" fill="#f59e0b" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
        <ellipse cx="42" cy="100" rx="12" ry="8" fill="#fbbf24" stroke="#1e293b" stroke-width="3.5"/>
        <ellipse cx="78" cy="100" rx="12" ry="8" fill="#fbbf24" stroke="#1e293b" stroke-width="3.5"/>
        <ellipse cx="60" cy="70" rx="36" ry="31" fill="#fbbf24" stroke="#1e293b" stroke-width="3.5"/>
        <path d="M40 60 Q60 52 80 60 Q82 88 60 92 Q38 88 40 60 Z" fill="#fef3c7"/>
        <path d="M52 26 L60 12 L68 26 Z" fill="#f59e0b" stroke="#1e293b" stroke-width="3" stroke-linejoin="round"/>
        <path d="M33 44 L18 10 L47 34 Z" fill="#fbbf24" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M24 20 L18 10 L33 21 Z" fill="#1e293b"/>
        <path d="M87 44 L102 10 L73 34 Z" fill="#fbbf24" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M96 20 L102 10 L87 21 Z" fill="#1e293b"/>
        <path d="M37 83 Q60 91 83 83" fill="none" stroke="#3b82f6" stroke-width="6" stroke-linecap="round"/>
        <polygon points="60,82 55,91 61,91 58,99 67,89 61,89" fill="#fde047" stroke="#1e293b" stroke-width="1.5"/>
        <circle cx="46" cy="59" r="6.5" fill="#1e293b"/>
        <circle cx="44" cy="57" r="2.2" fill="#ffffff"/>
        <circle cx="74" cy="59" r="6.5" fill="#1e293b"/>
        <circle cx="72" cy="57" r="2.2" fill="#ffffff"/>
        <circle cx="34" cy="70" r="6" fill="#f97316"/>
        <circle cx="86" cy="70" r="6" fill="#f97316"/>
        <path d="M51 73 Q60 82 69 73" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
      </svg>
    `,
    3: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M26 78 L4 58 L20 52 L8 34 L36 58 Z" fill="#f97316" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M94 78 L116 58 L100 52 L112 34 L84 58 Z" fill="#f97316" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
        <ellipse cx="42" cy="102" rx="13" ry="8" fill="#f59e0b" stroke="#1e293b" stroke-width="3.5"/>
        <ellipse cx="78" cy="102" rx="13" ry="8" fill="#f59e0b" stroke="#1e293b" stroke-width="3.5"/>
        <ellipse cx="60" cy="72" rx="38" ry="31" fill="#f59e0b" stroke="#1e293b" stroke-width="3.5"/>
        <path d="M38 62 Q60 54 82 62 Q84 92 60 96 Q36 92 38 62 Z" fill="#fef9c3"/>
        <path d="M33 45 L16 8 L48 35 Z" fill="#f59e0b" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M22 19 L16 8 L32 20 Z" fill="#1e293b"/>
        <path d="M87 45 L104 8 L72 35 Z" fill="#f59e0b" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M98 19 L104 8 L88 20 Z" fill="#1e293b"/>
        <polygon points="44,33 49,17 55,27 60,13 65,27 71,17 76,33" fill="#fde047" stroke="#1e293b" stroke-width="2.8" stroke-linejoin="round"/>
        <circle cx="46" cy="61" r="6.5" fill="#1e293b"/>
        <circle cx="44" cy="59" r="2.2" fill="#ffffff"/>
        <circle cx="74" cy="61" r="6.5" fill="#1e293b"/>
        <circle cx="72" cy="59" r="2.2" fill="#ffffff"/>
        <circle cx="34" cy="72" r="6" fill="#ef4444"/>
        <circle cx="86" cy="72" r="6" fill="#ef4444"/>
        <path d="M50 74 Q60 85 70 74 Z" fill="#fb7185" stroke="#1e293b" stroke-width="2.5" stroke-linejoin="round"/>
      </svg>
    `,
  },
  ember: {
    1: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M24 76 Q4 62 14 42 Q26 36 28 50 Q36 42 36 66 Z" fill="#f97316" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M16 62 Q10 52 18 44 Q24 52 22 64 Z" fill="#fde047"/>
        <ellipse cx="43" cy="99" rx="11" ry="8" fill="#fb923c" stroke="#1e293b" stroke-width="3.5"/>
        <ellipse cx="77" cy="99" rx="11" ry="8" fill="#fb923c" stroke="#1e293b" stroke-width="3.5"/>
        <ellipse cx="60" cy="71" rx="34" ry="29" fill="#fb923c" stroke="#1e293b" stroke-width="3.5"/>
        <ellipse cx="60" cy="77" rx="20" ry="17" fill="#ffedd5"/>
        <path d="M34 48 L22 18 L50 38 Z" fill="#fb923c" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M35 43 L27 25 L44 37 Z" fill="#fef08a"/>
        <path d="M86 48 L98 18 L70 38 Z" fill="#fb923c" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M85 43 L93 25 L76 37 Z" fill="#fef08a"/>
        <path d="M54 36 Q60 22 66 36 Z" fill="#fde047" stroke="#1e293b" stroke-width="2.5" stroke-linejoin="round"/>
        <circle cx="46" cy="61" r="6.5" fill="#1e293b"/>
        <circle cx="44" cy="59" r="2.2" fill="#ffffff"/>
        <circle cx="74" cy="61" r="6.5" fill="#1e293b"/>
        <circle cx="72" cy="59" r="2.2" fill="#ffffff"/>
        <circle cx="35" cy="72" r="5.5" fill="#ef4444" opacity="0.75"/>
        <circle cx="85" cy="72" r="5.5" fill="#ef4444" opacity="0.75"/>
        <ellipse cx="60" cy="68" rx="3.5" ry="2.5" fill="#1e293b"/>
        <path d="M52 75 Q60 82 68 75" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
      </svg>
    `,
    2: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M24 78 Q2 58 14 34 Q26 30 28 46 Q38 34 38 66 Z" fill="#ea580c" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M16 64 Q8 50 18 38 Q26 48 24 64 Z" fill="#fde047"/>
        <ellipse cx="42" cy="100" rx="12" ry="8" fill="#f97316" stroke="#1e293b" stroke-width="3.5"/>
        <ellipse cx="78" cy="100" rx="12" ry="8" fill="#f97316" stroke="#1e293b" stroke-width="3.5"/>
        <ellipse cx="60" cy="70" rx="36" ry="30" fill="#f97316" stroke="#1e293b" stroke-width="3.5"/>
        <path d="M36 66 Q60 58 84 66 Q82 92 60 94 Q38 92 36 66 Z" fill="#fff7ed"/>
        <path d="M33 46 L18 12 L49 36 Z" fill="#f97316" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M34 41 L24 20 L43 35 Z" fill="#fde047"/>
        <path d="M87 46 L102 12 L71 36 Z" fill="#f97316" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M86 41 L96 20 L77 35 Z" fill="#fde047"/>
        <path d="M48 36 L55 18 L60 28 L65 18 L72 36 Z" fill="#fde047" stroke="#1e293b" stroke-width="2.5" stroke-linejoin="round"/>
        <circle cx="46" cy="60" r="6.5" fill="#1e293b"/>
        <circle cx="44" cy="58" r="2.2" fill="#ffffff"/>
        <circle cx="74" cy="60" r="6.5" fill="#1e293b"/>
        <circle cx="72" cy="58" r="2.2" fill="#ffffff"/>
        <circle cx="34" cy="71" r="6" fill="#dc2626" opacity="0.8"/>
        <circle cx="86" cy="71" r="6" fill="#dc2626" opacity="0.8"/>
        <path d="M51 74 Q60 83 69 74" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
      </svg>
    `,
    3: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M26 78 Q2 56 14 30 Q26 26 28 44 Q38 32 38 66 Z" fill="#dc2626" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M94 78 Q118 56 106 30 Q94 26 92 44 Q82 32 82 66 Z" fill="#dc2626" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
        <ellipse cx="42" cy="102" rx="13" ry="8" fill="#ea580c" stroke="#1e293b" stroke-width="3.5"/>
        <ellipse cx="78" cy="102" rx="13" ry="8" fill="#ea580c" stroke="#1e293b" stroke-width="3.5"/>
        <ellipse cx="60" cy="72" rx="38" ry="31" fill="#ea580c" stroke="#1e293b" stroke-width="3.5"/>
        <path d="M36 64 Q60 54 84 64 Q84 94 60 96 Q36 94 36 64 Z" fill="#fef3c7"/>
        <path d="M33 46 L16 10 L49 36 Z" fill="#ea580c" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M87 46 L104 10 L71 36 Z" fill="#ea580c" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M44 35 L50 14 L56 26 L60 10 L64 26 L70 14 L76 35 Z" fill="#fde047" stroke="#1e293b" stroke-width="2.8" stroke-linejoin="round"/>
        <circle cx="46" cy="61" r="6.5" fill="#1e293b"/>
        <circle cx="44" cy="59" r="2.2" fill="#ffffff"/>
        <circle cx="74" cy="61" r="6.5" fill="#1e293b"/>
        <circle cx="72" cy="59" r="2.2" fill="#ffffff"/>
        <circle cx="34" cy="72" r="6" fill="#fde047"/>
        <circle cx="86" cy="72" r="6" fill="#fde047"/>
        <path d="M50 74 Q60 85 70 74 Z" fill="#fb7185" stroke="#1e293b" stroke-width="2.5" stroke-linejoin="round"/>
      </svg>
    `,
  },
  volt: {
    1: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <polygon points="26,74 8,62 20,54 10,40 34,58" fill="#facc15" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
        <ellipse cx="43" cy="99" rx="11" ry="8" fill="#818cf8" stroke="#1e293b" stroke-width="3.5"/>
        <ellipse cx="77" cy="99" rx="11" ry="8" fill="#818cf8" stroke="#1e293b" stroke-width="3.5"/>
        <ellipse cx="60" cy="71" rx="34" ry="29" fill="#818cf8" stroke="#1e293b" stroke-width="3.5"/>
        <ellipse cx="60" cy="77" rx="20" ry="17" fill="#e0e7ff"/>
        <path d="M35 46 L24 16 L49 37 Z" fill="#818cf8" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M35 41 L28 24 L43 36 Z" fill="#fde047"/>
        <path d="M85 46 L96 16 L71 37 Z" fill="#818cf8" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M85 41 L92 24 L77 36 Z" fill="#fde047"/>
        <polygon points="60,30 55,40 61,40 58,48 67,38 61,38" fill="#fde047" stroke="#1e293b" stroke-width="1.5"/>
        <circle cx="46" cy="61" r="6.5" fill="#1e293b"/>
        <circle cx="44" cy="59" r="2.2" fill="#ffffff"/>
        <circle cx="74" cy="61" r="6.5" fill="#1e293b"/>
        <circle cx="72" cy="59" r="2.2" fill="#ffffff"/>
        <circle cx="35" cy="72" r="5.5" fill="#facc15"/>
        <circle cx="85" cy="72" r="5.5" fill="#facc15"/>
        <ellipse cx="60" cy="68" rx="3.5" ry="2.5" fill="#1e293b"/>
        <path d="M52 75 Q60 82 68 75" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
      </svg>
    `,
    2: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <polygon points="24,76 4,60 18,52 6,36 34,58" fill="#fde047" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
        <ellipse cx="42" cy="100" rx="12" ry="8" fill="#6366f1" stroke="#1e293b" stroke-width="3.5"/>
        <ellipse cx="78" cy="100" rx="12" ry="8" fill="#6366f1" stroke="#1e293b" stroke-width="3.5"/>
        <ellipse cx="60" cy="70" rx="36" ry="30" fill="#6366f1" stroke="#1e293b" stroke-width="3.5"/>
        <path d="M36 66 Q60 58 84 66 Q82 92 60 94 Q38 92 36 66 Z" fill="#eef2ff"/>
        <path d="M33 45 L18 10 L48 35 Z" fill="#6366f1" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M34 40 L24 18 L43 34 Z" fill="#fde047"/>
        <path d="M87 45 L102 10 L72 35 Z" fill="#6366f1" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M86 40 L96 18 L77 34 Z" fill="#fde047"/>
        <polygon points="50,35 55,18 60,28 65,18 70,35" fill="#fde047" stroke="#1e293b" stroke-width="2.5" stroke-linejoin="round"/>
        <circle cx="46" cy="60" r="6.5" fill="#1e293b"/>
        <circle cx="44" cy="58" r="2.2" fill="#ffffff"/>
        <circle cx="74" cy="60" r="6.5" fill="#1e293b"/>
        <circle cx="72" cy="58" r="2.2" fill="#ffffff"/>
        <circle cx="34" cy="71" r="6" fill="#fde047"/>
        <circle cx="86" cy="71" r="6" fill="#fde047"/>
        <path d="M51 74 Q60 83 69 74" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
      </svg>
    `,
    3: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <polygon points="24,76 4,58 18,50 6,32 36,56" fill="#fde047" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
        <polygon points="96,76 116,58 102,50 114,32 84,56" fill="#fde047" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
        <ellipse cx="42" cy="102" rx="13" ry="8" fill="#4f46e5" stroke="#1e293b" stroke-width="3.5"/>
        <ellipse cx="78" cy="102" rx="13" ry="8" fill="#4f46e5" stroke="#1e293b" stroke-width="3.5"/>
        <ellipse cx="60" cy="72" rx="38" ry="31" fill="#4f46e5" stroke="#1e293b" stroke-width="3.5"/>
        <path d="M36 64 Q60 54 84 64 Q84 94 60 96 Q36 94 36 64 Z" fill="#e0e7ff"/>
        <path d="M33 45 L16 8 L48 35 Z" fill="#4f46e5" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M87 45 L104 8 L72 35 Z" fill="#4f46e5" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
        <polygon points="44,34 49,14 55,26 60,10 65,26 71,14 76,34" fill="#fde047" stroke="#1e293b" stroke-width="2.8" stroke-linejoin="round"/>
        <circle cx="46" cy="61" r="6.5" fill="#1e293b"/>
        <circle cx="44" cy="59" r="2.2" fill="#ffffff"/>
        <circle cx="74" cy="61" r="6.5" fill="#1e293b"/>
        <circle cx="72" cy="59" r="2.2" fill="#ffffff"/>
        <circle cx="34" cy="72" r="6" fill="#38bdf8"/>
        <circle cx="86" cy="72" r="6" fill="#38bdf8"/>
        <path d="M50 74 Q60 85 70 74 Z" fill="#fb7185" stroke="#1e293b" stroke-width="2.5" stroke-linejoin="round"/>
      </svg>
    `,
  },
};

/* 50-Item Question Bank */
const QUIZ_BANK = [
  // MATH (17 items)
  {
    subject: "Math",
    question: "Solve for x: 2x + 6 = 14",
    choices: ["3", "4", "5", "7"],
    correctIndex: 1,
    explanation:
      "Subtract 6 from both sides (2x = 8), then divide by 2 to get x = 4.",
  },
  {
    subject: "Math",
    question: "What is 15% of 200?",
    choices: ["15", "20", "30", "45"],
    correctIndex: 2,
    explanation: "10% of 200 is 20 and 5% is 10, so 20 + 10 = 30.",
  },
  {
    subject: "Math",
    question:
      "What is the area of a rectangle with length 8 cm and width 5 cm?",
    choices: ["13 sq cm", "26 sq cm", "40 sq cm", "80 sq cm"],
    correctIndex: 2,
    explanation: "Area = length × width = 8 × 5 = 40 square centimeters.",
  },
  {
    subject: "Math",
    question: "Simplify the fraction 18/24 to its lowest terms.",
    choices: ["2/3", "3/4", "6/8", "9/12"],
    correctIndex: 1,
    explanation:
      "Divide both numerator and denominator by their greatest common factor, 6.",
  },
  {
    subject: "Math",
    question: "What is the value of 3² + 4²?",
    choices: ["12", "14", "25", "49"],
    correctIndex: 2,
    explanation: "3² = 9 and 4² = 16; 9 + 16 = 25.",
  },
  {
    subject: "Math",
    question: "If a triangle has angles 50° and 60°, what is the third angle?",
    choices: ["60°", "70°", "80°", "90°"],
    correctIndex: 1,
    explanation:
      "Angles in a triangle always add up to 180°. 180 − (50 + 60) = 70°.",
  },
  {
    subject: "Math",
    question: "What is the mean (average) of 4, 8, 10, and 18?",
    choices: ["8", "9", "10", "12"],
    correctIndex: 2,
    explanation: "Sum = 4 + 8 + 10 + 18 = 40; divide by 4 numbers = 10.",
  },
  {
    subject: "Math",
    question: "Evaluate: −7 + 12",
    choices: ["−19", "−5", "5", "19"],
    correctIndex: 2,
    explanation: "Starting at −7 and adding 12 moves 12 units right to +5.",
  },
  {
    subject: "Math",
    question: "What is the perimeter of a square whose side length is 9 m?",
    choices: ["18 m", "27 m", "36 m", "81 m"],
    correctIndex: 2,
    explanation: "A square has 4 equal sides: 4 × 9 m = 36 m.",
  },
  {
    subject: "Math",
    question: "Convert 0.75 into a percentage.",
    choices: ["0.75%", "7.5%", "75%", "750%"],
    correctIndex: 2,
    explanation:
      "Multiply a decimal by 100 to convert to a percent: 0.75 × 100 = 75%.",
  },
  {
    subject: "Math",
    question: "Solve for y: 3y − 4 = 11",
    choices: ["3", "5", "7", "15"],
    correctIndex: 1,
    explanation:
      "Add 4 to both sides (3y = 15), then divide by 3 to get y = 5.",
  },
  {
    subject: "Math",
    question: "What is the square root of 144?",
    choices: ["11", "12", "14", "16"],
    correctIndex: 1,
    explanation: "12 × 12 = 144, so √144 = 12.",
  },
  {
    subject: "Math",
    question: "What is the median of the set {3, 7, 9, 14, 20}?",
    choices: ["7", "9", "10.6", "14"],
    correctIndex: 1,
    explanation:
      "The median is the middle value in an ordered list, which is 9.",
  },
  {
    subject: "Math",
    question: "If 5 notebooks cost ₱125, how much does 1 notebook cost?",
    choices: ["₱15", "₱20", "₱25", "₱30"],
    correctIndex: 2,
    explanation: "Divide total cost by quantity: 125 ÷ 5 = ₱25.",
  },
  {
    subject: "Math",
    question: "What is 2/5 + 1/5?",
    choices: ["3/10", "2/25", "3/5", "1/5"],
    correctIndex: 2,
    explanation: "With like denominators, add the numerators: (2 + 1)/5 = 3/5.",
  },
  {
    subject: "Math",
    question: "What is the slope of the line y = 4x − 3?",
    choices: ["−3", "3", "4", "4x"],
    correctIndex: 2,
    explanation:
      "In slope-intercept form y = mx + b, m is the slope, so m = 4.",
  },
  {
    subject: "Math",
    question: "How many centimeters are in 2.5 meters?",
    choices: ["25 cm", "250 cm", "2,500 cm", "0.25 cm"],
    correctIndex: 1,
    explanation: "1 meter = 100 centimeters, so 2.5 × 100 = 250 cm.",
  },

  // ENGLISH (17 items)
  {
    subject: "English",
    question: "Which word is a synonym for 'abundant'?",
    choices: ["Scarce", "Plentiful", "Fragile", "Hidden"],
    correctIndex: 1,
    explanation:
      "'Abundant' and 'plentiful' both mean existing in large quantities.",
  },
  {
    subject: "English",
    question:
      "Choose the correct verb form: 'Neither the teacher nor the students ___ ready.'",
    choices: ["is", "was", "were", "has been"],
    correctIndex: 2,
    explanation:
      "With 'neither/nor', the verb agrees with the closer subject ('students', plural).",
  },
  {
    subject: "English",
    question:
      "Identify the figure of speech: 'The wind whispered through the trees.'",
    choices: ["Simile", "Hyperbole", "Personification", "Alliteration"],
    correctIndex: 2,
    explanation:
      "Personification gives human traits ('whispered') to non-human things ('wind').",
  },
  {
    subject: "English",
    question: "Which sentence uses 'their' correctly?",
    choices: [
      "Put the books over their.",
      "Their going to the library.",
      "The students forgot their notes.",
      "Its their's to keep.",
    ],
    correctIndex: 2,
    explanation:
      "'Their' is the possessive pronoun showing ownership by the students.",
  },
  {
    subject: "English",
    question: "What is the antonym of 'transparent'?",
    choices: ["Clear", "Opaque", "Fragile", "Bright"],
    correctIndex: 1,
    explanation:
      "'Opaque' means not able to be seen through, the opposite of 'transparent'.",
  },
  {
    subject: "English",
    question:
      "Which word is an adverb in: 'She quickly finished her homework.'?",
    choices: ["She", "quickly", "finished", "homework"],
    correctIndex: 1,
    explanation: "'Quickly' modifies the verb 'finished', making it an adverb.",
  },
  {
    subject: "English",
    question: "Choose the correctly punctuated sentence.",
    choices: [
      "Lets eat Grandma!",
      "Let's eat, Grandma!",
      "Lets' eat Grandma.",
      "Let's, eat Grandma!",
    ],
    correctIndex: 1,
    explanation:
      "'Let's' is a contraction of 'let us', and the comma separates direct address.",
  },
  {
    subject: "English",
    question:
      "What does the prefix 'bene-' mean in words like 'benefit' and 'benevolent'?",
    choices: ["Bad", "Good or well", "Against", "Before"],
    correctIndex: 1,
    explanation: "The Latin root 'bene-' means good or well.",
  },
  {
    subject: "English",
    question:
      "Identify the main clause: 'Although it rained, the team practiced outside.'",
    choices: [
      "Although it rained",
      "the team practiced outside",
      "Although it",
      "practiced outside",
    ],
    correctIndex: 1,
    explanation:
      "'The team practiced outside' can stand alone as a complete sentence.",
  },
  {
    subject: "English",
    question: "Which word is spelled correctly?",
    choices: ["Accomodate", "Accommodate", "Acommodate", "Accommadate"],
    correctIndex: 1,
    explanation: "'Accommodate' has double 'c' and double 'm'.",
  },
  {
    subject: "English",
    question: "What is a thesis statement in an essay?",
    choices: [
      "The final concluding quote",
      "A list of references",
      "The central claim or main idea",
      "A transition word",
    ],
    correctIndex: 2,
    explanation:
      "A thesis statement expresses the core argument or purpose of an essay.",
  },
  {
    subject: "English",
    question: "Which sentence is written in passive voice?",
    choices: [
      "The chef cooked the meal.",
      "The meal was cooked by the chef.",
      "The chef is cooking dinner.",
      "Guests enjoyed the meal.",
    ],
    correctIndex: 1,
    explanation:
      "In passive voice, the subject ('The meal') receives the action.",
  },
  {
    subject: "English",
    question: "What does 'concise' mean?",
    choices: [
      "Long and repetitive",
      "Brief and clear",
      "Confusing",
      "Emotional",
    ],
    correctIndex: 1,
    explanation:
      "'Concise' means giving a lot of information clearly in a few words.",
  },
  {
    subject: "English",
    question:
      "Choose the correct pronoun: 'Between you and ___, this quiz is fun.'",
    choices: ["I", "me", "myself", "mine"],
    correctIndex: 1,
    explanation:
      "'Between' is a preposition, so it takes the object pronoun 'me'.",
  },
  {
    subject: "English",
    question: "Which of the following is a simile?",
    choices: [
      "Time is a thief.",
      "He is as brave as a lion.",
      "The classroom was a zoo.",
      "Stars danced in the sky.",
    ],
    correctIndex: 1,
    explanation: "A simile compares two things using 'like' or 'as'.",
  },
  {
    subject: "English",
    question: "What is the past participle of the verb 'write'?",
    choices: ["Wrote", "Writing", "Written", "Writes"],
    correctIndex: 2,
    explanation:
      "The principal parts are write (present), wrote (past), and written (past participle).",
  },
  {
    subject: "English",
    question:
      "Which word best completes: 'The evidence had a strong ___ on the jury.'",
    choices: ["affect", "effect", "infect", "defect"],
    correctIndex: 1,
    explanation:
      "'Effect' is usually a noun meaning result or impact; 'affect' is usually a verb.",
  },

  // PROGRAMMING (8 items)
  {
    subject: "Programming",
    question:
      "Which JavaScript keyword declares a variable whose value cannot be reassigned?",
    choices: ["var", "let", "const", "static"],
    correctIndex: 2,
    explanation:
      "'const' creates a block-scoped constant reference that cannot be reassigned.",
  },
  {
    subject: "Programming",
    question: "What does HTML stand for?",
    choices: [
      "HyperText Markup Language",
      "HighTech Machine Learning",
      "Hyperlink Text Management Logic",
      "Home Tool Markup Language",
    ],
    correctIndex: 0,
    explanation:
      "HTML stands for HyperText Markup Language, used to structure web pages.",
  },
  {
    subject: "Programming",
    question:
      "Which CSS property controls the space inside an element's border?",
    choices: ["margin", "padding", "gap", "outline"],
    correctIndex: 1,
    explanation:
      "Padding adds inner space between content and border; margin adds outer space.",
  },
  {
    subject: "Programming",
    question:
      "What is the index of the first element in a standard JavaScript array?",
    choices: ["1", "0", "−1", "null"],
    correctIndex: 1,
    explanation:
      "JavaScript arrays are zero-indexed, so the first element is at index 0.",
  },
  {
    subject: "Programming",
    question:
      "Which operator checks both value and data type equality in JavaScript?",
    choices: ["=", "==", "===", "!="],
    correctIndex: 2,
    explanation:
      "Strict equality (===) checks that both value and type match without coercion.",
  },
  {
    subject: "Programming",
    question:
      "Which browser API stores key-value strings persistently across page reloads?",
    choices: ["console.log", "localStorage", "Math.random", "setTimeout"],
    correctIndex: 1,
    explanation:
      "localStorage saves string data in the browser even after the tab or browser closes.",
  },
  {
    subject: "Programming",
    question: "Which HTML tag is used to link an external JavaScript file?",
    choices: ["<js>", "<link>", "<script>", "<style>"],
    correctIndex: 2,
    explanation:
      'The <script src="file.js"></script> tag loads external JavaScript.',
  },
  {
    subject: "Programming",
    question: "What does a 'for' loop do in programming?",
    choices: [
      "Deletes unused files",
      "Repeats a block of code while a condition is true",
      "Styles HTML headings",
      "Converts strings to images",
    ],
    correctIndex: 1,
    explanation:
      "Loops execute a block of instructions repeatedly until a stopping condition is met.",
  },

  // BUSINESS MANAGEMENT (8 items)
  {
    subject: "Business Management",
    question: "What does SWOT stand for in strategic planning?",
    choices: [
      "Sales, Workforce, Operations, Taxes",
      "Strengths, Weaknesses, Opportunities, Threats",
      "Systems, Workflows, Objectives, Targets",
      "Supply, Warehousing, Output, Trade",
    ],
    correctIndex: 1,
    explanation:
      "SWOT evaluates internal Strengths/Weaknesses and external Opportunities/Threats.",
  },
  {
    subject: "Business Management",
    question: "What is the formula for calculating Net Profit?",
    choices: [
      "Revenue + Expenses",
      "Total Revenue − Total Expenses",
      "Assets × Liabilities",
      "Price ÷ Quantity",
    ],
    correctIndex: 1,
    explanation:
      "Net profit is what remains after subtracting all business expenses from total revenue.",
  },
  {
    subject: "Business Management",
    question: "Which of the following is one of the 4 Ps of the Marketing Mix?",
    choices: ["Profit", "Promotion", "Payroll", "Policy"],
    correctIndex: 1,
    explanation:
      "The 4 Ps of Marketing are Product, Price, Place, and Promotion.",
  },
  {
    subject: "Business Management",
    question: "What is a 'stakeholder' in a business?",
    choices: [
      "Only the company founder",
      "Any person or group affected by the business's actions",
      "Only government tax auditors",
      "Only competitors",
    ],
    correctIndex: 1,
    explanation:
      "Stakeholders include employees, customers, suppliers, investors, and the community.",
  },
  {
    subject: "Business Management",
    question: "What does ROI stand for?",
    choices: [
      "Rate of Inflation",
      "Return on Investment",
      "Record of Inventory",
      "Risk of Insolvency",
    ],
    correctIndex: 1,
    explanation:
      "Return on Investment (ROI) measures the profitability of an investment relative to its cost.",
  },
  {
    subject: "Business Management",
    question:
      "Which management function involves setting goals and deciding how to achieve them?",
    choices: ["Controlling", "Planning", "Staffing", "Auditing"],
    correctIndex: 1,
    explanation:
      "Planning establishes organizational objectives and maps out action steps.",
  },
  {
    subject: "Business Management",
    question: "What is 'break-even point' in business?",
    choices: [
      "When losses double",
      "When total revenue equals total costs",
      "When a company closes",
      "When inventory runs out",
    ],
    correctIndex: 1,
    explanation:
      "At the break-even point, total revenue covers total costs (zero profit, zero loss).",
  },
  {
    subject: "Business Management",
    question: "Why is delegation important for a manager?",
    choices: [
      "It avoids all accountability",
      "It empowers team members and frees time for strategic tasks",
      "It eliminates the need for communication",
      "It reduces employee skills",
    ],
    correctIndex: 1,
    explanation:
      "Effective delegation builds team capability while allowing managers to focus on high-priority work.",
  },
  // LOGIC (20 items)
  {
    subject: "Logic",
    question: "If you overtake the person in 2nd place during a race, what place are you in now?",
    choices: ["1st place", "2nd place", "3rd place", "Last place"],
    correctIndex: 1,
    explanation: "You took the spot of the person who was in 2nd place, so you are now in 2nd place.",
  },
  {
    subject: "Logic",
    question: "A farmer has 17 sheep. All but 9 run away. How many sheep are left?",
    choices: ["8", "9", "17", "26"],
    correctIndex: 1,
    explanation: "'All but 9' means 9 sheep stayed behind and did not run away.",
  },
  {
    subject: "Logic",
    question: "Which weighs more: a kilogram of steel or a kilogram of feathers?",
    choices: ["A kilogram of steel", "A kilogram of feathers", "They weigh the exact same", "It depends on the weather"],
    correctIndex: 2,
    explanation: "Both weigh 1 kilogram, so their weight is equal.",
  },
  {
    subject: "Logic",
    question: "Some months have 30 days and some have 31 days. How many months have 28 days?",
    choices: ["1 month", "2 months", "6 months", "All 12 months"],
    correctIndex: 3,
    explanation: "Every single month has at least 28 days!",
  },
  {
    subject: "Logic",
    question: "Mary's father has 5 daughters: Nana, Nene, Nini, Nono, and ___?",
    choices: ["Nunu", "Mary", "Nina", "Nana Jr."],
    correctIndex: 1,
    explanation: "The question starts with 'Mary's father', so the 5th daughter is Mary.",
  },
  {
    subject: "Logic",
    question: "What gets wetter the more it dries?",
    choices: ["A sponge", "A towel", "An umbrella", "A raincoat"],
    correctIndex: 1,
    explanation: "A towel absorbs water as it dries you off.",
  },
  {
    subject: "Logic",
    question: "If all dogs are animals, and Bruno is a dog, what must be true?",
    choices: ["All animals are dogs", "Bruno is an animal", "Bruno is a cat", "No animals are dogs"],
    correctIndex: 1,
    explanation: "Since Bruno belongs to the group 'dogs' and all dogs are animals, Bruno is an animal.",
  },
  {
    subject: "Logic",
    question: "You walk into a dark room with one match. Inside are a candle, an oil lamp, and a fireplace. What do you light first?",
    choices: ["The candle", "The oil lamp", "The match", "The fireplace"],
    correctIndex: 2,
    explanation: "You have to strike and light the match before you can light anything else.",
  },
  {
    subject: "Logic",
    question: "If it takes 5 minutes to boil 1 egg, how long does it take to boil 4 eggs together in the same pot?",
    choices: ["5 minutes", "10 minutes", "15 minutes", "20 minutes"],
    correctIndex: 0,
    explanation: "All 4 eggs boil at the same time in the same pot, so it still takes 5 minutes.",
  },
  {
    subject: "Logic",
    question: "What has hands and a face, but cannot clap or smile?",
    choices: ["A statue", "A clock", "A mirror", "A painting"],
    correctIndex: 1,
    explanation: "A clock has a clock face and hour/minute hands.",
  },
  {
    subject: "Logic",
    question: "Anna is taller than Ben, and Ben is taller than Cara. Who is the shortest?",
    choices: ["Anna", "Ben", "Cara", "They are the same height"],
    correctIndex: 2,
    explanation: "Order from tallest to shortest is Anna → Ben → Cara, so Cara is shortest.",
  },
  {
    subject: "Logic",
    question: "What belongs to you, but other people use it much more than you do?",
    choices: ["Your phone", "Your name", "Your shoes", "Your wallet"],
    correctIndex: 1,
    explanation: "Other people call you by your name far more often than you say it yourself.",
  },
  {
    subject: "Logic",
    question: "If yesterday was Tuesday, what day will tomorrow be?",
    choices: ["Wednesday", "Thursday", "Friday", "Saturday"],
    correctIndex: 1,
    explanation: "If yesterday was Tuesday, today is Wednesday, so tomorrow is Thursday.",
  },
  {
    subject: "Logic",
    question: "How many times can you subtract 5 from 25?",
    choices: ["5 times", "Once", "25 times", "0 times"],
    correctIndex: 1,
    explanation: "Once you subtract 5 from 25, it becomes 20—so the next time you are subtracting from 20, not 25.",
  },
  {
    subject: "Logic",
    question: "What has to be broken before you can use it?",
    choices: ["A glass", "An egg", "A lock", "A pencil"],
    correctIndex: 1,
    explanation: "You have to crack open an egg before cooking or using it.",
  },
  {
    subject: "Logic",
    question: "Which word is spelled incorrectly in every single dictionary?",
    choices: ["Accommodate", "Incorrectly", "Definitely", "Separate"],
    correctIndex: 1,
    explanation: "The word 'incorrectly' is always spelled I-N-C-O-R-R-E-C-T-L-Y!",
  },
  {
    subject: "Logic",
    question: "If a rooster lays an egg on top of a slanted roof, which way does it roll?",
    choices: ["Left", "Right", "It doesn't roll—roosters don't lay eggs", "Straight down"],
    correctIndex: 2,
    explanation: "Roosters are male chickens, so they do not lay eggs.",
  },
  {
    subject: "Logic",
    question: "What goes up, but never comes back down?",
    choices: ["A balloon", "Your age", "Rain", "An airplane"],
    correctIndex: 1,
    explanation: "Your age only increases every year and never goes down.",
  },
  {
    subject: "Logic",
    question: "A doctor gives you 3 pills and tells you to take one every 30 minutes. How long until all 3 pills are gone?",
    choices: ["30 minutes", "60 minutes", "90 minutes", "120 minutes"],
    correctIndex: 1,
    explanation: "Take Pill 1 at 0 min, Pill 2 at 30 min, and Pill 3 at 60 min—total 60 minutes.",
  },
  {
    subject: "Logic",
    question: "What has keys that open no locks, space, and you can enter, but you can't go outside?",
    choices: ["A piano", "A computer keyboard", "A house", "A car"],
    correctIndex: 1,
    explanation: "A keyboard has letter keys, a Space bar, and an Enter key.",
  },
  // MATH (+8 simple items = 25 total)
  {
    subject: "Math",
    question: "If a bus leaves at 2:15 PM and arrives at 3:00 PM, how many minutes was the trip?",
    choices: ["30 minutes", "45 minutes", "55 minutes", "60 minutes"],
    correctIndex: 1,
    explanation: "From 2:15 PM to 3:00 PM is 60 − 15 = 45 minutes.",
  },
  {
    subject: "Math",
    question: "What comes next in the pattern: 5, 10, 15, 20, ___?",
    choices: ["22", "24", "25", "30"],
    correctIndex: 2,
    explanation: "The numbers go up by 5 each time: 20 + 5 = 25.",
  },
  {
    subject: "Math",
    question: "A shirt costs ₱400 and is 50% off. How much do you pay?",
    choices: ["₱100", "₱200", "₱250", "₱350"],
    correctIndex: 1,
    explanation: "50% off means half price: ₱400 ÷ 2 = ₱200.",
  },
  {
    subject: "Math",
    question: "If 1 apple costs ₱15, how much do 4 apples cost?",
    choices: ["₱45", "₱50", "₱60", "₱75"],
    correctIndex: 2,
    explanation: "Multiply 4 apples × ₱15 = ₱60.",
  },
  {
    subject: "Math",
    question: "How many minutes are in 2 hours?",
    choices: ["60 minutes", "100 minutes", "120 minutes", "180 minutes"],
    correctIndex: 2,
    explanation: "1 hour has 60 minutes, so 2 × 60 = 120 minutes.",
  },
  {
    subject: "Math",
    question: "You pay ₱100 for a snack that costs ₱65. How much change should you get?",
    choices: ["₱25", "₱35", "₱45", "₱55"],
    correctIndex: 1,
    explanation: "Subtract the cost from your payment: ₱100 − ₱65 = ₱35.",
  },
  {
    subject: "Math",
    question: "Which decimal number is the largest?",
    choices: ["0.5", "0.25", "0.8", "0.19"],
    correctIndex: 2,
    explanation: "0.8 (eight-tenths) is larger than 0.5, 0.25, and 0.19.",
  },
  {
    subject: "Math",
    question: "What is 10 × 12?",
    choices: ["102", "112", "120", "122"],
    correctIndex: 2,
    explanation: "Multiplying a whole number by 10 adds a zero at the end: 120.",
  },

  // ENGLISH (+8 simple items = 25 total)
  {
    subject: "English",
    question: "Which word is the opposite (antonym) of 'generous'?",
    choices: ["Kind", "Selfish", "Wealthy", "Polite"],
    correctIndex: 1,
    explanation: "'Generous' means willing to share, while 'selfish' means keeping everything for yourself.",
  },
  {
    subject: "English",
    question: "Choose the correct word: 'Please put ___ bag on the chair.'",
    choices: ["you're", "your", "yours", "you"],
    correctIndex: 1,
    explanation: "'Your' shows ownership (the bag belonging to you).",
  },
  {
    subject: "English",
    question: "What is the plural form of the word 'child'?",
    choices: ["Childs", "Childrens", "Children", "Childes"],
    correctIndex: 2,
    explanation: "'Children' is the correct plural form of 'child'.",
  },
  {
    subject: "English",
    question: "Which word is a synonym (same meaning) for 'assist'?",
    choices: ["Block", "Help", "Ignore", "Delay"],
    correctIndex: 1,
    explanation: "'Assist' and 'help' both mean supporting someone.",
  },
  {
    subject: "English",
    question: "What does the prefix 'un-' mean in words like 'unhappy' and 'unfair'?",
    choices: ["Very", "Not", "Again", "Before"],
    correctIndex: 1,
    explanation: "Adding 'un-' means 'not' (not happy, not fair).",
  },
  {
    subject: "English",
    question: "Which word is a noun (person, place, or thing) in: 'The dog barked loudly.'?",
    choices: ["The", "dog", "barked", "loudly"],
    correctIndex: 1,
    explanation: "'Dog' is an animal/thing, which makes it a noun.",
  },
  {
    subject: "English",
    question: "What is the past tense of the verb 'go'?",
    choices: ["Goed", "Gone", "Went", "Going"],
    correctIndex: 2,
    explanation: "'Went' is the simple past tense of 'go' (e.g., 'Yesterday, I went home').",
  },
  {
    subject: "English",
    question: "What does 'annually' mean?",
    choices: ["Every week", "Every month", "Once a year", "Every day"],
    correctIndex: 2,
    explanation: "'Annually' means happening once every year.",
  },

  // PROGRAMMING (+7 simple items = 15 total)
  {
    subject: "Programming",
    question: "What does CSS stand for?",
    choices: [
      "Computer Style System",
      "Cascading Style Sheets",
      "Creative Screen Syntax",
      "Code Styling Software",
    ],
    correctIndex: 1,
    explanation: "CSS stands for Cascading Style Sheets, which controls colors, fonts, and layout on websites.",
  },
  {
    subject: "Programming",
    question: "What is a 'bug' in computer programming?",
    choices: [
      "A real insect inside the keyboard",
      "A mistake or error in code that makes a program act wrong",
      "A button that turns off the monitor",
      "A fast internet connection",
    ],
    correctIndex: 1,
    explanation: "A bug is an error in code that causes unexpected behavior.",
  },
  {
    subject: "Programming",
    question: "Which HTML tag creates the biggest main heading on a webpage?",
    choices: ["<h6>", "<p>", "<h1>", "<title>"],
    correctIndex: 2,
    explanation: "<h1> creates the largest top-level heading on a webpage.",
  },
  {
    subject: "Programming",
    question: "Which data type only has two possible values: true or false?",
    choices: ["Number", "String", "Boolean", "List"],
    correctIndex: 2,
    explanation: "A Boolean represents simple yes/no logic using true or false.",
  },
  {
    subject: "Programming",
    question: "Which CSS property changes the color of text?",
    choices: ["font-size", "color", "margin", "border"],
    correctIndex: 1,
    explanation: "The 'color' property sets the text color in CSS.",
  },
  {
    subject: "Programming",
    question: "What does URL stand for?",
    choices: [
      "Universal Radio Link",
      "Uniform Resource Locator",
      "User Reading List",
      "United Routing Line",
    ],
    correctIndex: 1,
    explanation: "A URL is the web address (like https://example.com) used to visit a webpage.",
  },
  {
    subject: "Programming",
    question: "What is 'debugging'?",
    choices: [
      "Deleting your whole website",
      "Finding and fixing errors in your code",
      "Buying a faster computer",
      "Changing your wallpaper",
    ],
    correctIndex: 1,
    explanation: "Debugging means finding what went wrong in your code and fixing it.",
  },

  // BUSINESS MANAGEMENT (+7 simple items = 15 total)
  {
    subject: "Business Management",
    question: "What is 'inventory' in a store?",
    choices: [
      "The store's electricity bill",
      "The products a store keeps in stock to sell to customers",
      "The employee lunch break",
      "The store's front door",
    ],
    correctIndex: 1,
    explanation: "Inventory is the supply of goods a business has ready to sell.",
  },
  {
    subject: "Business Management",
    question: "If many people want to buy a rare item and there are only a few left, what usually happens to its price?",
    choices: [
      "The price goes down",
      "The price goes up",
      "The item becomes free",
      "Nobody wants it anymore",
    ],
    correctIndex: 1,
    explanation: "High demand with low supply usually causes prices to rise.",
  },
  {
    subject: "Business Management",
    question: "What is a 'budget'?",
    choices: [
      "A plan for how much money you expect to earn and spend",
      "A receipt from a grocery store",
      "A list of employee birthdays",
      "A company name tag",
    ],
    correctIndex: 0,
    explanation: "A budget helps a person or business track income and control spending.",
  },
  {
    subject: "Business Management",
    question: "What does HR stand for in a company?",
    choices: [
      "High Revenue",
      "Human Resources",
      "Hourly Rent",
      "Home Repair",
    ],
    correctIndex: 1,
    explanation: "Human Resources (HR) is the team that handles hiring, training, and supporting employees.",
  },
  {
    subject: "Business Management",
    question: "What is an 'invoice'?",
    choices: [
      "A bill sent to a buyer showing what they bought and how much to pay",
      "A job interview question",
      "A store advertisement on TV",
      "A company holiday",
    ],
    correctIndex: 0,
    explanation: "An invoice is an itemized bill requesting payment from a customer.",
  },
  {
    subject: "Business Management",
    question: "What is 'brand loyalty'?",
    choices: [
      "When customers keep choosing the same brand over competitors",
      "When a store closes early",
      "When a company changes its logo every week",
      "When products are never on sale",
    ],
    correctIndex: 0,
    explanation: "Brand loyalty means customers trust a brand enough to buy from it repeatedly.",
  },
  {
    subject: "Business Management",
    question: "What is a 'target market'?",
    choices: [
      "Every single person in the world",
      "The specific group of customers most likely to buy your product",
      "A rival store across the street",
      "The delivery truck driver",
    ],
    correctIndex: 1,
    explanation: "A target market is the main group of customers a business aims to reach.",
  },
];

/* Load & Save Pet Progress */
function loadPet() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) {
    savePet(DEFAULT_PET);
    return { ...DEFAULT_PET };
  }
  const parsed = JSON.parse(saved);
  if (!parsed.species || !PET_CATALOG[parsed.species]) {
    parsed.species = "pup";
  }
  return parsed;
}

function savePet(pet) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(pet));
}

function getStageNumber(level) {
  if (level >= 5) return 3;
  if (level >= 3) return 2;
  return 1;
}

function getPetStageInfo(pet) {
  const speciesKey = PET_CATALOG[pet.species] ? pet.species : "pup";
  const stageNum = getStageNumber(pet.level);
  const speciesData = PET_CATALOG[speciesKey];
  return {
    speciesKey,
    stageNum,
    habitatClass: speciesData.habitatClass,
    name: speciesData.stages[stageNum].name,
    label: speciesData.stages[stageNum].label,
    svg: PET_SPRITES[speciesKey][stageNum],
    stages: speciesData.stages,
  };
}

function renderBrandLogo() {
  const brandLogoEl = document.getElementById("brand-logo");
  if (!brandLogoEl) return;
  const pet = loadPet();
  const stageInfo = getPetStageInfo(pet);
  brandLogoEl.innerHTML = stageInfo.svg;
}

function shuffleArray(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/* Dashboard, Streak & Progress Rendering */
function renderDashboard() {
  const pet = loadPet();
  const stageInfo = getPetStageInfo(pet);
  renderBrandLogo();

  document.querySelectorAll(".pet-select-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.pet === stageInfo.speciesKey);
  });

  const dashboardView = document.getElementById("dashboard-view");
  const streakView = document.getElementById("streak-view");
  [dashboardView, streakView].forEach((viewEl) => {
    if (!viewEl) return;
    viewEl.classList.remove(
      "habitat-meadow",
      "habitat-volcano",
      "habitat-storm",
    );
    viewEl.classList.add(stageInfo.habitatClass);
  });

  const dashboardPetEl = document.getElementById("dashboard-pet");
  const streakPetEl = document.getElementById("streak-pet");
  const progressPetEl = document.getElementById("progress-pet");
  const stageLabelEl = document.getElementById("pet-stage-label");
  const progressStageTextEl = document.getElementById("progress-stage-text");
  const petNameEl = document.getElementById("pet-name");
  const petLevelEl = document.getElementById("pet-level");
  const streakPetLevelEl = document.getElementById("streak-pet-level");
  const petExpEl = document.getElementById("pet-exp");
  const expBarFillEl = document.getElementById("exp-bar-fill");
  const totalScoreEl = document.getElementById("total-score");
  const streakCountEl = document.getElementById("streak-count");

  const descriptiveAlt = `${stageInfo.label} (Level ${pet.level})`;

  if (dashboardPetEl) {
    dashboardPetEl.innerHTML = stageInfo.svg;
    dashboardPetEl.setAttribute("aria-label", descriptiveAlt);
  }
  if (streakPetEl) {
    streakPetEl.innerHTML = stageInfo.svg;
    streakPetEl.setAttribute("aria-label", descriptiveAlt);
  }
  if (progressPetEl) {
    progressPetEl.innerHTML = stageInfo.svg;
    progressPetEl.setAttribute("aria-label", descriptiveAlt);
  }
  if (stageLabelEl) stageLabelEl.textContent = stageInfo.label;
  if (progressStageTextEl) progressStageTextEl.textContent = stageInfo.label;
  if (petNameEl) petNameEl.textContent = stageInfo.name;
  if (petLevelEl) petLevelEl.textContent = pet.level;
  if (streakPetLevelEl) streakPetLevelEl.textContent = pet.level;
  if (petExpEl) petExpEl.textContent = pet.exp;
  if (expBarFillEl) expBarFillEl.style.width = `${Math.min(pet.exp, 100)}%`;
  if (totalScoreEl) totalScoreEl.textContent = pet.totalScore;
  if (streakCountEl) streakCountEl.textContent = pet.streak;

  [1, 2, 3].forEach((stageIdx) => {
    const cardEl = document.getElementById(`evo-stage-${stageIdx}`);
    const iconEl = document.getElementById(`evo-icon-${stageIdx}`);
    const nameEl = document.getElementById(`evo-name-${stageIdx}`);

    if (iconEl) iconEl.innerHTML = PET_SPRITES[stageInfo.speciesKey][stageIdx];
    if (nameEl) nameEl.textContent = stageInfo.stages[stageIdx].name;
    if (cardEl) {
      cardEl.classList.toggle("unlocked", stageInfo.stageNum >= stageIdx);
    }
  });
}

function setupPetSelector() {
  const iconPup = document.getElementById("select-icon-pup");
  const iconEmber = document.getElementById("select-icon-ember");
  const iconVolt = document.getElementById("select-icon-volt");

  if (iconPup) iconPup.innerHTML = PET_SPRITES.pup[1];
  if (iconEmber) iconEmber.innerHTML = PET_SPRITES.ember[1];
  if (iconVolt) iconVolt.innerHTML = PET_SPRITES.volt[1];

  const selectButtons = document.querySelectorAll(".pet-select-btn");
  if (!selectButtons.length) return;

  selectButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const chosenSpecies = btn.dataset.pet;
      if (!PET_CATALOG[chosenSpecies]) return;

      const pet = loadPet();
      pet.species = chosenSpecies;
      savePet(pet);
      renderDashboard();
    });
  });
}

function setupNavigation() {
  const navButtons = document.querySelectorAll(".nav-btn[data-view]");
  const views = document.querySelectorAll(".view");

  if (!navButtons.length) return;

  navButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const targetId = button.dataset.view;

      navButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      views.forEach((view) => {
        if (view.id === targetId) {
          view.classList.remove("hidden");
        } else {
          view.classList.add("hidden");
        }
      });

      renderDashboard();
    });
  });
}

function setupQuizLauncher() {
  const openBtn = document.getElementById("open-quiz-setup-btn");
  const setupPanel = document.getElementById("quiz-setup-panel");
  const subjectPills = document.querySelectorAll(".subject-pill");
  const limitPills = document.querySelectorAll(".limit-pill");
  const startLink = document.getElementById("start-quiz-link");

  if (!openBtn || !setupPanel || !startLink) return;

  let selectedSubject = "all";
  let selectedLimit = "5";

  function updateQuizLink() {
    const params = new URLSearchParams({
      subject: selectedSubject,
      limit: selectedLimit,
    });
    startLink.href = `app.html?${params.toString()}`;
  }

  openBtn.addEventListener("click", () => {
    const isHidden = setupPanel.classList.toggle("hidden");
    openBtn.setAttribute("aria-expanded", String(!isHidden));
  });

  subjectPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      subjectPills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      selectedSubject = pill.dataset.subject;
      updateQuizLink();
    });
  });

  limitPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      limitPills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      selectedLimit = pill.dataset.limit;
      updateQuizLink();
    });
  });
}

/* Render Saved Quiz History */
function renderHistory() {
  const historyListEl = document.getElementById("history-list");
  if (!historyListEl) return;

  const history = loadHistory();
  const pet = loadPet();
  const stageInfo = getPetStageInfo(pet);
  const historyHeaderEl = document.querySelector("#history-view .history-header");

  if (historyHeaderEl) {
    historyHeaderEl.innerHTML = `
      <div class="history-title-row">
        <div class="history-pet-badge">${stageInfo.svg}</div>
        <div>
          <h2>Quiz History</h2>
          <p class="stage-subtext">${stageInfo.name}'s study logbook (${history.length} ${history.length === 1 ? "session" : "sessions"})</p>
        </div>
      </div>
      ${history.length ? `<button type="button" id="clear-history-btn" class="clear-history-btn">Clear</button>` : ""}
    `;

    const clearBtn = document.getElementById("clear-history-btn");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        localStorage.removeItem(HISTORY_STORAGE_KEY);
        renderHistory();
      });
    }
  }

  if (!history.length) {
    historyListEl.innerHTML = `<p class="empty-history">🎒 No quizzes in ${stageInfo.name}'s logbook yet! Finish a quiz to review your answers here.</p>`;
    return;
  }

  historyListEl.innerHTML = "";
  history.forEach((session, idx) => {
    const card = document.createElement("details");
    card.className = "history-session-card";
    if (idx === 0) card.open = true;

    const answersHtml = session.answers
      .map(
        (ans, qIdx) => `
        <div class="history-qa-item ${ans.isCorrect ? "qa-correct" : "qa-wrong"}">
          <div class="qa-top-row">
            <span class="qa-number">Q${qIdx + 1}</span>
            <span class="qa-status-pill">${ans.isCorrect ? "✅ +10 pts" : "❌ Missed"}</span>
          </div>
          <p class="qa-question">${ans.question}</p>
          <p class="qa-choice">Your Answer: <strong>${ans.chosenAnswer}</strong></p>
          ${!ans.isCorrect ? `<p class="qa-correct-ans">Correct Answer: <strong>${ans.correctAnswer}</strong></p>` : ""}
          <p class="qa-explanation">💡 ${ans.explanation}</p>
        </div>`
      )
      .join("");

    card.innerHTML = `
      <summary class="history-summary">
        <div class="history-meta">
          <span class="history-subject-pill">📚 ${session.subject}</span>
          <span class="history-date">🗓️ ${session.date}</span>
        </div>
        <div class="history-right-group">
          <span class="history-score-pill">⭐ ${session.correctCount}/${session.totalCount} (+${session.score} pts)</span>
          <span class="history-chevron">▼</span>
        </div>
      </summary>
      <div class="history-details-body">${answersHtml}</div>
    `;
    historyListEl.appendChild(card);
  });
}

/* Randomized Quiz Engine */
function initQuizPage() {
  const quizBox = document.getElementById("quiz-box");
  if (!quizBox) return;

  renderBrandLogo();

  const params = new URLSearchParams(window.location.search);
  const chosenSubject = params.get("subject") || "all";
  const chosenLimit = params.get("limit") || "5";

  let pool =
    chosenSubject === "all"
      ? [...QUIZ_BANK]
      : QUIZ_BANK.filter((item) => item.subject === chosenSubject);

  if (!pool.length) {
    pool = [...QUIZ_BANK];
  }

  let sessionQuestions = shuffleArray(pool);
  if (chosenLimit !== "all") {
    const parsedLimit = parseInt(chosenLimit, 10);
    if (!Number.isNaN(parsedLimit) && parsedLimit > 0) {
      sessionQuestions = sessionQuestions.slice(0, parsedLimit);
    }
  }

  const counterEl = document.getElementById("question-counter");
  const subjectBadgeEl = document.getElementById("question-subject-badge");
  const progressFillEl = document.getElementById("quiz-progress-fill");
  const questionTextEl = document.getElementById("question-text");
  const choicesContainerEl = document.getElementById("choices-container");
  const feedbackBoxEl = document.getElementById("feedback-box");
  const feedbackTextEl = document.getElementById("feedback-text");
  const explanationTextEl = document.getElementById("explanation-text");
  const nextBtn = document.getElementById("next-btn");

  let currentIndex = 0;
  let sessionScore = 0;
  let sessionExp = 0;
  let answeredCurrent = false;
  let sessionAnswers = [];

  function renderQuestion() {
    answeredCurrent = false;
    const item = sessionQuestions[currentIndex];
    const progressPercent = (currentIndex / sessionQuestions.length) * 100;

    counterEl.textContent = `Question ${currentIndex + 1} of ${sessionQuestions.length}`;
    subjectBadgeEl.textContent = item.subject;
    progressFillEl.style.width = `${progressPercent}%`;
    questionTextEl.textContent = item.question;

    feedbackBoxEl.classList.add("hidden");
    feedbackBoxEl.classList.remove("correct-banner", "wrong-banner");
    nextBtn.classList.add("hidden");
    choicesContainerEl.innerHTML = "";

    const indexedChoices = item.choices.map((text, idx) => ({
      text,
      isCorrect: idx === item.correctIndex,
    }));
    const shuffledChoices = shuffleArray(indexedChoices);

    shuffledChoices.forEach((choiceObj) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-btn";
      btn.textContent = choiceObj.text;
      btn.dataset.correct = String(choiceObj.isCorrect);
      btn.addEventListener("click", () =>
        handleChoiceClick(btn, choiceObj.isCorrect, item),
      );
      choicesContainerEl.appendChild(btn);
    });
  }

  function handleChoiceClick(selectedBtn, isCorrect, item) {
    if (answeredCurrent) return;
    answeredCurrent = true;

    const allButtons = choicesContainerEl.querySelectorAll(".choice-btn");
    allButtons.forEach((btn) => {
      btn.disabled = true;
      if (btn.dataset.correct === "true") {
        btn.classList.add("correct");
      }
    });

    const pet = loadPet();

    if (isCorrect) {
      selectedBtn.classList.add("correct");
      feedbackBoxEl.classList.add("correct-banner");
      feedbackTextEl.textContent = "Correct! +25 EXP";

      sessionScore += 10;
      sessionExp += 25;

      pet.totalScore += 10;
      pet.exp += 25;
      if (pet.exp >= 100) {
        pet.level += 1;
        pet.exp -= 100;
      }
      savePet(pet);
    } else {
      selectedBtn.classList.add("wrong");
      feedbackBoxEl.classList.add("wrong-banner");
      feedbackTextEl.textContent = "Incorrect!";
    }

    sessionAnswers.push({
      question: item.question,
      subject: item.subject,
      chosenAnswer: selectedBtn.textContent,
      correctAnswer: item.choices[item.correctIndex],
      isCorrect: isCorrect,
      explanation: item.explanation,
    });

    explanationTextEl.textContent = item.explanation;
    feedbackBoxEl.classList.remove("hidden");

    nextBtn.textContent =
      currentIndex + 1 < sessionQuestions.length
        ? "Next Question →"
        : "Finish Quiz →";
    nextBtn.classList.remove("hidden");
  }

  function showSummary() {
    const pet = loadPet();
    pet.streak += 1;
    savePet(pet);
    saveQuizToHistory({
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      subject: chosenSubject === "all" ? "All Subjects" : chosenSubject,
      score: sessionScore,
      correctCount: sessionAnswers.filter((a) => a.isCorrect).length,
      totalCount: sessionQuestions.length,
      answers: sessionAnswers,
    });
    const stageInfo = getPetStageInfo(pet);

    progressFillEl.style.width = "100%";
    counterEl.textContent = "Quiz Completed!";
    subjectBadgeEl.textContent =
      chosenSubject === "all" ? "All Subjects" : chosenSubject;
    questionTextEl.textContent = `Great job! ${stageInfo.name} gained +${sessionExp} EXP!`;
    choicesContainerEl.innerHTML = `
      <div class="stat-badge badge-green">⭐ Session Score: <strong>+${sessionScore}</strong></div>
      <div class="stat-badge badge-gold">🏆 Current Pet Level: <strong>${pet.level}</strong> (${stageInfo.name})</div>
      <div class="stat-badge badge-blue">🔥 Answer Quiz Streak: <strong>${pet.streak}</strong></div>
    `;
    feedbackBoxEl.classList.add("hidden");
    nextBtn.classList.add("hidden");

    const backLink = document.createElement("a");
    backLink.href = "index.html";
    backLink.className = "primary-pill-btn";
    backLink.textContent = "Return to Dashboard";
    quizBox.appendChild(backLink);
  }

  nextBtn.addEventListener("click", () => {
    if (currentIndex + 1 < sessionQuestions.length) {
      currentIndex += 1;
      renderQuestion();
    } else {
      showSummary();
    }
  });

  renderQuestion();
}

document.addEventListener("DOMContentLoaded", () => {
  setupPetSelector();
  setupNavigation();
  setupQuizLauncher();
  renderDashboard();
  renderHistory();
  initQuizPage();
});