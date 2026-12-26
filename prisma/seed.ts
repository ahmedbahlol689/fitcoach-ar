import { PrismaClient, MuscleGroup, Equipment } from "@prisma/client";

const prisma = new PrismaClient();

type SeedExercise = {
  key: string;
  nameAr: string;
  nameEn: string;
  muscleGroup: MuscleGroup;
  secondaryMuscles: MuscleGroup[];
  equipment: Equipment;
  difficulty: "مبتدئ" | "متوسط" | "متقدم";
  instructionsAr: string[];
  commonMistakesAr: string[];
  alternatives: string[]; // keys بتشاور على تمارين تانية في نفس القائمة
};

const exercises: SeedExercise[] = [
  // ===== الصدر =====
  {
    key: "barbell_bench_press",
    nameAr: "ضغط البنش بالبار",
    nameEn: "Barbell Bench Press",
    muscleGroup: "CHEST",
    secondaryMuscles: ["TRICEPS", "SHOULDERS"],
    equipment: "BARBELL",
    difficulty: "متوسط",
    instructionsAr: [
      "استلقِ على البنش وثبّت قدميك على الأرض بقوة.",
      "امسك البار بقبضة أعرض من الكتفين قليلًا.",
      "أنزل البار ببطء حتى يلامس منتصف الصدر.",
      "ادفع البار للأعلى بقوة حتى تمديد الذراعين بالكامل.",
    ],
    commonMistakesAr: [
      "ارتداد البار من الصدر بدلًا من التحكم في النزول.",
      "رفع الأرداف عن البنش أثناء الدفع.",
    ],
    alternatives: ["incline_dumbbell_press", "machine_chest_press", "pushups"],
  },
  {
    key: "incline_dumbbell_press",
    nameAr: "ضغط دمبل مائل",
    nameEn: "Incline Dumbbell Press",
    muscleGroup: "CHEST",
    secondaryMuscles: ["SHOULDERS", "TRICEPS"],
    equipment: "DUMBBELL",
    difficulty: "متوسط",
    instructionsAr: [
      "اضبط البنش على زاوية 30-45 درجة.",
      "امسك الدمبل بكل يد وابدأ من مستوى الكتف.",
      "ادفع الدمبل للأعلى مع تقريب اليدين قليلًا في القمة.",
      "أنزل ببطء حتى تشعر بتمدد خفيف في الصدر العلوي.",
    ],
    commonMistakesAr: [
      "زاوية ميل عالية جدًا تحوّل التمرين لتمرين أكتاف.",
      "استخدام أوزان ثقيلة تمنع مدى الحركة الكامل.",
    ],
    alternatives: ["barbell_bench_press", "cable_fly"],
  },
  {
    key: "cable_fly",
    nameAr: "فتح كابل للصدر",
    nameEn: "Cable Fly",
    muscleGroup: "CHEST",
    secondaryMuscles: [],
    equipment: "CABLE",
    difficulty: "مبتدئ",
    instructionsAr: [
      "قف في منتصف جهاز الكابل مع مقبض في كل يد.",
      "اجعل ذراعيك ممدودتين قليلًا مع انحناء بسيط في المرفق.",
      "اجمع يديك أمام صدرك في حركة نصف دائرية.",
      "ارجع ببطء لوضع البداية مع الشعور بتمدد الصدر.",
    ],
    commonMistakesAr: [
      "ثني المرفق بشكل كبير فيتحول التمرين لضغط بدل فتح.",
      "استخدام وزن ثقيل يجبرك على الاستعانة بالكتف.",
    ],
    alternatives: ["incline_dumbbell_press", "pushups"],
  },
  {
    key: "pushups",
    nameAr: "ضغط بوزن الجسم",
    nameEn: "Push-ups",
    muscleGroup: "CHEST",
    secondaryMuscles: ["TRICEPS", "ABS"],
    equipment: "BODYWEIGHT",
    difficulty: "مبتدئ",
    instructionsAr: [
      "ابدأ في وضع اللوح الخشبي مع يدين أعرض من الكتفين.",
      "حافظ على استقامة الجسم من الرأس للكعبين.",
      "انزل بجسمك حتى يقترب الصدر من الأرض.",
      "ادفع للأعلى حتى تمديد الذراعين بالكامل.",
    ],
    commonMistakesAr: [
      "تهدل الأرداف لأسفل أثناء الحركة.",
      "مدى حركة غير مكتمل (نزول جزئي فقط).",
    ],
    alternatives: ["barbell_bench_press", "cable_fly"],
  },
  {
    key: "dips",
    nameAr: "منخفضات الصدر",
    nameEn: "Chest Dips",
    muscleGroup: "CHEST",
    secondaryMuscles: ["TRICEPS", "SHOULDERS"],
    equipment: "BODYWEIGHT",
    difficulty: "متقدم",
    instructionsAr: [
      "امسك متوازي القضبان وارفع جسمك حتى تمديد الذراعين.",
      "أمِل جذعك للأمام قليلًا لاستهداف الصدر.",
      "انزل ببطء حتى يصل الكتف لمستوى المرفق.",
      "ادفع للأعلى حتى وضع البداية.",
    ],
    commonMistakesAr: [
      "النزول العميق جدًا يسبب ضغط زائد على الكتف.",
      "استخدام الزخم بدل التحكم العضلي.",
    ],
    alternatives: ["barbell_bench_press", "machine_chest_press"],
  },
  {
    key: "machine_chest_press",
    nameAr: "ضغط الصدر بالجهاز",
    nameEn: "Machine Chest Press",
    muscleGroup: "CHEST",
    secondaryMuscles: ["TRICEPS"],
    equipment: "MACHINE",
    difficulty: "مبتدئ",
    instructionsAr: [
      "اضبط ارتفاع المقعد بحيث تكون المقابض عند مستوى الصدر.",
      "امسك المقابض وادفع للأمام حتى تمديد الذراعين.",
      "ارجع ببطء دون أن يرتطم الوزن بالمكدس.",
    ],
    commonMistakesAr: ["ضبط ارتفاع مقعد خاطئ يشغّل الكتف أكثر من الصدر."],
    alternatives: ["barbell_bench_press", "pushups"],
  },

  // ===== الظهر =====
  {
    key: "deadlift",
    nameAr: "الرفعة الميتة",
    nameEn: "Deadlift",
    muscleGroup: "BACK",
    secondaryMuscles: ["LEGS", "GLUTES"],
    equipment: "BARBELL",
    difficulty: "متقدم",
    instructionsAr: [
      "قف والبار أمام قدميك، والقدمان بعرض الورك.",
      "انحنِ وامسك البار بقبضة خارج الركبتين قليلًا.",
      "حافظ على استقامة الظهر وادفع الأرض بقدميك للوقوف.",
      "أنزل البار بنفس المسار مع الحفاظ على استقامة الظهر.",
    ],
    commonMistakesAr: [
      "تقوس الظهر السفلي أثناء الرفع.",
      "ابتعاد البار عن الجسم أثناء الحركة.",
    ],
    alternatives: ["seated_cable_row", "lat_pulldown"],
  },
  {
    key: "lat_pulldown",
    nameAr: "سحب أمامي عالي",
    nameEn: "Lat Pulldown",
    muscleGroup: "BACK",
    secondaryMuscles: ["BICEPS"],
    equipment: "CABLE",
    difficulty: "مبتدئ",
    instructionsAr: [
      "اجلس وثبّت فخذيك تحت الوسادة.",
      "امسك القضيب بقبضة أعرض من الكتفين.",
      "اسحب القضيب لأسفل حتى أعلى الصدر مع دفع الصدر للأمام.",
      "ارجع ببطء حتى تمديد الذراعين بالكامل.",
    ],
    commonMistakesAr: [
      "سحب القضيب خلف الرقبة بدلًا من أمام الصدر.",
      "استخدام زخم الجسم للخلف بدل التحكم العضلي.",
    ],
    alternatives: ["pullups", "seated_cable_row"],
  },
  {
    key: "seated_cable_row",
    nameAr: "سحب أرضي كابل",
    nameEn: "Seated Cable Row",
    muscleGroup: "BACK",
    secondaryMuscles: ["BICEPS"],
    equipment: "CABLE",
    difficulty: "مبتدئ",
    instructionsAr: [
      "اجلس مع ثني ركبتيك قليلًا وامسك المقبض.",
      "حافظ على استقامة الظهر طوال الحركة.",
      "اسحب المقبض نحو البطن مع تقريب لوحي الكتف.",
      "ارجع ببطء مع تمديد الذراعين للأمام.",
    ],
    commonMistakesAr: [
      "تقويس الظهر للخلف أثناء السحب.",
      "استخدام الذراعين فقط دون تحريك لوحي الكتف.",
    ],
    alternatives: ["lat_pulldown", "one_arm_dumbbell_row"],
  },
  {
    key: "pullups",
    nameAr: "العقلة",
    nameEn: "Pull-ups",
    muscleGroup: "BACK",
    secondaryMuscles: ["BICEPS"],
    equipment: "BODYWEIGHT",
    difficulty: "متقدم",
    instructionsAr: [
      "امسك العقلة بقبضة أعرض من الكتفين قليلًا.",
      "اسحب جسمك للأعلى حتى يتخطى الذقن العقلة.",
      "انزل ببطء حتى تمديد الذراعين بالكامل.",
    ],
    commonMistakesAr: [
      "استخدام الأرجل للاستعانة (kipping) بدل القوة العضلية.",
      "عدم تمديد الذراعين بالكامل في الأسفل.",
    ],
    alternatives: ["lat_pulldown", "one_arm_dumbbell_row"],
  },
  {
    key: "one_arm_dumbbell_row",
    nameAr: "سحب دمبل بيد واحدة",
    nameEn: "One-Arm Dumbbell Row",
    muscleGroup: "BACK",
    secondaryMuscles: ["BICEPS"],
    equipment: "DUMBBELL",
    difficulty: "مبتدئ",
    instructionsAr: [
      "ضع ركبة ويد واحدة على البنش للثبات.",
      "امسك الدمبل باليد الأخرى وذراعك ممدودة للأسفل.",
      "اسحب الدمبل للأعلى نحو الورك مع ثبات الجذع.",
      "أنزل ببطء حتى تمديد الذراع بالكامل.",
    ],
    commonMistakesAr: [
      "لف الجذع لإكمال الحركة بدل استخدام الظهر.",
      "سحب الدمبل نحو الصدر بدلًا من الورك.",
    ],
    alternatives: ["seated_cable_row", "lat_pulldown"],
  },
  {
    key: "tbar_row",
    nameAr: "سحب تي بار",
    nameEn: "T-Bar Row",
    muscleGroup: "BACK",
    secondaryMuscles: ["BICEPS"],
    equipment: "BARBELL",
    difficulty: "متوسط",
    instructionsAr: [
      "قف فوق البار مع ثني الركبتين وانحناء الجذع للأمام.",
      "امسك المقبض بكلتا يديك.",
      "اسحب الوزن للأعلى نحو الصدر مع تقريب لوحي الكتف.",
      "أنزل ببطء حتى تمديد الذراعين.",
    ],
    commonMistakesAr: ["استقامة الظهر بشكل عمودي بدل الانحناء الصحيح."],
    alternatives: ["seated_cable_row", "one_arm_dumbbell_row"],
  },

  // ===== الأكتاف =====
  {
    key: "overhead_press",
    nameAr: "ضغط الأكتاف بالبار",
    nameEn: "Overhead Press",
    muscleGroup: "SHOULDERS",
    secondaryMuscles: ["TRICEPS"],
    equipment: "BARBELL",
    difficulty: "متوسط",
    instructionsAr: [
      "قف والبار عند مستوى الترقوة بقبضة بعرض الكتفين.",
      "ادفع البار للأعلى حتى تمديد الذراعين فوق الرأس.",
      "أنزل ببطء حتى وضع البداية.",
    ],
    commonMistakesAr: [
      "تقوس الظهر السفلي أثناء الدفع.",
      "عدم محاذاة البار فوق منتصف القدم.",
    ],
    alternatives: ["dumbbell_shoulder_press", "arnold_press"],
  },
  {
    key: "dumbbell_shoulder_press",
    nameAr: "ضغط أكتاف بالدمبل",
    nameEn: "Dumbbell Shoulder Press",
    muscleGroup: "SHOULDERS",
    secondaryMuscles: ["TRICEPS"],
    equipment: "DUMBBELL",
    difficulty: "مبتدئ",
    instructionsAr: [
      "اجلس أو قف مع دمبل عند مستوى الكتف بكل يد.",
      "ادفع الدمبل للأعلى حتى تمديد الذراعين.",
      "أنزل ببطء حتى مستوى الكتف مرة أخرى.",
    ],
    commonMistakesAr: ["تقوس الظهر لتعويض ضعف الكتف."],
    alternatives: ["overhead_press", "arnold_press"],
  },
  {
    key: "lateral_raise",
    nameAr: "رفرفة جانبية",
    nameEn: "Lateral Raise",
    muscleGroup: "SHOULDERS",
    secondaryMuscles: [],
    equipment: "DUMBBELL",
    difficulty: "مبتدئ",
    instructionsAr: [
      "قف مع دمبل خفيف بكل يد بجانب الجسم.",
      "ارفع الذراعين للجانبين حتى مستوى الكتف.",
      "أنزل ببطء مع التحكم الكامل.",
    ],
    commonMistakesAr: [
      "استخدام وزن ثقيل يجبرك على استخدام الزخم.",
      "الرفع أعلى من مستوى الكتف بشكل مبالغ.",
    ],
    alternatives: ["face_pull", "rear_delt_fly"],
  },
  {
    key: "face_pull",
    nameAr: "سحب للوجه",
    nameEn: "Face Pull",
    muscleGroup: "SHOULDERS",
    secondaryMuscles: ["BACK"],
    equipment: "CABLE",
    difficulty: "مبتدئ",
    instructionsAr: [
      "اضبط الكابل عند مستوى الوجه مع حبل مزدوج.",
      "اسحب الحبل نحو وجهك مع فتح المرفقين للجانبين.",
      "ارجع ببطء مع التحكم الكامل.",
    ],
    commonMistakesAr: ["استخدام وزن ثقيل يقلل مدى الحركة الصحيح."],
    alternatives: ["lateral_raise", "rear_delt_fly"],
  },
  {
    key: "rear_delt_fly",
    nameAr: "فتح خلفي للأكتاف",
    nameEn: "Rear Delt Fly",
    muscleGroup: "SHOULDERS",
    secondaryMuscles: ["BACK"],
    equipment: "DUMBBELL",
    difficulty: "مبتدئ",
    instructionsAr: [
      "انحنِ للأمام مع دمبل خفيف بكل يد.",
      "افتح الذراعين للجانبين مع الحفاظ على انحناء بسيط بالمرفق.",
      "أنزل ببطء مع التحكم الكامل.",
    ],
    commonMistakesAr: ["استخدام زخم الجسم بدل عضلات الكتف الخلفية."],
    alternatives: ["face_pull", "lateral_raise"],
  },
  {
    key: "arnold_press",
    nameAr: "ضغط أرنولد",
    nameEn: "Arnold Press",
    muscleGroup: "SHOULDERS",
    secondaryMuscles: ["TRICEPS"],
    equipment: "DUMBBELL",
    difficulty: "متوسط",
    instructionsAr: [
      "ابدأ بالدمبل أمام الكتفين وراحة اليد للداخل.",
      "ادفع للأعلى مع تدوير المعصمين للخارج تدريجيًا.",
      "أنزل بنفس المسار بالعكس.",
    ],
    commonMistakesAr: ["سرعة الأداء العالية تفقد فائدة التدوير التدريجي."],
    alternatives: ["dumbbell_shoulder_press", "overhead_press"],
  },

  // ===== البايسبس =====
  {
    key: "barbell_curl",
    nameAr: "بار الباي",
    nameEn: "Barbell Curl",
    muscleGroup: "BICEPS",
    secondaryMuscles: [],
    equipment: "BARBELL",
    difficulty: "مبتدئ",
    instructionsAr: [
      "قف مع قبضة بعرض الكتفين وذراعين ممدودتين.",
      "ارفع البار لأعلى مع تثبيت المرفقين بجانب الجسم.",
      "أنزل ببطء حتى تمديد الذراعين بالكامل.",
    ],
    commonMistakesAr: [
      "تأرجح الجسم للخلف والأمام (الغش بالزخم).",
      "تحريك المرفقين للأمام أثناء الرفع.",
    ],
    alternatives: ["hammer_curl", "cable_curl"],
  },
  {
    key: "hammer_curl",
    nameAr: "هامر كيرل",
    nameEn: "Hammer Curl",
    muscleGroup: "BICEPS",
    secondaryMuscles: [],
    equipment: "DUMBBELL",
    difficulty: "مبتدئ",
    instructionsAr: [
      "امسك دمبل بكل يد براحة يد للداخل (وضع المطرقة).",
      "ارفع للأعلى مع ثبات المرفقين.",
      "أنزل ببطء حتى تمديد الذراعين.",
    ],
    commonMistakesAr: ["استخدام كتف لدفع الحركة بدل الساعد."],
    alternatives: ["barbell_curl", "incline_dumbbell_curl"],
  },
  {
    key: "incline_dumbbell_curl",
    nameAr: "بايسبس دمبل مائل",
    nameEn: "Incline Dumbbell Curl",
    muscleGroup: "BICEPS",
    secondaryMuscles: [],
    equipment: "DUMBBELL",
    difficulty: "متوسط",
    instructionsAr: [
      "اجلس على بنش مائل بزاوية 45 درجة والذراعين متدليتين.",
      "ارفع الدمبل للأعلى مع تثبيت المرفقين خلف الجسم.",
      "أنزل ببطء مع الشعور بتمدد كامل للعضلة.",
    ],
    commonMistakesAr: ["رفع المرفقين للأمام أثناء الحركة."],
    alternatives: ["barbell_curl", "cable_curl"],
  },
  {
    key: "cable_curl",
    nameAr: "بايسبس كابل",
    nameEn: "Cable Curl",
    muscleGroup: "BICEPS",
    secondaryMuscles: [],
    equipment: "CABLE",
    difficulty: "مبتدئ",
    instructionsAr: [
      "قف أمام جهاز الكابل مع مقبض مستقيم.",
      "ارفع المقبض للأعلى مع ثبات المرفقين.",
      "أنزل ببطء مع الحفاظ على شد مستمر بالعضلة.",
    ],
    commonMistakesAr: ["الابتعاد كثيرًا عن الجهاز فيقل مدى الحركة."],
    alternatives: ["barbell_curl", "hammer_curl"],
  },
  {
    key: "concentration_curl",
    nameAr: "بايسبس تركيز",
    nameEn: "Concentration Curl",
    muscleGroup: "BICEPS",
    secondaryMuscles: [],
    equipment: "DUMBBELL",
    difficulty: "مبتدئ",
    instructionsAr: [
      "اجلس وضع مرفقك على الفخذ الداخلي.",
      "ارفع الدمبل للأعلى مع التركيز الكامل على العضلة.",
      "أنزل ببطء حتى تمديد الذراع.",
    ],
    commonMistakesAr: ["تحريك الكتف بدل الساعد فقط."],
    alternatives: ["cable_curl", "hammer_curl"],
  },

  // ===== الترايسبس =====
  {
    key: "tricep_pushdown",
    nameAr: "سحب الحبل للأسفل",
    nameEn: "Tricep Pushdown",
    muscleGroup: "TRICEPS",
    secondaryMuscles: [],
    equipment: "CABLE",
    difficulty: "مبتدئ",
    instructionsAr: [
      "قف أمام جهاز الكابل مع قبضة مستقيمة أو حبل.",
      "ادفع للأسفل مع تثبيت المرفقين بجانب الجسم.",
      "ارجع ببطء حتى ثني 90 درجة.",
    ],
    commonMistakesAr: [
      "تحريك المرفقين للأمام والخلف أثناء الدفع.",
      "الانحناء بالجسم للأسفل لمساعدة الدفع.",
    ],
    alternatives: ["skull_crushers", "close_grip_bench_press"],
  },
  {
    key: "skull_crushers",
    nameAr: "تحطيم الجمجمة",
    nameEn: "Skull Crushers",
    muscleGroup: "TRICEPS",
    secondaryMuscles: [],
    equipment: "BARBELL",
    difficulty: "متوسط",
    instructionsAr: [
      "استلقِ على البنش والبار فوق الصدر بذراعين ممدودتين.",
      "اثنِ المرفقين لإنزال البار نحو الجبهة.",
      "ادفع البار للأعلى حتى تمديد الذراعين مرة أخرى.",
    ],
    commonMistakesAr: ["تحريك المرفقين للخارج بدل ثباتهما فوق الرأس."],
    alternatives: ["tricep_pushdown", "overhead_tricep_extension"],
  },
  {
    key: "close_grip_bench_press",
    nameAr: "ضغط بنش بقبضة ضيقة",
    nameEn: "Close-Grip Bench Press",
    muscleGroup: "TRICEPS",
    secondaryMuscles: ["CHEST"],
    equipment: "BARBELL",
    difficulty: "متوسط",
    instructionsAr: [
      "استلقِ على البنش بقبضة أضيق من عرض الكتفين.",
      "أنزل البار نحو أسفل الصدر مع تثبيت المرفقين قريبين من الجسم.",
      "ادفع للأعلى حتى تمديد الذراعين بالكامل.",
    ],
    commonMistakesAr: ["قبضة ضيقة جدًا تسبب إجهاد على المعصم."],
    alternatives: ["tricep_pushdown", "skull_crushers"],
  },
  {
    key: "overhead_tricep_extension",
    nameAr: "مد ترايسبس علوي",
    nameEn: "Overhead Tricep Extension",
    muscleGroup: "TRICEPS",
    secondaryMuscles: [],
    equipment: "DUMBBELL",
    difficulty: "مبتدئ",
    instructionsAr: [
      "قف أو اجلس وامسك دمبل بكلتا يديك فوق الرأس.",
      "أنزل الدمبل خلف الرأس مع ثبات المرفقين.",
      "ادفع للأعلى حتى تمديد الذراعين بالكامل.",
    ],
    commonMistakesAr: ["فتح المرفقين للجانبين أثناء الحركة."],
    alternatives: ["skull_crushers", "tricep_pushdown"],
  },

  // ===== الأرجل =====
  {
    key: "back_squat",
    nameAr: "القرفصاء الخلفي",
    nameEn: "Back Squat",
    muscleGroup: "LEGS",
    secondaryMuscles: ["GLUTES", "ABS"],
    equipment: "BARBELL",
    difficulty: "متقدم",
    instructionsAr: [
      "ضع البار على أعلى الظهر (الترابيس) وقف بعرض الكتفين.",
      "انزل مع دفع الوركين للخلف وثني الركبتين.",
      "انزل حتى يصبح الفخذ موازيًا للأرض على الأقل.",
      "ادفع من الكعبين للوقوف مرة أخرى.",
    ],
    commonMistakesAr: [
      "دخول الركبتين للداخل أثناء الدفع للأعلى.",
      "رفع الكعبين عن الأرض أثناء النزول.",
    ],
    alternatives: ["leg_press", "lunges"],
  },
  {
    key: "leg_press",
    nameAr: "ضغط الأرجل",
    nameEn: "Leg Press",
    muscleGroup: "LEGS",
    secondaryMuscles: ["GLUTES"],
    equipment: "MACHINE",
    difficulty: "مبتدئ",
    instructionsAr: [
      "اجلس على الجهاز وضع قدميك على المنصة بعرض الكتفين.",
      "ادفع المنصة حتى تمديد الركبتين دون قفلهما بالكامل.",
      "أنزل ببطء حتى زاوية 90 درجة بالركبة.",
    ],
    commonMistakesAr: [
      "قفل الركبتين بالكامل في نهاية الدفع.",
      "رفع أسفل الظهر عن المقعد أثناء النزول العميق.",
    ],
    alternatives: ["back_squat", "lunges"],
  },
  {
    key: "lunges",
    nameAr: "الطعنات",
    nameEn: "Lunges",
    muscleGroup: "LEGS",
    secondaryMuscles: ["GLUTES"],
    equipment: "DUMBBELL",
    difficulty: "متوسط",
    instructionsAr: [
      "قف مستقيمًا مع دمبل بكل يد بجانب الجسم.",
      "اخطُ خطوة للأمام وانزل حتى تلامس الركبة الخلفية الأرض تقريبًا.",
      "ادفع للعودة لوضع الوقوف وكرر بالرجل الأخرى.",
    ],
    commonMistakesAr: [
      "خطوة قصيرة جدًا تسبب ضغط زائد على الركبة الأمامية.",
      "ميل الجذع للأمام بشكل مبالغ.",
    ],
    alternatives: ["back_squat", "romanian_deadlift"],
  },
  {
    key: "romanian_deadlift",
    nameAr: "رفعة رومانية ميتة",
    nameEn: "Romanian Deadlift",
    muscleGroup: "LEGS",
    secondaryMuscles: ["GLUTES", "BACK"],
    equipment: "BARBELL",
    difficulty: "متوسط",
    instructionsAr: [
      "قف والبار أمام الفخذين مع ثني بسيط بالركبة.",
      "انحنِ من الورك مع إنزال البار قريبًا من الساقين.",
      "توقف عند الشعور بتمدد أوتار الركبة الخلفية.",
      "ادفع الوركين للأمام للعودة للوقوف.",
    ],
    commonMistakesAr: [
      "ثني الركبتين بشكل كبير فيتحول لسكوات.",
      "تقوس الظهر السفلي أثناء الانحناء.",
    ],
    alternatives: ["deadlift", "leg_curl"],
  },
  {
    key: "leg_curl",
    nameAr: "ثني الرجل بالجهاز",
    nameEn: "Leg Curl",
    muscleGroup: "LEGS",
    secondaryMuscles: [],
    equipment: "MACHINE",
    difficulty: "مبتدئ",
    instructionsAr: [
      "استلقِ على الجهاز مع وضع الكاحلين تحت الوسادة.",
      "اثنِ الركبتين لسحب الوزن نحو المؤخرة.",
      "أنزل ببطء حتى تمديد الساقين بالكامل.",
    ],
    commonMistakesAr: ["رفع الورك عن المقعد أثناء الثني."],
    alternatives: ["romanian_deadlift", "leg_extension"],
  },
  {
    key: "leg_extension",
    nameAr: "مد الرجل بالجهاز",
    nameEn: "Leg Extension",
    muscleGroup: "LEGS",
    secondaryMuscles: [],
    equipment: "MACHINE",
    difficulty: "مبتدئ",
    instructionsAr: [
      "اجلس على الجهاز مع وضع الكاحلين خلف الوسادة العلوية.",
      "مد الركبتين للأعلى حتى استقامة الساقين.",
      "أنزل ببطء حتى وضع البداية.",
    ],
    commonMistakesAr: ["استخدام وزن ثقيل يجبر على الاستعانة بالزخم."],
    alternatives: ["back_squat", "leg_press"],
  },
  {
    key: "calf_raise",
    nameAr: "رفرفة السمانة",
    nameEn: "Calf Raise",
    muscleGroup: "CALVES",
    secondaryMuscles: [],
    equipment: "MACHINE",
    difficulty: "مبتدئ",
    instructionsAr: [
      "قف على منصة الجهاز مع الكعبين معلقين خارجها.",
      "ارفع الكعبين للأعلى قدر الإمكان.",
      "أنزل ببطء حتى تمدد أقصى للسمانة.",
    ],
    commonMistakesAr: ["حركة سريعة وقصيرة بدل مدى حركة كامل."],
    alternatives: ["leg_press"],
  },

  // ===== البطن =====
  {
    key: "plank",
    nameAr: "البلانك",
    nameEn: "Plank",
    muscleGroup: "ABS",
    secondaryMuscles: [],
    equipment: "BODYWEIGHT",
    difficulty: "مبتدئ",
    instructionsAr: [
      "استلقِ على بطنك وارفع جسمك على الساعدين وأصابع القدم.",
      "حافظ على استقامة الجسم من الرأس للكعبين.",
      "شد عضلات البطن واستمر للمدة المطلوبة.",
    ],
    commonMistakesAr: [
      "رفع الأرداف للأعلى بشكل مبالغ.",
      "تهدل أسفل الظهر لأسفل.",
    ],
    alternatives: ["cable_crunch", "ab_wheel_rollout"],
  },
  {
    key: "cable_crunch",
    nameAr: "كرنش كابل",
    nameEn: "Cable Crunch",
    muscleGroup: "ABS",
    secondaryMuscles: [],
    equipment: "CABLE",
    difficulty: "متوسط",
    instructionsAr: [
      "اركع أمام جهاز الكابل وامسك الحبل خلف رأسك.",
      "اثنِ الجذع للأسفل مع تقريب المرفقين من الركبتين.",
      "ارجع ببطء مع الحفاظ على شد مستمر بالبطن.",
    ],
    commonMistakesAr: ["استخدام الذراعين للسحب بدل عضلات البطن."],
    alternatives: ["plank", "hanging_leg_raise"],
  },
  {
    key: "hanging_leg_raise",
    nameAr: "رفع الرجل معلقًا",
    nameEn: "Hanging Leg Raise",
    muscleGroup: "ABS",
    secondaryMuscles: [],
    equipment: "BODYWEIGHT",
    difficulty: "متقدم",
    instructionsAr: [
      "تعلق من العقلة بقبضة ثابتة.",
      "ارفع الساقين للأمام حتى تصبح موازية للأرض أو أعلى.",
      "أنزل ببطء مع التحكم الكامل.",
    ],
    commonMistakesAr: ["استخدام تأرجح الجسم بدل قوة البطن."],
    alternatives: ["cable_crunch", "russian_twist"],
  },
  {
    key: "russian_twist",
    nameAr: "اللف الروسي",
    nameEn: "Russian Twist",
    muscleGroup: "ABS",
    secondaryMuscles: [],
    equipment: "BODYWEIGHT",
    difficulty: "مبتدئ",
    instructionsAr: [
      "اجلس مع ثني الركبتين ورفع القدمين قليلًا عن الأرض.",
      "أمِل جذعك للخلف قليلًا مع الحفاظ على استقامة الظهر.",
      "لف الجذع من جانب لآخر بالتناوب.",
    ],
    commonMistakesAr: ["تحريك الذراعين فقط بدل تدوير الجذع بالكامل."],
    alternatives: ["plank", "cable_crunch"],
  },
  {
    key: "ab_wheel_rollout",
    nameAr: "دولاب البطن",
    nameEn: "Ab Wheel Rollout",
    muscleGroup: "ABS",
    secondaryMuscles: ["SHOULDERS"],
    equipment: "BODYWEIGHT",
    difficulty: "متقدم",
    instructionsAr: [
      "اركع على الأرض وامسك مقبضي الدولاب.",
      "ادفع الدولاب للأمام مع الحفاظ على استقامة الجسم.",
      "اسحب الدولاب للخلف للعودة لوضع البداية.",
    ],
    commonMistakesAr: ["تهدل الورك للأسفل أثناء الدفع للأمام."],
    alternatives: ["plank", "hanging_leg_raise"],
  },
];

async function main() {
  console.log("🌱 بدء زراعة قاعدة بيانات التمارين...");

  const createdByKey = new Map<string, string>();

  for (const ex of exercises) {
    const created = await prisma.exercise.upsert({
      where: { id: ex.key }, // نستخدم الـ key نفسه كـ id ثابت لسهولة الربط
      update: {},
      create: {
        id: ex.key,
        nameAr: ex.nameAr,
        nameEn: ex.nameEn,
        muscleGroup: ex.muscleGroup,
        secondaryMuscles: ex.secondaryMuscles,
        equipment: ex.equipment,
        difficulty: ex.difficulty,
        instructionsAr: ex.instructionsAr,
        commonMistakesAr: ex.commonMistakesAr,
      },
    });
    createdByKey.set(ex.key, created.id);
  }

  console.log(`✅ تم إنشاء ${exercises.length} تمرين.`);

  // ربط البدائل
  let altCount = 0;
  for (const ex of exercises) {
    for (const altKey of ex.alternatives) {
      const exerciseId = createdByKey.get(ex.key);
      const alternativeId = createdByKey.get(altKey);
      if (!exerciseId || !alternativeId) continue;

      await prisma.exerciseAlternative.upsert({
        where: {
          exerciseId_alternativeId: { exerciseId, alternativeId },
        },
        update: {},
        create: { exerciseId, alternativeId },
      });
      altCount++;
    }
  }

  console.log(`🔗 تم ربط ${altCount} بديل.`);
  console.log("🎉 الزراعة خلصت بنجاح!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
