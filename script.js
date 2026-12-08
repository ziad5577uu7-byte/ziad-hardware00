(() => {
  "use strict";

  const STORAGE_KEYS = {
    THEME: "z1ad_hw_theme",
    FONT_SCALE: "z1ad_hw_font_scale",
    COMPLETED_LESSONS: "z1ad_hw_completed_lessons",
    ACTIVE_LESSON: "z1ad_hw_active_lesson",
    BEST_QUIZ_SCORE: "z1ad_hw_best_quiz",
    STUDENT_NOTE: "z1ad_hw_student_note",
    STUDENT_NAME: "z1ad_hw_student_name"
  };

  /* ================= البيانات التعليمية ================= */

  const LESSONS = [
    {
      id: 1,
      title: "مقدمة في الحاسب ودورة عمله الأساسية (IPOS)",
      duration: "8 دقائق",
      summary:
        "تعرّف على مفهوم الحاسب الآلي، والفرق بين العتاد والبرمجيات، وكيف تتحول البيانات الخام إلى معلومات مفيدة عبر 4 مراحل رئيسية.",
      blocks: [
        {
          heading: "ما هو الحاسب الآلي؟",
          paragraphs: [
            "الحاسب (Computer) هو جهاز إلكتروني ذكي يستقبل البيانات، ويعالجها بسرعة فائقة وفق تعليمات محددة، ثم يخرج النتائج أو يخزنها للرجوع إليها لاحقاً."
          ],
          bullets: [
            "العتاد الصلب (Hardware): كل جزء مادي يمكنك لمسه مثل الشاشة، المعالج، الذاكرة، ولوحة المفاتيح.",
            "البرمجيات (Software): التعليمات والتطبيقات التي تدير العتاد مثل نظام التشغيل ويندوز والمتصفح."
          ]
        },
        {
          heading: "دورة عمل الحاسب (IPOS)",
          paragraphs: [
            "أي مهمة تقوم بها على الحاسب — مهما بدت معقدة — تمر بأربع مراحل متتالية:"
          ],
          bullets: [
            "الإدخال (Input): استقبال الأوامر أو البيانات عبر الفأرة أو لوحة المفاتيح أو الميكروفون.",
            "المعالجة (Processing): تنفيذ العمليات الحسابية والمنطقية داخل وحدة المعالجة المركزية (CPU).",
            "الإخراج (Output): عرض النتيجة للمستخدم على الشاشة أو عبر السماعات أو الطابعة.",
            "التخزين (Storage): حفظ البيانات والملفات بشكل مؤقت في الذاكرة أو دائم على القرص."
          ]
        },
        {
          heading: "وحدات قياس البيانات الرقمية",
          paragraphs: [
            "يفهم الحاسب لغة الأرقام الثنائية فقط (0 و 1)، وتُسمى أصغر وحدة تخزين بـ البت (Bit)، وكل 8 بت تشكّل بايت (Byte) واحد يمثل حرفاً واحداً تقريباً."
          ],
          bullets: [
            "الكيلوبايت (KB) ≈ 1024 بايت (مستند نصي صغير).",
            "الميجابايت (MB) ≈ 1024 كيلوبايت (صورة عالية الدقة أو ملف صوتي).",
            "الجيجابايت (GB) ≈ 1024 ميجابايت (فيلم عالي الجودة أو سعة الذاكرة RAM).",
            "التيرابايت (TB) ≈ 1024 جيجابايت (أقراص التخزين الكبيرة)."
          ]
        }
      ],
      tip: "قاعدة ذهبية: بدون البرمجيات يصبح العتاد مجرد قطعة صامتة، وبدون العتاد لا تجد البرمجيات مكاناً تعمل عليه!",
      labType: "ipos"
    },
    {
      id: 2,
      title: "وحدة المعالجة المركزية (CPU) واللوحة الأم (Motherboard)",
      duration: "10 دقائق",
      summary:
        "اكتشف «عقل الحاسب» الذي ينفذ ملايين العمليات في الثانية، واللوحة الأم التي تربط كل القطع معاً في منظومة متناغمة.",
      blocks: [
        {
          heading: "وحدة المعالجة المركزية (CPU) — عقل الحاسب",
          paragraphs: [
            "يُعد المعالج (Central Processing Unit) القلب النابض للحاسب، فهو المسؤول عن تفسير وتنفيذ تعليمات البرامج ونظام التشغيل."
          ],
          bullets: [
            "وحدة الحساب والمنطق (ALU): تنفذ عمليات الجمع والطرح والمقارنة المنطقية.",
            "وحدة التحكم (CU): تنسّق حركة البيانات وتوجه الأوامر لبقية المكونات.",
            "المسجلات (Registers) والذاكرة المخبئية (Cache): ذاكرة فائقة السرعة داخل المعالج لتقليل وقت الانتظار."
          ]
        },
        {
          heading: "كيف نقيس قوة المعالج؟",
          paragraphs: [
            "عند اختيار معالج جديد ننظر إلى عاملين أساسيين إلى جانب المعمارية الحديثة:"
          ],
          bullets: [
            "تردد المعالج (Clock Speed): يُقاس بالجيجاهيرتز (GHz)، ويشير إلى عدد الدورات التي ينفذها في الثانية الواحدة.",
            "عدد الأنوية (Cores): كل نواة تعمل كعقل مستقل؛ تعدد الأنوية يسمح بتشغيل عدة برامج ثقيلة في وقت واحد بسلاسة."
          ]
        },
        {
          heading: "اللوحة الأم (Motherboard) ومزود الطاقة",
          paragraphs: [
            "اللوحة الأم هي اللوحة الرئيسية التي تثبت عليها جميع المكونات وتتواصل عبر مساراتها النحاسية (Buses). بينما يقوم مزود الطاقة (PSU) بتحويل كهرباء الحائط إلى جهد منخفض آمن يغذي اللوحة وبقية القطع."
          ]
        }
      ],
      tip: "تنتج المعالجات حرارة عالية أثناء العمل، لذا يُركّب فوقها مشتت حراري ومروحة أو مبرد مائي لمنع ارتفاع الحرارة وحماية الأداء.",
      labType: "motherboard"
    },
    {
      id: 3,
      title: "الذاكرة العشوائية (RAM) ووحدات التخزين (HDD / SSD)",
      duration: "9 دقائق",
      summary:
        "افهم الفرق الحاسم بين الذاكرة المؤقتة السريعة ووسائط التخزين الدائمة، وكيف يؤثر كل منهما على سرعة جهازك.",
      blocks: [
        {
          heading: "الذاكرة العشوائية (RAM) — مكتب العمل المؤقت",
          paragraphs: [
            "تخيّل الذاكرة العشوائية (Random Access Memory) كطاولة مكتبك: كلما كانت الطاولة أكبر، استطعت فتح ملفات وبرامج أكثر في الوقت نفسه دون ازدحام."
          ],
          bullets: [
            "ذاكرة متطايرة (Volatile): تفقد محتواها فوراً عند انقطاع الكهرباء أو إغلاق الجهاز.",
            "سرعة عالية جداً: تمنح المعالج وصولاً فورياً للبيانات الجارية بدلاً من انتظار القرص البطيء."
          ]
        },
        {
          heading: "وحدات التخزين الدائمة (HDD vs SSD vs NVMe)",
          paragraphs: [
            "تحتفظ وحدات التخزين بملفاتك ونظام التشغيل حتى بعد إطفاء الحاسب، وتختلف تقنياتها في السرعة والسعر:"
          ],
          bullets: [
            "القرص الصلب التقليدي (HDD): يعتمد على أقراص مغناطيسية دوارة وإبرة قراءة؛ سعته كبيرة وسعره منخفض لكنه بطيء ويتأثر بالصدمات.",
            "قرص الحالة الصلبة (SATA SSD): يعتمد على رقائق ذاكرة فلاش بدون أجزاء متحركة؛ أسرع من HDD بـ 4 إلى 5 مرات تقريباً.",
            "قرص NVMe M.2: يتصل مباشرة عبر منفذ PCIe السريع على اللوحة الأم؛ يقدّم سرعات خارقة تجعل النظام يقلع في ثوانٍ معدودة."
          ]
        }
      ],
      tip: "ترقية القرص من HDD إلى SSD هي أسرع وأوضح ترقية تجعل الحاسب القديم يبدو كأنه جهاز جديد!",
      labType: "storage"
    },
    {
      id: 4,
      title: "وحدات الإدخال والإخراج وكرت الشاشة والمنافذ",
      duration: "8 دقائق",
      summary:
        "تعرّف على الجسور التي تربطك بالحاسب: الأجهزة الطرفية، كرت الشاشة (GPU)، وأهم منافذ التوصيل الحديثة.",
      blocks: [
        {
          heading: "وحدات الإدخال والإخراج والأجهزة المزدوجة",
          paragraphs: [
            "تتيح هذه الأجهزة التواصل ثنائي الاتجاه بين الإنسان والحاسب:"
          ],
          bullets: [
            "وحدات الإدخال: لوحة المفاتيح، الفأرة، الميكروفون، الماسح الضوئي، وكاميرا الويب.",
            "وحدات الإخراج: الشاشة، السماعات، الطابعة، وجهاز العرض (البروجكتور).",
            "وحدات إدخال وإخراج معاً: شاشات اللمس ونظارات الواقع الافتراضي."
          ]
        },
        {
          heading: "بطاقة الرسوميات (GPU)",
          paragraphs: [
            "يقوم كرت الشاشة (Graphics Processing Unit) برسم الصور والفيديو والألعاب الثلاثية الأبعاد على الشاشة. قد يكون مدمجاً داخل المعالج للمهام اليومية، أو منفصلاً (Dedicated) بذاكرة خاصة للألعاب والتصميم والمونتاج والذكاء الاصطناعي."
          ]
        },
        {
          heading: "أهم منافذ التوصيل التي تراها يومياً",
          paragraphs: [
            "تتعدد المنافذ حول صندوق الحاسب أو اللابتوب، ولكل منفذ وظيفته المميزة:"
          ],
          bullets: [
            "USB-A و USB-C: لتوصيل الفلاشات والملحقات؛ ويدعم USB-C الحديث نقل البيانات والفيديو والشحن السريع في آنٍ واحد.",
            "HDMI و DisplayPort: لنقل الصورة عالية الدقة (والصوت) إلى الشاشات والتلفاز.",
            "RJ-45 (Ethernet): منفذ كابل الشبكة للحصول على اتصال إنترنت مستقر وسريع."
          ]
        }
      ],
      tip: "تجنب إغلاق التهوية أو فتحات المراوح في صندوق الحاسب أو اللابتوب لأن تراكم الحرارة يخفض سرعة المعالج وكرت الشاشة تلقائياً.",
      labType: "ports"
    }
  ];

  const GLOSSARY_TERMS = [
    { term: "CPU — وحدة المعالجة المركزية", category: "processing", catLabel: "المعالجة", def: "عقل الحاسب المسؤول عن تنفيذ تعليمات البرامج وإجراء العمليات الحسابية والمنطقية." },
    { term: "Motherboard — اللوحة الأم", category: "processing", catLabel: "المعالجة", def: "اللوحة الإلكترونية الرئيسية التي تربط المعالج والذاكرة ووحدات التخزين والمنافذ معاً." },
    { term: "GPU — بطاقة الرسوميات", category: "processing", catLabel: "المعالجة", def: "معالج متخصص في رسم الصور والفيديوهات والرسوم ثلاثية الأبعاد وعرضها على الشاشة." },
    { term: "PSU — مزود الطاقة", category: "processing", catLabel: "المعالجة", def: "الوحدة المسؤولة عن تحويل التيار الكهربائي وتوزيعه بجهد مستقر وآمن على مكونات الحاسب." },
    { term: "RAM — الذاكرة العشوائية", category: "memory", catLabel: "الذاكرة والتخزين", def: "ذاكرة سريعة ومؤقتة تحفظ بيانات البرامج المفتوحة حالياً وتُفرغ عند إغلاق الجهاز." },
    { term: "ROM / BIOS — ذاكرة القراءة فقط", category: "memory", catLabel: "الذاكرة والتخزين", def: "ذاكرة دائمة تحتوي على التعليمات الأولية لإقلاع الحاسب وفحص العتاد عند التشغيل." },
    { term: "HDD — القرص الصلب التقليدي", category: "memory", catLabel: "الذاكرة والتخزين", def: "وحدة تخزين دائمة تعتمد على أقراص مغناطيسية دوارة؛ اقتصادية السعة لكنها أبطأ من SSD." },
    { term: "SSD NVMe — قرص الحالة الصلبة السريع", category: "memory", catLabel: "الذاكرة والتخزين", def: "وحدة تخزين فلاش فائقة السرعة تتصل عبر منفذ PCIe M.2 دون أي أجزاء ميكانيكية." },
    { term: "Cache — الذاكرة المخبئية", category: "memory", catLabel: "الذاكرة والتخزين", def: "ذاكرة صغيرة فائقة السرعة مدمجة داخل المعالج لتسريع الوصول للبيانات المتكررة." },
    { term: "USB-C — الناقل التسلسلي الحديث", category: "io", catLabel: "الإدخال والإخراج", def: "منفذ صغير متماثل الاتجاهين يدعم نقل البيانات السريع والشحن وتوصيل الشاشات." },
    { term: "HDMI — واجهة الوسائط المتعددة", category: "io", catLabel: "الإدخال والإخراج", def: "منفذ قياسي ينقل إشارات الفيديو عالية الدقة والصوت الرقمي عبر كابل واحد." },
    { term: "Ethernet (RJ-45) — منفذ الشبكة", category: "io", catLabel: "الإدخال والإخراج", def: "منفذ سلكي لتوصيل الحاسب بالراوتر أو شبكة العمل للحصول على إنترنت سريع ومستقر." }
  ];

  const FLASHCARDS_DATA = [
    { id: "fc1", tag: "المعالجة", term: "CPU", backTitle: "وحدة المعالجة المركزية", desc: "تنفذ الأوامر والعمليات الحسابية والمنطقية؛ تقاس سرعتها بالجيجاهيرتز (GHz) وعدد الأنوية.", example: "مثال: Intel Core i5 أو AMD Ryzen 5" },
    { id: "fc2", tag: "الذاكرة", term: "RAM", backTitle: "الذاكرة العشوائية", desc: "ذاكرة عمل مؤقتة تحتفظ بالبرامج المفتوحة حالياً، وتُمسح بمجرد إيقاف تشغيل الجهاز.", example: "مثال: 16GB DDR4 لتعدد المهام" },
    { id: "fc3", tag: "التخزين", term: "SSD vs HDD", backTitle: "فرق التقنية والسرعة", desc: "SSD يستخدم شرائح فلاش صامتة وسريعة جداً، بينما HDD يعتمد على قرص مغناطيسي دوار أبطأ.", example: "إقلاع ويندوز: ~10 ثوانٍ على SSD" },
    { id: "fc4", tag: "الربط", term: "Motherboard", backTitle: "اللوحة الأم", desc: "العمود الفقري الذي يربط المعالج والرام وكرت الشاشة والأقراص عبر مسارات نقل بيانات.", example: "تضم مقبس المعالج وشقوق الذاكرة" },
    { id: "fc5", tag: "الرسوميات", term: "GPU", backTitle: "معالج الرسوميات", desc: "يعالج الصور والفيديو والألعاب والذكاء الاصطناعي؛ يأتي مدمجاً أو منفصلاً.", example: "مثال: NVIDIA GeForce أو AMD Radeon" },
    { id: "fc6", tag: "الطاقة", term: "PSU", backTitle: "مزود الطاقة", desc: "يحوّل كهرباء المنزل المترددة (AC) إلى تيار مستمر منخفض (DC) يغذي كل القطع بأمان.", example: "مثال: مزود قدرة 550 واط بكفاءة 80+" },
    { id: "fc7", tag: "الإقلاع", term: "BIOS / UEFI", backTitle: "النظام الأساسي للإدخال والإخراج", desc: "برنامج مخزن في شريحة على اللوحة الأم يفحص القطع عند الضغط على زر التشغيل قبل إقلاع النظام.", example: "تظهر شاشته بالضغط على Del أو F2" },
    { id: "fc8", tag: "الوحدات", term: "Bit & Byte", backTitle: "البت والبايت", desc: "البت أصغر وحدة (0 أو 1)، والبايت يساوي 8 بت ويكفي لتمثيل حرف واحد تقريباً.", example: "1 كيلوبايت = 1024 بايت" },
    { id: "fc9", tag: "التوصيل", term: "HDMI", backTitle: "منفذ الصوت والصورة", desc: "منفذ شائع ينقل الفيديو عالي الوضوح والصوت الرقمي معاً من الحاسب إلى الشاشة.", example: "يستخدم في الشاشات وأجهزة التلفاز" },
    { id: "fc10", tag: "السرعة", term: "Cache", backTitle: "الذاكرة المخبئية", desc: "ذاكرة صغيرة وملاصقة لنواة المعالج تخزن التعليمات الأكثر استخداماً لتقليل التأخير.", example: "مستوياتها: L1 و L2 و L3" }
  ];

  const QUIZ_QUESTIONS = [
    {
      id: "q1",
      question: "1. ما الترتيب الصحيح لدورة عمل الحاسب الأساسية (IPOS)؟",
      options: [
        "الإخراج ← المعالجة ← الإدخال ← التخزين",
        "الإدخال ← المعالجة ← الإخراج (مع التخزين)",
        "التخزين ← الإخراج ← الإدخال ← المعالجة",
        "المعالجة ← الإدخال ← التخزين ← الإخراج"
      ],
      correctIndex: 1,
      explanation: "يبدأ الحاسب باستقبال البيانات (إدخال)، ثم يعالجها في المعالج (معالجة)، ثم يعرض النتيجة (إخراج) أو يحفظها (تخزين)."
    },
    {
      id: "q2",
      question: "2. أي مكوّن يُعرف بـ «عقل الحاسب» وينفذ العمليات الحسابية والمنطقية؟",
      options: [
        "القرص الصلب (HDD)",
        "مزود الطاقة (PSU)",
        "وحدة المعالجة المركزية (CPU)",
        "منفذ الشبكة (RJ-45)"
      ],
      correctIndex: 2,
      explanation: "وحدة المعالجة المركزية (CPU) تحتوي على وحدة الحساب والمنطق (ALU) ووحدة التحكم (CU) لتنفيذ كافة التعليمات."
    },
    {
      id: "q3",
      question: "3. ماذا يحدث للبيانات المخزنة في الذاكرة العشوائية (RAM) عند انقطاع الكهرباء؟",
      options: [
        "تُحفظ تلقائياً في المعالج إلى الأبد",
        "تنتقل إلى الشاشة",
        "تُفقد وتُمسح لأنها ذاكرة متطايرة مؤقتة",
        "تزداد مساحتها تلقائياً"
      ],
      correctIndex: 2,
      explanation: "الذاكرة العشوائية (RAM) ذاكرة مؤقتة متطايرة (Volatile) تحتاج إلى تيار كهربائي للاحتفاظ بالبيانات الجارية."
    },
    {
      id: "q4",
      question: "4. إذا أردت تسريع إقلاع نظام التشغيل وفتح البرامج بشكل ملحوظ، أي ترقية هي الأنسب؟",
      options: [
        "استبدال القرص HDD بقرص SSD أو NVMe",
        "تغيير لون لوحة المفاتيح",
        "زيادة سعة الطابعة",
        "استخدام شاشة أكبر حجماً"
      ],
      correctIndex: 0,
      explanation: "أقراص SSD و NVMe أسرع بعدة أضعاف من الأقراص الميكانيكية HDD في قراءة وكتابة ملفات النظام."
    },
    {
      id: "q5",
      question: "5. ما وظيفة اللوحة الأم (Motherboard) داخل الحاسب؟",
      options: [
        "تخزين الصور والفيديوهات بشكل دائم",
        "تبريد الشاشة الخارجية فقط",
        "ربط وتوصيل جميع مكونات الحاسب لتبادل البيانات والطاقة",
        "طباعة المستندات الورقية"
      ],
      correctIndex: 2,
      explanation: "اللوحة الأم هي المنصة الرئيسية التي يتصل بها المعالج والرام والأقراص وكرت الشاشة والمنافذ."
    },
    {
      id: "q6",
      question: "6. أي من الخيارات التالية يُعد مثالاً على وحدة إدخال وإخراج معاً؟",
      options: [
        "الفأرة (Mouse)",
        "الطابعة الليزرية",
        "شاشة اللمس (Touchscreen)",
        "الميكروفون"
      ],
      correctIndex: 2,
      explanation: "شاشة اللمس تعرض الصور للمستخدم (إخراج) وتستقبل أوامر اللمس منه في الوقت نفسه (إدخال)."
    },
    {
      id: "q7",
      question: "7. كم بت (Bit) يحتويها البايت (Byte) الواحد؟",
      options: [
        "4 بت",
        "8 بت",
        "16 بت",
        "1024 بت"
      ],
      correctIndex: 1,
      explanation: "البايت الواحد يتكون دائماً من 8 بت، وهو الوحدة الأساسية لتمثيل رمز أو حرف واحد."
    }
  ];

  /* ================= حالة التطبيق ================= */

  const state = {
    theme: "light",
    fontScale: 1,
    activeLessonIndex: 0,
    completedLessons: [],
    glossaryCategory: "all",
    searchQuery: "",
    flashcards: [...FLASHCARDS_DATA],
    flippedIds: new Set(),
    quizAnswers: {},
    bestQuizScore: null,
    timer: {
      presetMinutes: 25,
      secondsLeft: 25 * 60,
      intervalId: null,
      isRunning: false
    },
    labState: {
      iposScenario: "typing",
      moboPart: "cpu",
      storageScenario: "tabs",
      portItem: "usbc"
    }
  };

  /* ================= أدوات مساعدة ================= */

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => Array.from(document.querySelectorAll(selector));

  function showToast(message, type = "info") {
    const container = $("#toast-container");
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(8px)";
      toast.style.transition = "0.25s ease";
      setTimeout(() => toast.remove(), 260);
    }, 3200);
  }

  function openConfirmModal(title, message, onConfirm) {
    const modal = $("#confirm-modal");
    $("#confirm-title").textContent = title;
    $("#confirm-message").textContent = message;
    modal.classList.remove("hidden");

    const yesBtn = $("#confirm-yes-btn");
    const noBtn = $("#confirm-no-btn");

    const cleanup = () => {
      modal.classList.add("hidden");
      yesBtn.onclick = null;
      noBtn.onclick = null;
    };

    yesBtn.onclick = () => {
      cleanup();
      onConfirm();
    };
    noBtn.onclick = cleanup;
    modal.onclick = (e) => {
      if (e.target === modal) {
        cleanup();
        modal.onclick = null;
      }
    };
  }

  function loadPersistedState() {
    try {
      const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME);
      if (savedTheme === "dark" || savedTheme === "light") {
        state.theme = savedTheme;
      }

      const savedScale = parseFloat(localStorage.getItem(STORAGE_KEYS.FONT_SCALE));
      if (!Number.isNaN(savedScale) && savedScale >= 0.85 && savedScale <= 1.35) {
        state.fontScale = savedScale;
      }

      const savedCompleted = JSON.parse(localStorage.getItem(STORAGE_KEYS.COMPLETED_LESSONS) || "[]");
      if (Array.isArray(savedCompleted)) {
        state.completedLessons = savedCompleted.filter((id) => LESSONS.some((l) => l.id === id));
      }

      const savedActive = parseInt(localStorage.getItem(STORAGE_KEYS.ACTIVE_LESSON), 10);
      if (!Number.isNaN(savedActive) && savedActive >= 0 && savedActive < LESSONS.length) {
        state.activeLessonIndex = savedActive;
      }

      const savedBest = localStorage.getItem(STORAGE_KEYS.BEST_QUIZ_SCORE);
      if (savedBest !== null && !Number.isNaN(Number(savedBest))) {
        state.bestQuizScore = Number(savedBest);
      }

      const savedNote = localStorage.getItem(STORAGE_KEYS.STUDENT_NOTE);
      if (savedNote !== null) {
        $("#student-notepad").value = savedNote;
        $("#note-status-text").textContent = savedNote.trim() ? "تم استرجاع ملاحظاتك المحفوظة" : "جاهز للكتابة";
      }

      const savedName = localStorage.getItem(STORAGE_KEYS.STUDENT_NAME);
      if (savedName) {
        $("#student-name-input").value = savedName;
        $("#cert-student-name").textContent = savedName;
      }
    } catch {
      // في حال قيود التخزين المحلي
    }
  }

  /* ================= الوضع الليلي وحجم الخط ================= */

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const isDark = state.theme === "dark";
    $("#theme-icon").innerHTML = isDark
      ? `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`
      : `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;
    $("#theme-label").textContent = isDark ? "الوضع النهاري" : "الوضع الليلي";
    $("#theme-toggle-btn").setAttribute("aria-pressed", String(isDark));
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, state.theme);
    } catch {}
  }

  function applyFontScale() {
    const rounded = Math.round(state.fontScale * 100) / 100;
    state.fontScale = rounded;
    document.documentElement.style.setProperty("--reading-scale", String(rounded));
    $("#font-size-badge").textContent = `${Math.round(rounded * 100)}%`;
    $("#font-decrease-btn").disabled = rounded <= 0.85;
    $("#font-increase-btn").disabled = rounded >= 1.35;
    try {
      localStorage.setItem(STORAGE_KEYS.FONT_SCALE, String(rounded));
    } catch {}
  }

  /* ================= مؤقت المذاكرة ================= */

  function formatTime(totalSeconds) {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  function playTimerBeep() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(660, ctx.currentTime);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.35);
    } catch {}
  }

  function renderTimer() {
    const clock = $("#timer-display");
    clock.textContent = formatTime(state.timer.secondsLeft);
    clock.classList.toggle("running", state.timer.isRunning);
    $("#timer-start-btn").disabled = state.timer.isRunning;
    $("#timer-pause-btn").disabled = !state.timer.isRunning;
  }

  function startTimer() {
    if (state.timer.isRunning) return;
    if (state.timer.secondsLeft <= 0) {
      state.timer.secondsLeft = state.timer.presetMinutes * 60;
    }
    state.timer.isRunning = true;
    renderTimer();

    state.timer.intervalId = setInterval(() => {
      if (state.timer.secondsLeft > 0) {
        state.timer.secondsLeft -= 1;
        renderTimer();
      } else {
        pauseTimer();
        playTimerBeep();
        showToast("انتهى وقت جلسة المذاكرة! خذ استراحة قصيرة ثم واصل.", "success");
      }
    }, 1000);
  }

  function pauseTimer() {
    if (state.timer.intervalId) {
      clearInterval(state.timer.intervalId);
      state.timer.intervalId = null;
    }
    state.timer.isRunning = false;
    renderTimer();
  }

  function resetTimer(minutes = state.timer.presetMinutes) {
    pauseTimer();
    state.timer.presetMinutes = minutes;
    state.timer.secondsLeft = minutes * 60;
    renderTimer();
  }

  /* ================= لوحة التقدم والشهادة ================= */

  function updateDashboard() {
    const total = LESSONS.length;
    const completedCount = state.completedLessons.length;
    const percent = Math.round((completedCount / total) * 100);

    $("#progress-counter-text").textContent = `${completedCount} من ${total} دروس مكتملة`;
    $("#progress-percentage").textContent = `${percent}%`;
    $("#progress-bar-fill").style.width = `${percent}%`;
    $("#progress-bar-track").setAttribute("aria-valuenow", String(percent));

    $("#stat-lessons").textContent = `${completedCount} / ${total}`;
    $("#stat-cards").textContent = String(state.flashcards.length);
    $("#stat-quiz").textContent =
      state.bestQuizScore !== null ? `${state.bestQuizScore}%` : "لم يُجرَ بعد";
    $("#stat-cert-status").textContent = percent === 100 ? "جاهزة للاستخراج ✓" : `متبقي ${total - completedCount} دروس`;

    const certBtn = $("#generate-cert-btn");
    certBtn.classList.toggle("btn-success", percent === 100);
    certBtn.classList.toggle("btn-outline", percent < 100);
  }

  function saveCompletedLessons() {
    try {
      localStorage.setItem(STORAGE_KEYS.COMPLETED_LESSONS, JSON.stringify(state.completedLessons));
    } catch {}
  }

  /* ================= الدروس والمختبرات التفاعلية ================= */

  function renderLessonSidebar() {
    const list = $("#lesson-nav-list");
    list.innerHTML = "";

    LESSONS.forEach((lesson, idx) => {
      const isCompleted = state.completedLessons.includes(lesson.id);
      const isActive = idx === state.activeLessonIndex;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `lesson-tab-btn${isActive ? " active" : ""}${isCompleted ? " completed" : ""}`;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(isActive));

      const numSpan = document.createElement("span");
      numSpan.className = "lesson-tab-num";
      numSpan.textContent = isCompleted ? "✓" : String(idx + 1);

      const meta = document.createElement("div");
      meta.className = "lesson-tab-meta";

      const title = document.createElement("span");
      title.className = "lesson-tab-title";
      title.textContent = lesson.title;

      const stateLabel = document.createElement("span");
      stateLabel.className = "lesson-tab-state";
      stateLabel.textContent = isCompleted ? "مكتمل" : lesson.duration;

      meta.append(title, stateLabel);
      btn.append(numSpan, meta);

      btn.addEventListener("click", () => {
        state.activeLessonIndex = idx;
        try {
          localStorage.setItem(STORAGE_KEYS.ACTIVE_LESSON, String(idx));
        } catch {}
        renderLessonSidebar();
        renderActiveLesson();
      });

      list.appendChild(btn);
    });
  }

  function renderActiveLesson() {
    const lesson = LESSONS[state.activeLessonIndex];
    const isCompleted = state.completedLessons.includes(lesson.id);

    $("#lesson-number-badge").textContent = `الدرس ${state.activeLessonIndex + 1} من ${LESSONS.length}`;
    $("#lesson-duration-badge").textContent = `المدة: ${lesson.duration}`;

    const statusBadge = $("#lesson-status-badge");
    statusBadge.textContent = isCompleted ? "تم الإتمام ✓" : "غير مكتمل";
    statusBadge.className = `badge-status ${isCompleted ? "done" : "pending"}`;

    const completeBtn = $("#toggle-complete-btn");
    completeBtn.classList.toggle("is-completed", isCompleted);
    $("#toggle-complete-icon").textContent = isCompleted ? "✓" : "○";
    $("#toggle-complete-text").textContent = isCompleted ? "تم إتمام الدرس" : "إتمام الدرس";

    $("#lesson-title").textContent = lesson.title;
    $("#lesson-summary").textContent = lesson.summary;

    const body = $("#lesson-body");
    body.innerHTML = "";

    lesson.blocks.forEach((block) => {
      const card = document.createElement("div");
      card.className = "lesson-block";

      const h3 = document.createElement("h3");
      h3.textContent = block.heading;
      card.appendChild(h3);

      block.paragraphs.forEach((pText) => {
        const p = document.createElement("p");
        p.textContent = pText;
        card.appendChild(p);
      });

      if (block.bullets && block.bullets.length) {
        const ul = document.createElement("ul");
        block.bullets.forEach((item) => {
          const li = document.createElement("li");
          li.textContent = item;
          ul.appendChild(li);
        });
        card.appendChild(ul);
      }

      body.appendChild(card);
    });

    const tip = document.createElement("div");
    tip.className = "tip-callout";
    tip.innerHTML = `<strong>ملاحظة عملية:</strong> `;
    tip.appendChild(document.createTextNode(lesson.tip));
    body.appendChild(tip);

    renderMiniLab(lesson.labType);

    $("#prev-lesson-btn").disabled = state.activeLessonIndex === 0;
    $("#next-lesson-btn").disabled = state.activeLessonIndex === LESSONS.length - 1;
    $("#lesson-step-indicator").textContent = `${state.activeLessonIndex + 1} / ${LESSONS.length}`;
  }

  function renderMiniLab(labType) {
    const container = $("#lesson-minilab");
    container.innerHTML = "";

    if (labType === "ipos") {
      const scenarios = {
        typing: {
          label: "كتابة رسالة نصية",
          input: "ضغط الحروف من لوحة المفاتيح",
          process: "المعالج يترجم الإشارات إلى حروف ثنائية ويرسمها",
          output: "ظهور النص فوراً على الشاشة",
          storage: "حفظ المستند على قرص SSD",
          note: "عندما تضغط حرف (أ)، تلتقط لوحة المفاتيح الإشارة كمدخل، ثم يفسرها المعالج ويضعها في الذاكرة ويعرضها على الشاشة في أجزاء من الألف من الثانية."
        },
        calc: {
          label: "حساب 25 × 4",
          input: "إدخال الأرقام وعلامة الضرب",
          process: "وحدة ALU داخل المعالج تنفذ الضرب الثنائي",
          output: "عرض النتيجة (100) في الآلة الحاسبة",
          storage: "بقاء النتيجة مؤقتاً في ذاكرة RAM",
          note: "العمليات الحسابية هي التخصص الأساسي لوحدة الحساب والمنطق (ALU) داخل المعالج، ولا تحتاج لحفظ دائم إلا إذا طلب المستخدم ذلك."
        },
        photo: {
          label: "حفظ صورة من الكاميرا",
          input: "استقبال الصورة عبر كابل USB أو كاميرا الويب",
          process: "ضغط الصورة بصيغة JPEG وتجهيز بياناتها",
          output: "معاينة الصورة بالألوان على الشاشة",
          storage: "كتابة ملف الصورة بشكل دائم على القرص",
          note: "تمر الصورة عبر مراحل الإدخال والمعالجة ثم تُعرض للمعاينة، وعند حفظها تنتقل إلى وحدة التخزين الدائم لتبقى بعد إغلاق الجهاز."
        },
        audio: {
          label: "تشغيل درس صوتي",
          input: "أمر التشغيل بالنقر عبر الفأرة",
          process: "فك ترميز ملف الصوت وتحويله لموجات",
          output: "إرسال الصوت عبر السماعات",
          storage: "قراءة الملف من القرص إلى الرام مؤقتاً",
          note: "حتى عند تشغيل ملف محفوظ مسبقاً، يتدخل الإدخال (نقرة الفأرة)، ثم تُقرأ البيانات من التخزين وتُعالج لتخرج كموجات صوتية."
        }
      };

      const active = scenarios[state.labState.iposScenario];

      container.innerHTML = `
        <div class="minilab-header">
          <h3><span class="badge-pill">مختبر 01</span> دورة عمل الحاسب (IPOS)</h3>
          <span class="badge-muted">اختر سيناريو للمحاكاة</span>
        </div>
        <p class="minilab-desc">اضغط على أي مهمة يومية لترى كيف تتوزع أدوار الإدخال والمعالجة والإخراج والتخزين لحظياً:</p>
        <div class="minilab-controls" id="lab-ipos-buttons"></div>
        <div class="lab-stage">
          <div class="ipos-pipeline">
            <div class="ipos-node highlight">
              <span class="ipos-node-icon">01</span>
              <span class="ipos-node-title">الإدخال (Input)</span>
              <span class="ipos-node-val">${active.input}</span>
            </div>
            <div class="ipos-node highlight">
              <span class="ipos-node-icon">02</span>
              <span class="ipos-node-title">المعالجة (Process)</span>
              <span class="ipos-node-val">${active.process}</span>
            </div>
            <div class="ipos-node highlight">
              <span class="ipos-node-icon">03</span>
              <span class="ipos-node-title">الإخراج (Output)</span>
              <span class="ipos-node-val">${active.output}</span>
            </div>
            <div class="ipos-node highlight">
              <span class="ipos-node-icon">04</span>
              <span class="ipos-node-title">التخزين (Storage)</span>
              <span class="ipos-node-val">${active.storage}</span>
            </div>
          </div>
          <div class="lab-feedback-box">
            <strong>التفسير التفاعلي (${active.label}):</strong>
            <span>${active.note}</span>
          </div>
        </div>
      `;

      const btnsHost = $("#lab-ipos-buttons");
      Object.entries(scenarios).forEach(([key, item]) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = `lab-btn${state.labState.iposScenario === key ? " active" : ""}`;
        b.textContent = item.label;
        b.addEventListener("click", () => {
          state.labState.iposScenario = key;
          renderMiniLab("ipos");
        });
        btnsHost.appendChild(b);
      });
      return;
    }

    if (labType === "motherboard") {
      const parts = {
        cpu: {
          title: "مقبس المعالج (CPU Socket)",
          role: "المكان المعدني الدقيق الذي يثبت فيه المعالج المركزي مع المبرد الحراري فوقه.",
          analogy: "مثل قمرة القيادة في الطائرة؛ كل الأوامر الحسابية تصدر منه.",
          flow: "يتواصل مباشرة بسرعة عالية مع شقوق RAM ومنافذ PCIe."
        },
        ram: {
          title: "شقوق الذاكرة (RAM Slots / DIMM)",
          role: "فتحات طولية تُركّب فيها شرائح الذاكرة العشوائية لتخزين البرامج الجارية مؤقتاً.",
          analogy: "تشبه مساحة الطاولة المفتوحة أمام العامل لإنجاز المهام بسرعة.",
          flow: "تتصل بالمعالج عبر قنوات مزدوجة (Dual Channel) لمضاعفة سرعة النقل."
        },
        chipset: {
          title: "شريحة التحكم (Chipset)",
          role: "المدير المساعد على اللوحة الأم الذي ينظم حركة البيانات بين المنافذ والأقراص والمعالج.",
          analogy: "مثل شرطي المرور عند التقاطعات الرئيسية داخل المدينة.",
          flow: "تربط منافذ USB والصوت والشبكة وأقراص SATA بالمعالج."
        },
        pcie: {
          title: "منفذ كرت الشاشة (PCIe x16)",
          role: "شق توسعة عالي السرعة مخصص لتركيب بطاقة الرسوميات المنفصلة (GPU).",
          analogy: "طريق سريع متعدد المسارات لنقل ملايين البكسلات للشاشة.",
          flow: "يتصل مباشرة بخطوط المعالج لتحقيق أقل تأخير في الألعاب والتصميم."
        },
        storage: {
          title: "منافذ التخزين (M.2 & SATA)",
          role: "تستقبل أقراص NVMe M.2 السريعة أو كابلات SATA لأقراص HDD/SSD.",
          analogy: "بوابة الخزنة والمستودع الدائم لجميع ملفاتك وبرامجك.",
          flow: "تحمّل نظام التشغيل والملفات إلى RAM عند تشغيل البرامج."
        },
        power: {
          title: "موصل الطاقة الرئيسي (ATX 24-Pin)",
          role: "يستقبل الطاقة الكهربائية المنظمة من مزود الطاقة (PSU) ويوزعها على اللوحة.",
          analogy: "شريان الكهرباء الرئيسي الذي يحيي كل القطع على اللوحة.",
          flow: "يمد اللوحة بجهود 12V و 5V و 3.3V المستقرة."
        }
      };

      const active = parts[state.labState.moboPart];

      container.innerHTML = `
        <div class="minilab-header">
          <h3><span class="badge-pill">مختبر 02</span> مستكشف اللوحة الأم التفاعلي</h3>
          <span class="badge-muted">اضغط على أي قطعة للفحص</span>
        </div>
        <p class="minilab-desc">تخيّل أنك تفتح صندوق الحاسب؛ انقر على أي جزء في اللوحة الأم لمعرفة وظيفته واتصاله:</p>
        <div class="lab-stage">
          <div class="mobo-board" id="lab-mobo-grid"></div>
          <div class="lab-feedback-box">
            <strong>${active.title}</strong>
            <p style="margin: 4px 0;"><strong>الدور التقني:</strong> ${active.role}</p>
            <p style="margin: 4px 0;"><strong>تشبيه مبسّط:</strong> ${active.analogy}</p>
            <p style="margin: 0;"><strong>مسار الاتصال:</strong> ${active.flow}</p>
          </div>
        </div>
      `;

      const grid = $("#lab-mobo-grid");
      Object.entries(parts).forEach(([key, item]) => {
        const slot = document.createElement("button");
        slot.type = "button";
        slot.className = `mobo-slot${state.labState.moboPart === key ? " active" : ""}`;
        slot.textContent = item.title;
        slot.addEventListener("click", () => {
          state.labState.moboPart = key;
          renderMiniLab("motherboard");
        });
        grid.appendChild(slot);
      });
      return;
    }

    if (labType === "storage") {
      const scenarios = {
        tabs: {
          label: "فتح 20 تبويب متصفح + برنامج محادثة",
          target: "الترقية المطلوبة: زيادة الذاكرة العشوائية (RAM)",
          detail: "كل تبويب مفتوح يحجز مساحة في RAM. إذا كانت الذاكرة 4GB مثلاً فستمتلئ ويبدأ الجهاز في التقطيع؛ الترقية إلى 16GB تحل المشكلة فوراً.",
          bars: { hdd: 12, sata: 42, nvme: 88, ram: 100 }
        },
        boot: {
          label: "الجهاز يستغرق دقيقتين لإقلاع الويندوز",
          target: "الترقية المطلوبة: الانتقال من HDD إلى SSD / NVMe",
          detail: "القرص الميكانيكي HDD بطيء في قراءة آلاف ملفات النظام الصغيرة. تركيب SSD أو NVMe يختصر وقت الإقلاع إلى نحو 10–15 ثانية!",
          bars: { hdd: 10, sata: 48, nvme: 95, ram: 100 }
        },
        archive: {
          label: "تخزين أرشيف ضخم من الفيديوهات والصور (2TB)",
          target: "الحل الاقتصادي: قرص HDD بسعة كبيرة للتخزين الثانوي",
          detail: "لتخزين الملفات الضخمة غير المستخدمة يومياً (أفلام، نسخ احتياطية)، يظل قرص HDD خياراً موفراً بجانب قرص SSD الأساسي للنظام.",
          bars: { hdd: 20, sata: 50, nvme: 90, ram: 100 }
        },
        editing: {
          label: "مونتاج فيديو 4K ونقل ملفات بمئات الجيجابايت",
          target: "الحل المثالي: قرص NVMe M.2 + ذاكرة 32GB RAM",
          detail: "ملفات الفيديو الخام تحتاج سرعات قراءة وكتابة عالية جداً لا يوفرها إلا NVMe، مع سعة RAM كبيرة لمعاينة المشاهد بسلاسة.",
          bars: { hdd: 8, sata: 40, nvme: 96, ram: 100 }
        }
      };

      const active = scenarios[state.labState.storageScenario];

      container.innerHTML = `
        <div class="minilab-header">
          <h3><span class="badge-pill">مختبر 03</span> تشخيص الذاكرة والتخزين</h3>
          <span class="badge-muted">اختر حالة عملية</span>
        </div>
        <p class="minilab-desc">جرّب السيناريوهات التالية لتكتشف متى نحتاج ترقية RAM ومتى نحتاج ترقية القرص الصلب مع مقارنة السرعات:</p>
        <div class="minilab-controls" id="lab-storage-btns"></div>
        <div class="lab-stage">
          <div class="speed-bars">
            <div class="speed-row">
              <div class="speed-row-head"><span>القرص التقليدي HDD</span><span>~120 MB/s</span></div>
              <div class="speed-track"><div class="speed-fill" style="width:${active.bars.hdd}%"></div></div>
            </div>
            <div class="speed-row">
              <div class="speed-row-head"><span>قرص SATA SSD</span><span>~550 MB/s</span></div>
              <div class="speed-track"><div class="speed-fill" style="width:${active.bars.sata}%"></div></div>
            </div>
            <div class="speed-row">
              <div class="speed-row-head"><span>قرص NVMe M.2</span><span>~3500+ MB/s</span></div>
              <div class="speed-track"><div class="speed-fill" style="width:${active.bars.nvme}%"></div></div>
            </div>
            <div class="speed-row">
              <div class="speed-row-head"><span>الذاكرة العشوائية RAM (مؤقتة)</span><span>~25,000+ MB/s</span></div>
              <div class="speed-track"><div class="speed-fill" style="width:${active.bars.ram}%"></div></div>
            </div>
          </div>
          <div class="lab-feedback-box">
            <strong>${active.target}</strong>
            <span>${active.detail}</span>
          </div>
        </div>
      `;

      const btnsHost = $("#lab-storage-btns");
      Object.entries(scenarios).forEach(([key, item]) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = `lab-btn${state.labState.storageScenario === key ? " active" : ""}`;
        b.textContent = item.label;
        b.addEventListener("click", () => {
          state.labState.storageScenario = key;
          renderMiniLab("storage");
        });
        btnsHost.appendChild(b);
      });
      return;
    }

    if (labType === "ports") {
      const ports = {
        usbc: {
          code: "TYPE-C",
          name: "USB-C",
          subtitle: "متعدد الاستخدامات",
          devices: "الهواتف الحديثة، اللابتوب، شاشات العرض، الأقراص المحمولة",
          detail: "يتميز بشكل بيضاوي قابل للتركيب من أي جهة. يدعم في إصداراته الحديثة نقل البيانات بسرعة عالية والشحن السريع وإخراج الفيديو."
        },
        usba: {
          code: "USB 3.0",
          name: "USB-A (3.0)",
          subtitle: "المنفذ القياسي",
          devices: "الفأرة، لوحة المفاتيح، الفلاش ميموري، الطابعات",
          detail: "المنفذ المستطيل التقليدي؛ غالباً يكون باللون الأزرق في إصدار USB 3.0 السريع، بينما الإصدار الأقدم 2.0 يكون أسود."
        },
        hdmi: {
          code: "HDMI",
          name: "HDMI",
          subtitle: "صوت وصورة رقمية",
          devices: "شاشات الحاسب، التلفاز، أجهزة العرض (البروجكتور)",
          detail: "ينقل إشارة الفيديو عالية الدقة مع الصوت في كابل واحد، وهو الأشهر لربط الحاسب بالتلفاز أو الشاشات المكتبية."
        },
        dp: {
          code: "DP",
          name: "DisplayPort",
          subtitle: "شاشات الاحتراف والألعاب",
          devices: "شاشات الألعاب 144Hz+، بطاقات الرسوميات المنفصلة",
          detail: "يوفر نطاقاً ترددياً عالياً يدعم معدلات تحديث مرتفعة ودقة 4K/8K مع قفل تثبيت ميكانيكي في بعض الكابلات."
        },
        rj45: {
          code: "LAN",
          name: "RJ-45 (Ethernet)",
          subtitle: "الشبكة السلكية",
          devices: "الراوتر، المودم، الموزعات الشبكية (Switches)",
          detail: "يمنحك اتصال إنترنت سلكياً مستقراً بأقل زمن استجابة (Ping) مقارنة بالواي فاي، وهو مثالي للاجتماعات والألعاب والملفات الكبيرة."
        },
        jack: {
          code: "3.5MM",
          name: "3.5mm Audio Jack",
          subtitle: "منفذ الصوت التناظري",
          devices: "سماعات الرأس السلكية، الميكروفونات، مكبرات الصوت",
          detail: "منفذ دائري قياسي لنقل الصوت؛ في اللابتوب غالباً يكون مشتركاً للسماعة والميكروفون، وفي المكتبي قد ينفصلان باللونين الأخضر والوردي."
        }
      };

      const active = ports[state.labState.portItem];

      container.innerHTML = `
        <div class="minilab-header">
          <h3><span class="badge-pill">مختبر 04</span> مستكشف المنافذ والأجهزة</h3>
          <span class="badge-muted">اختر منفذاً للفحص</span>
        </div>
        <p class="minilab-desc">اضغط على أي منفذ لتتعرف على شكله، الأجهزة المتوافقة معه، ومتى تستخدمه:</p>
        <div class="lab-stage">
          <div class="ports-grid" id="lab-ports-grid"></div>
          <div class="lab-feedback-box">
            <strong>${active.name} — ${active.subtitle}</strong>
            <p style="margin: 4px 0;"><strong>الأجهزة المتصلة به:</strong> ${active.devices}</p>
            <p style="margin: 0;"><strong>الشرح العملي:</strong> ${active.detail}</p>
          </div>
        </div>
      `;

      const grid = $("#lab-ports-grid");
      Object.entries(ports).forEach(([key, item]) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `port-card-btn${state.labState.portItem === key ? " active" : ""}`;
        btn.innerHTML = `<span class="port-code-badge">${item.code}</span><div><strong>${item.name}</strong></div><div style="font-size:0.78em;color:var(--text-muted)">${item.subtitle}</div>`;
        btn.addEventListener("click", () => {
          state.labState.portItem = key;
          renderMiniLab("ports");
        });
        grid.appendChild(btn);
      });
    }
  }

  /* ================= قاموس المصطلحات والبحث المباشر ================= */

  function renderGlossary(highlightTerm = "") {
    const grid = $("#glossary-grid");
    const emptyMsg = $("#glossary-empty");
    const q = state.searchQuery.trim().toLowerCase();

    const filtered = GLOSSARY_TERMS.filter((item) => {
      const catOk = state.glossaryCategory === "all" || item.category === state.glossaryCategory;
      const searchOk =
        !q ||
        item.term.toLowerCase().includes(q) ||
        item.def.toLowerCase().includes(q) ||
        item.catLabel.toLowerCase().includes(q);
      return catOk && searchOk;
    });

    grid.innerHTML = "";
    emptyMsg.classList.toggle("hidden", filtered.length > 0);

    filtered.forEach((item) => {
      const card = document.createElement("div");
      card.className = `glossary-card${highlightTerm === item.term ? " pulse-highlight" : ""}`;

      const cat = document.createElement("span");
      cat.className = "glossary-cat";
      cat.textContent = item.catLabel;

      const title = document.createElement("h3");
      title.className = "glossary-term";
      title.textContent = item.term;

      const def = document.createElement("p");
      def.className = "glossary-def";
      def.textContent = item.def;

      card.append(cat, title, def);
      grid.appendChild(card);
    });
  }

  function renderLiveSearchDropdown() {
    const dropdown = $("#search-results-dropdown");
    const clearBtn = $("#clear-search-btn");
    const q = state.searchQuery.trim().toLowerCase();

    clearBtn.classList.toggle("hidden", q.length === 0);

    if (!q) {
      dropdown.classList.add("hidden");
      dropdown.innerHTML = "";
      return;
    }

    const lessonMatches = LESSONS.map((lesson, idx) => ({ lesson, idx })).filter(({ lesson }) => {
      const blocksText = lesson.blocks
        .map((b) => `${b.heading} ${b.paragraphs.join(" ")} ${(b.bullets || []).join(" ")}`)
        .join(" ");
      const text = `${lesson.title} ${lesson.summary} ${blocksText} ${lesson.tip}`.toLowerCase();
      return text.includes(q);
    });

    const termMatches = GLOSSARY_TERMS.filter(
      (item) => item.term.toLowerCase().includes(q) || item.def.toLowerCase().includes(q)
    );

    dropdown.innerHTML = "";

    if (lessonMatches.length === 0 && termMatches.length === 0) {
      const empty = document.createElement("div");
      empty.className = "search-no-results";
      empty.textContent = "لم يتم العثور على دروس أو مصطلحات مطابقة.";
      dropdown.appendChild(empty);
      dropdown.classList.remove("hidden");
      return;
    }

    lessonMatches.forEach(({ lesson, idx }) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "search-result-item";
      btn.innerHTML = `<span class="search-result-type">درس تفاعلي (${idx + 1})</span>`;

      const t = document.createElement("span");
      t.className = "search-result-title";
      t.textContent = lesson.title;

      const s = document.createElement("span");
      s.className = "search-result-snippet";
      s.textContent = lesson.summary.slice(0, 85) + "...";

      btn.append(t, s);
      btn.addEventListener("click", () => {
        state.activeLessonIndex = idx;
        renderLessonSidebar();
        renderActiveLesson();
        dropdown.classList.add("hidden");
        $("#lessons-section").scrollIntoView({ behavior: "smooth" });
      });
      dropdown.appendChild(btn);
    });

    termMatches.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "search-result-item";
      btn.innerHTML = `<span class="search-result-type">مصطلح في القاموس</span>`;

      const t = document.createElement("span");
      t.className = "search-result-title";
      t.textContent = item.term;

      const s = document.createElement("span");
      s.className = "search-result-snippet";
      s.textContent = item.def;

      btn.append(t, s);
      btn.addEventListener("click", () => {
        state.glossaryCategory = "all";
        $$(".filter-chip").forEach((c) => c.classList.toggle("active", c.dataset.category === "all"));
        renderGlossary(item.term);
        dropdown.classList.add("hidden");
        $("#glossary-section").scrollIntoView({ behavior: "smooth" });
      });
      dropdown.appendChild(btn);
    });

    dropdown.classList.remove("hidden");
  }

  /* ================= بطاقات المفاهيم ثلاثية الأبعاد ================= */

  function renderFlashcards() {
    const grid = $("#flashcards-grid");
    grid.innerHTML = "";

    state.flashcards.forEach((cardData) => {
      const cardBtn = document.createElement("button");
      cardBtn.type = "button";
      cardBtn.className = `flashcard${state.flippedIds.has(cardData.id) ? " is-flipped" : ""}`;
      cardBtn.setAttribute("aria-label", `بطاقة مفهوم: ${cardData.term} — اضغط للقلب`);

      cardBtn.innerHTML = `
        <div class="flashcard-inner">
          <div class="flashcard-face flashcard-front">
            <span class="flashcard-tag">${cardData.tag}</span>
            <div class="flashcard-term">${cardData.term}</div>
            <span class="flashcard-hint">اضغط لقلب البطاقة ↻</span>
          </div>
          <div class="flashcard-face flashcard-back">
            <span class="flashcard-back-title">${cardData.backTitle}</span>
            <p class="flashcard-back-desc">${cardData.desc}</p>
            <span class="flashcard-back-example">${cardData.example}</span>
          </div>
        </div>
      `;

      cardBtn.addEventListener("click", () => {
        if (state.flippedIds.has(cardData.id)) {
          state.flippedIds.delete(cardData.id);
        } else {
          state.flippedIds.add(cardData.id);
        }
        cardBtn.classList.toggle("is-flipped");
      });

      grid.appendChild(cardBtn);
    });
  }

  function shuffleFlashcards() {
    const arr = [...state.flashcards];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    state.flashcards = arr;
    state.flippedIds.clear();
    renderFlashcards();
    showToast("تم خلط بطاقات المفاهيم بترتيب جديد!", "success");
  }

  /* ================= الاختبار التفاعلي ================= */

  function renderQuiz() {
    const list = $("#quiz-questions-list");
    list.innerHTML = "";

    const answeredCount = Object.keys(state.quizAnswers).length;
    $("#quiz-progress-badge").textContent = `تمت الإجابة: ${answeredCount} / ${QUIZ_QUESTIONS.length}`;

    QUIZ_QUESTIONS.forEach((q) => {
      const card = document.createElement("div");
      card.className = "quiz-question-card";

      const title = document.createElement("p");
      title.className = "quiz-q-title";
      title.textContent = q.question;
      card.appendChild(title);

      const optionsDiv = document.createElement("div");
      optionsDiv.className = "quiz-options";

      const chosenIndex = state.quizAnswers[q.id];
      const hasAnswered = chosenIndex !== undefined;

      q.options.forEach((optText, optIdx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "quiz-option-btn";
        btn.textContent = optText;
        btn.disabled = hasAnswered;

        if (hasAnswered) {
          if (optIdx === q.correctIndex) {
            btn.classList.add("correct");
          } else if (optIdx === chosenIndex) {
            btn.classList.add("wrong");
          }
        }

        btn.addEventListener("click", () => {
          state.quizAnswers[q.id] = optIdx;
          renderQuiz();
        });

        optionsDiv.appendChild(btn);
      });

      card.appendChild(optionsDiv);

      if (hasAnswered) {
        const isCorrect = chosenIndex === q.correctIndex;
        const exp = document.createElement("div");
        exp.className = `quiz-explanation ${isCorrect ? "is-correct" : "is-wrong"}`;
        exp.textContent = `${isCorrect ? "✓ إجابة صحيحة! " : "✗ إجابة غير دقيقة. "}${q.explanation}`;
        card.appendChild(exp);
      }

      list.appendChild(card);
    });

    const summary = $("#quiz-summary-card");
    if (answeredCount === QUIZ_QUESTIONS.length) {
      let correctCount = 0;
      QUIZ_QUESTIONS.forEach((q) => {
        if (state.quizAnswers[q.id] === q.correctIndex) correctCount++;
      });

      const pct = Math.round((correctCount / QUIZ_QUESTIONS.length) * 100);
      $("#quiz-score-circle").textContent = `${pct}%`;
      $("#quiz-result-title").textContent = `حصلت على ${correctCount} من ${QUIZ_QUESTIONS.length}`;

      let msg = "راجع الدروس وبطاقات المفاهيم ثم أعد المحاولة.";
      if (pct >= 85) {
        msg = "نتيجة ممتازة، استيعاب واضح لأساسيات الحاسب والهاردوير.";
      } else if (pct >= 60) {
        msg = "أداء جيد، يمكنك مراجعة التفسيرات أعلاه للوصول للدرجة الكاملة.";
      }
      $("#quiz-result-message").textContent = msg;
      summary.classList.remove("hidden");

      if (state.bestQuizScore === null || pct > state.bestQuizScore) {
        state.bestQuizScore = pct;
        try {
          localStorage.setItem(STORAGE_KEYS.BEST_QUIZ_SCORE, String(pct));
        } catch {}
        updateDashboard();
      }
    } else {
      summary.classList.add("hidden");
    }
  }

  function retakeQuiz() {
    state.quizAnswers = {};
    renderQuiz();
    showToast("تمت إعادة الاختبار، بالتوفيق!", "info");
  }

  /* ================= دفتر الملاحظات والشهادة ================= */

  function saveNote(silent = false) {
    const text = $("#student-notepad").value;
    try {
      localStorage.setItem(STORAGE_KEYS.STUDENT_NOTE, text);
    } catch {}
    const now = new Date().toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" });
    $("#note-status-text").textContent = text.trim() ? `تم الحفظ الساعة ${now}` : "الملاحظات فارغة";
    if (!silent) {
      showToast("تم حفظ ملاحظاتك محلياً بنجاح.", "success");
    }
  }

  function downloadNotesAsTxt() {
    const text = $("#student-notepad").value.trim();
    if (!text) {
      showToast("دفتر الملاحظات فارغ! اكتب بعض الملاحظات أولاً.", "warning");
      return;
    }
    const header = "=== ملاحظات مسار Z1ad: أساسيات الحاسب ومكونات الهاردوير ===\r\n\r\n";
    const blob = new Blob(["\uFEFF" + header + text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Z1ad-hardware-notes.txt";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast("بدأ تحميل ملف الملاحظات (.txt).", "success");
  }

  function openCertificateModal() {
    if (state.completedLessons.length < LESSONS.length) {
      const remaining = LESSONS.length - state.completedLessons.length;
      showToast(`أكمل جميع الدروس الأربعة أولاً (متبقي ${remaining}) لاستخراج الشهادة.`, "warning");
      $("#lessons-section").scrollIntoView({ behavior: "smooth" });
      return;
    }

    const today = new Date().toLocaleDateString("ar-EG", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
    $("#cert-date").textContent = today;
    const randomCode = `Z1AD-${new Date().getFullYear()}-${String(Math.floor(100 + Math.random() * 900))}`;
    $("#cert-code").textContent = randomCode;

    const currentName = $("#student-name-input").value.trim();
    $("#cert-student-name").textContent = currentName || "متدرب Z1ad";

    $("#certificate-modal").classList.remove("hidden");
  }

  /* ================= ربط الأحداث ================= */

  function bindEvents() {
    // الوضع الليلي والنهاري
    $("#theme-toggle-btn").addEventListener("click", () => {
      state.theme = state.theme === "light" ? "dark" : "light";
      applyTheme();
    });

    // حجم الخط
    $("#font-increase-btn").addEventListener("click", () => {
      if (state.fontScale < 1.35) {
        state.fontScale += 0.05;
        applyFontScale();
      }
    });

    $("#font-decrease-btn").addEventListener("click", () => {
      if (state.fontScale > 0.85) {
        state.fontScale -= 0.05;
        applyFontScale();
      }
    });

    // البحث المباشر
    $("#live-search-input").addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderGlossary();
      renderLiveSearchDropdown();
    });

    $("#clear-search-btn").addEventListener("click", () => {
      state.searchQuery = "";
      $("#live-search-input").value = "";
      renderGlossary();
      renderLiveSearchDropdown();
      $("#live-search-input").focus();
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".search-wrapper")) {
        $("#search-results-dropdown").classList.add("hidden");
      }
    });

    // مؤقت المذاكرة
    $("#timer-start-btn").addEventListener("click", startTimer);
    $("#timer-pause-btn").addEventListener("click", pauseTimer);
    $("#timer-reset-btn").addEventListener("click", () => resetTimer());

    $$(".preset-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        $$(".preset-chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        const mins = parseInt(chip.dataset.minutes, 10) || 25;
        resetTimer(mins);
      });
    });

    // إتمام الدرس والتنقل
    $("#toggle-complete-btn").addEventListener("click", () => {
      const lesson = LESSONS[state.activeLessonIndex];
      const exists = state.completedLessons.includes(lesson.id);

      if (exists) {
        state.completedLessons = state.completedLessons.filter((id) => id !== lesson.id);
        showToast("تم إلغاء تحديد الدرس كمكتمل.", "info");
      } else {
        state.completedLessons.push(lesson.id);
        const allDone = state.completedLessons.length === LESSONS.length;
        showToast(
          allDone
            ? "اكتملت جميع الدروس الأربعة؛ يمكنك الآن استخراج شهادتك."
            : `تم إتمام «${lesson.title}».`,
          "success"
        );
      }

      saveCompletedLessons();
      updateDashboard();
      renderLessonSidebar();
      renderActiveLesson();
    });

    $("#prev-lesson-btn").addEventListener("click", () => {
      if (state.activeLessonIndex > 0) {
        state.activeLessonIndex -= 1;
        try {
          localStorage.setItem(STORAGE_KEYS.ACTIVE_LESSON, String(state.activeLessonIndex));
        } catch {}
        renderLessonSidebar();
        renderActiveLesson();
      }
    });

    $("#next-lesson-btn").addEventListener("click", () => {
      if (state.activeLessonIndex < LESSONS.length - 1) {
        state.activeLessonIndex += 1;
        try {
          localStorage.setItem(STORAGE_KEYS.ACTIVE_LESSON, String(state.activeLessonIndex));
        } catch {}
        renderLessonSidebar();
        renderActiveLesson();
      }
    });

    // إعادة ضبط التقدم
    $("#reset-progress-btn").addEventListener("click", () => {
      openConfirmModal(
        "إعادة ضبط التقدم",
        "هل أنت متأكد من تصفير الدروس المكتملة وأفضل نتيجة اختبار؟ لن يتم حذف ملاحظاتك.",
        () => {
          state.completedLessons = [];
          state.bestQuizScore = null;
          state.quizAnswers = {};
          try {
            localStorage.removeItem(STORAGE_KEYS.COMPLETED_LESSONS);
            localStorage.removeItem(STORAGE_KEYS.BEST_QUIZ_SCORE);
          } catch {}
          updateDashboard();
          renderLessonSidebar();
          renderActiveLesson();
          renderQuiz();
          showToast("تمت إعادة ضبط التقدم بنجاح.", "info");
        }
      );
    });

    // تصنيف القاموس
    $$(".filter-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        $$(".filter-chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        state.glossaryCategory = chip.dataset.category;
        renderGlossary();
      });
    });

    // بطاقات المفاهيم
    $("#shuffle-cards-btn").addEventListener("click", shuffleFlashcards);
    $("#reset-flips-btn").addEventListener("click", () => {
      state.flippedIds.clear();
      renderFlashcards();
    });

    // الاختبار
    $("#retake-quiz-btn").addEventListener("click", retakeQuiz);
    $("#summary-retake-btn").addEventListener("click", retakeQuiz);

    // دفتر الملاحظات
    $("#student-notepad").addEventListener("input", () => {
      $("#note-status-text").textContent = "تغييرات غير محفوظة — اضغط حفظ الملاحظة";
    });
    $("#save-note-btn").addEventListener("click", () => saveNote(false));
    $("#download-note-btn").addEventListener("click", downloadNotesAsTxt);
    $("#clear-note-btn").addEventListener("click", () => {
      if (!$("#student-notepad").value.trim()) {
        showToast("دفتر الملاحظات فارغ بالفعل.", "info");
        return;
      }
      openConfirmModal(
        "مسح الملاحظات",
        "هل تريد مسح جميع الملاحظات المكتوبة حالياً؟",
        () => {
          $("#student-notepad").value = "";
          saveNote(true);
          showToast("تم مسح الملاحظات.", "info");
        }
      );
    });

    // الشهادة
    $("#generate-cert-btn").addEventListener("click", openCertificateModal);
    $("#close-cert-modal-btn").addEventListener("click", () => {
      $("#certificate-modal").classList.add("hidden");
    });

    $("#certificate-modal").addEventListener("click", (e) => {
      if (e.target === $("#certificate-modal")) {
        $("#certificate-modal").classList.add("hidden");
      }
    });

    $("#student-name-input").addEventListener("input", (e) => {
      const val = e.target.value;
      $("#cert-student-name").textContent = val.trim() || "متدرب Z1ad";
      try {
        localStorage.setItem(STORAGE_KEYS.STUDENT_NAME, val);
      } catch {}
    });

    $("#print-cert-btn").addEventListener("click", () => {
      window.print();
    });

    // تمييز رابط التنقل النشط
    $$(".nav-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        $$(".nav-pill").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
      });
    });

    // إغلاق النوافذ عبر مفتاح Escape
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        $("#certificate-modal").classList.add("hidden");
        $("#confirm-modal").classList.add("hidden");
        $("#search-results-dropdown").classList.add("hidden");
      }
    });
  }

  /* ================= التشغيل الأولي ================= */

  function init() {
    loadPersistedState();
    applyTheme();
    applyFontScale();
    renderTimer();
    updateDashboard();
    renderLessonSidebar();
    renderActiveLesson();
    renderGlossary();
    renderFlashcards();
    renderQuiz();
    bindEvents();
  }

  init();
})();
