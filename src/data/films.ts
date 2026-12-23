export type Lang = 'en' | 'ar';

export interface FilmScene {
  time: string;
  ost: string;
  vis: string;
  vo: string;
}

/** Exact client Blueprint Annex A1–A5 scripts (pp. 38–41). */
export const FILMS_DATA: Record<Lang, Record<number, FilmScene[]>> = {
  en: {
    1: [
      {
        time: '0:00–0:05',
        ost: 'How was your last consultant chosen?',
        vis: 'Black screen; a single question types out.',
        vo: '"How was your last consultant chosen?"',
      },
      {
        time: '0:05–0:15',
        ost: 'A referral. A CV. One meeting.',
        vis: 'Quick cuts: a referral handshake, a polished CV, a coffee meeting; a red warning outline pulses around them.',
        vo: '"For most organizations, it\'s a referral, a polished CV and one good meeting. That\'s a lot of trust on very little evidence."',
      },
      {
        time: '0:15–0:25',
        ost: 'Evaluated before you meet them',
        vis: 'Founder at a desk, modern office, city view behind.',
        vo: '"We built OptimIQ Consultus to change that. Every Consultant, Strategic Advisor and Project Manager is evaluated before a client ever sees their profile."',
      },
      {
        time: '0:25–0:38',
        ost: 'Knowledge · Behavior · Judgment',
        vis: 'Three icons animate in: Knowledge, Behavior, Judgment; a stamp reads "Reviewed".',
        vo: '"We check what they know, how they work with clients and how they judge under pressure. Then experienced people make the final call."',
      },
      {
        time: '0:38–0:48',
        ost: 'Local insight + global expertise',
        vis: 'Team graphic: one lead at the top, local consultants left, an international specialist right.',
        vo: '"And we build teams that combine local insight with international expertise, so you pay for the skills you need, not a full international team."',
      },
      {
        time: '0:48–0:55',
        ost: 'Find your path',
        vis: 'Three doors open in turn: Organizations, Consultants, Firms.',
        vo: '"Whether you need expertise, offer it or lead a consulting firm, there\'s a place for you here."',
      },
      {
        time: '0:55–1:00',
        ost: 'Proof Before Promises. · optimiqconsultus.com',
        vis: 'End card.',
        vo: '"OptimIQ Consultus. Proof before promises."',
      },
    ],
    2: [
      {
        time: '0:00–0:06',
        ost: '90 days. No spare capacity.',
        vis: 'A Saudi head of strategy at her desk; the calendar shows a board meeting circled.',
        vo: '"Your board wants a market-entry plan in 90 days. Your team is already at capacity."',
      },
      {
        time: '0:06–0:16',
        ost: 'Too expensive. Too uncertain.',
        vis: 'Split screen: a global firm\'s proposal with a climbing price counter; a freelance site with endless scrolling CVs.',
        vo: '"A global firm means a global price tag. An online marketplace means hundreds of CVs and no way to tell who can deliver."',
      },
      {
        time: '0:16–0:26',
        ost: 'Start with your problem',
        vis: 'She types a few lines into the OptimIQ requirement form and presses Share.',
        vo: '"With OptimIQ, you start with your problem, not a pile of résumés. Share your requirement in about two minutes."',
      },
      {
        time: '0:26–0:40',
        ost: 'Pre-evaluated shortlist',
        vis: 'Three profile cards slide in, each with a seal; one expands to show Knowledge, Behavior, Judgment, Client-confirmed results.',
        vo: '"You receive a shortlist of professionals already evaluated: their knowledge, how they work with clients, and results confirmed by past clients."',
      },
      {
        time: '0:40–0:52',
        ost: 'One accountable lead',
        vis: 'A team builds on screen: a Strategic Advisor at the top, two local consultants, one international specialist joining by video.',
        vo: '"Need several kinds of expertise? One senior Advisor or Project Manager can lead the whole engagement, bringing in international specialists only where needed."',
      },
      {
        time: '0:52–1:02',
        ost: 'Your terms. Agreed upfront.',
        vis: 'Icons: Project · Retainer · Success fee; then Remote · On-site · Hybrid.',
        vo: '"Choose project-based, retainer or success-fee terms, and remote, on-site or hybrid delivery, all agreed upfront."',
      },
      {
        time: '1:02–1:10',
        ost: 'Global expertise. Local fluency.',
        vis: 'She presents to the board; nods around the table.',
        vo: '"Global expertise, local fluency, one accountable lead."',
      },
      {
        time: '1:10–1:15',
        ost: 'Share Your Requirement · optimiqconsultus.com',
        vis: 'End card.',
        vo: '"Share your requirement today."',
      },
    ],
    3: [
      {
        time: '0:00–0:08',
        ost: 'Great work. Still overlooked?',
        vis: 'A senior consultant late at night updating a CV; laptop glow.',
        vo: '"You\'ve led transformations, fixed operations and delivered real results. So why does the next mandate still come down to who you know?"',
      },
      {
        time: '0:08–0:17',
        ost: 'Logo over substance',
        vis: 'Email notification: "We\'ve decided to proceed with a larger firm."',
        vo: '"Too often, a famous employer\'s name outweighs the work itself."',
      },
      {
        time: '0:17–0:30',
        ost: 'One standard for everyone',
        vis: 'Three people (global firm, boutique, independent) walk toward one gateway labelled Gold Standard.',
        vo: '"OptimIQ evaluates everyone against the same standard, whether you come from a global firm, a boutique practice or an independent career. Your completed work counts most."',
      },
      {
        time: '0:30–0:45',
        ost: '5 clear steps',
        vis: 'Five-step path animates: Register → Profile → Interview → Review → Result.',
        vo: '"Register in two minutes, build your profile at your own pace, have a short conversation with us and get reviewed by experienced people. Then you see your standing."',
      },
      {
        time: '0:45–0:57',
        ost: 'Mandates that find you',
        vis: 'A badge appears on a profile; a phone shows "New mandate matched – Riyadh".',
        vo: '"Your verified standing supports your rate and connects you to engagements across the GCC, Europe and Asia-Pacific, some never advertised publicly."',
      },
      {
        time: '0:57–1:08',
        ost: 'Flexible. Coordinated.',
        vis: 'Video call with a mixed local–international team; then at home, a calendar showing free days.',
        vo: '"Work project-based, on retainer or for a success fee, in well-coordinated teams, with less travel and more control over your time."',
      },
      {
        time: '1:08–1:15',
        ost: 'Apply in 2 Minutes · optimiqconsultus.com',
        vis: 'End card.',
        vo: '"Let your work speak. Apply today."',
      },
    ],
    4: [
      {
        time: '0:00–0:08',
        ost: 'Better work. Lost bid.',
        vis: 'Partners of a boutique firm reading an email: "Unsuccessful bid".',
        vo: '"Your team out-delivers bigger names. But on the shortlist, the bigger logo often wins."',
      },
      {
        time: '0:08–0:18',
        ost: 'Too big for your bench?',
        vis: 'A large mandate arrives; the firm\'s team grid shows empty seats.',
        vo: '"And when a mandate is bigger than your bench, you\'re forced to say no."',
      },
      {
        time: '0:18–0:32',
        ost: 'Merit over marketing',
        vis: 'Presenter on camera; certification seals stamp onto the firm\'s practitioner cards.',
        vo: '"OptimIQ independently certifies your practitioners to the Gold Standard, so clients see proof of capability, not just a brand."',
      },
      {
        time: '0:32–0:44',
        ost: 'Pre-qualified mandates + bench on demand',
        vis: 'The firm card connects to three mandate cards; empty seats fill with verified OptimIQ profile tiles.',
        vo: '"We match certified practitioners to selected mandates, and when a project outgrows your team, you draw on our verified Consultants, Advisors and Project Managers."',
      },
      {
        time: '0:44–0:56',
        ost: 'Grow tier by tier',
        vis: 'Four tier badges light up in turn: Provisional → Approved → Premier → Strategic Partner.',
        vo: '"Certify your firm as a whole and move up through four tiers toward larger, multi-year programs."',
      },
      {
        time: '0:56–1:06',
        ost: 'Your brand stays yours',
        vis: 'The firm\'s own logo stays prominent on a client presentation.',
        vo: '"And through it all, you keep your brand, your clients and your way of working."',
      },
      {
        time: '1:06–1:15',
        ost: 'Register Your Firm · optimiqconsultus.com',
        vis: 'End card.',
        vo: '"Compete on merit. Register your firm today."',
      },
    ],
    5: [
      {
        time: '0:00–0:06',
        ost: 'OptimIQ Certified',
        vis: 'Fine lines draw themselves into the OptimIQ Certified seal.',
        vo: '"What does it take to become OptimIQ Certified?"',
      },
      {
        time: '0:06–0:18',
        ost: 'Knowledge · Behavior · Stakeholders · Outcomes',
        vis: 'The seal splits into four quadrants, each with an icon.',
        vo: '"We examine four things: real domain knowledge, behavior under pressure, how you navigate stakeholders and whether you own the outcome."',
      },
      {
        time: '0:18–0:42',
        ost: '1 Fit · 2 Work · 3 Impact · 4 Standing',
        vis: 'A path with four milestones; a profile card travels along it, collecting a tick at each.',
        vo: '"It\'s earned in four stages. Prove your fit. Show your work with real case evidence. We confirm the impact directly with past clients. Then a review panel confirms your standing."',
      },
      {
        time: '0:42–0:55',
        ost: 'Associate → Principal',
        vis: 'Four ascending steps; the card climbs as delivered work accrues.',
        vo: '"Your level grows as you deliver, from Associate to Professional, Senior Practitioner and Principal Practitioner."',
      },
      {
        time: '0:55–1:05',
        ost: 'Earned. Then maintained.',
        vis: 'A circular renewal arrow around the seal, client feedback feeding in.',
        vo: '"It\'s never a one-time badge. Your standing is reviewed over time through client feedback and continued work."',
      },
      {
        time: '1:05–1:15',
        ost: 'Begin Your Certification · Hire Certified Talent',
        vis: 'Screen splits: a professional on the left, a client on the right, both looking at the same seal.',
        vo: '"For professionals, a credential that travels. For clients, confidence before the first meeting. OptimIQ Certified. Earned, not claimed."',
      },
    ],
  },
  ar: {
    1: [
      {
        time: '0:00–0:05',
        ost: 'كيف تم اختيار آخر مستشار لك؟',
        vis: 'شاشة داكنة يظهر عليها سؤال واحد.',
        vo: '"كيف تم اختيار آخر مستشار لك؟"',
      },
      {
        time: '0:05–0:15',
        ost: 'توصية. سيرة ذاتية. لقاء واحد.',
        vis: 'لقطات سريعة لمصافحة توصية، وسيرة ذاتية منمّقة، ولقاء واحد مع علامة تحذير.',
        vo: '"بالنسبة لمعظم المؤسسات، يقتصر الأمر على توصية، وسيرة ذاتية منمّقة، ولقاء أول جيد. هذه ثقة كبيرة بأدلة محدودة جداً."',
      },
      {
        time: '0:15–0:25',
        ost: 'مُقيَّمون قبل أن تلتقيهم',
        vis: 'المؤسس في مكتب حديث مع إطلالة على المدينة.',
        vo: '"أسسنا OptimIQ Consultus لتغيير ذلك. يتم تقييم كل مستشار وخبير استراتيجي ومدير مشاريع قبل أن يطّلع العميل على ملفه."',
      },
      {
        time: '0:25–0:38',
        ost: 'المعرفة · السلوك · الحكم المهني',
        vis: 'ظهور ثلاثة رموز: المعرفة، السلوك، الحكم المهني مع ختم مراجعة.',
        vo: '"نتحقق مما يعرفون، وكيف يعملون مع العملاء، وكيف يحكمون تحت الضغط. ثم يتخذ الخبراء المتمرسون القرار النهائي."',
      },
      {
        time: '0:38–0:48',
        ost: 'رؤية محلية + خبرة عالمية',
        vis: 'رسم للفريق: قائد واحد، ومستشارون محليون، وخبير دولي.',
        vo: '"ونبني فرقاً تجمع بين الرؤية المحلية والخبرة الدولية، لتدفع مقابل المهارات التي تحتاجها لا فريق دولي كامل."',
      },
      {
        time: '0:48–0:55',
        ost: 'اختر مسارك',
        vis: 'تُفتح ثلاثة أبواب: المؤسسات، المستشارون، الشركات الاستشارية.',
        vo: '"سواء كنت تحتاج إلى الخبرة، أو تقدّمها، أو تقود شركة استشارات، هناك مكان لك هنا."',
      },
      {
        time: '0:55–1:00',
        ost: 'الدليل قبل الوعود. · optimiqconsultus.com',
        vis: 'بطاقة النهاية الرسمية.',
        vo: '"OptimIQ Consultus. الدليل قبل الوعود."',
      },
    ],
    2: [
      {
        time: '0:00–0:06',
        ost: '90 يوماً. بلا سعة إضافية.',
        vis: 'رئيسة استراتيجية سعودية في مكتبها؛ التقويم يشير إلى اجتماع مجلس إدارة.',
        vo: '"يريد مجلس الإدارة خطة دخول للسوق خلال 90 يوماً، وفريقك يعمل بكامل طاقته بالفعل."',
      },
      {
        time: '0:06–0:16',
        ost: 'مكلف جداً. وغير مضمون.',
        vis: 'شاشة منقسمة: عرض شركة عالمية بتكلفة متصاعدة، وموقع عمل حر بمئات السير الذاتية.',
        vo: '"الشركة العالمية تعني تكلفة عالمية، والمنصات المفتوحة تعني مئات السير الذاتية دون دليل على من ينجز."',
      },
      {
        time: '0:16–0:26',
        ost: 'ابدأ بتحديك',
        vis: 'تكتب بضعة أسطر في نموذج متطلبات OptimIQ وتضغط مشاركة.',
        vo: '"مع OptimIQ، تبدأ بتحديك لا بكومة من السير الذاتية. شاركنا متطلباتك خلال دقيقتين تقريباً."',
      },
      {
        time: '0:26–0:40',
        ost: 'قائمة مختصرة مقيّمة مسبقاً',
        vis: 'تظهر ثلاث بطاقات ملفات موثّقة مع المعرفة والسلوك والحكم ونتائج العملاء.',
        vo: '"تستلم قائمة مختصرة من المحترفين المقيّمين مسبقاً: معرفتهم، وطريقة عملهم، ونتائجهم المؤكدة من العملاء السابقين."',
      },
      {
        time: '0:40–0:52',
        ost: 'قائد واحد مسؤول',
        vis: 'يتكوّن فريق على الشاشة: مستشار استراتيجي، ومستشاران محليان، وخبير دولي عن بُعد.',
        vo: '"هل تحتاج عدة تخصصات؟ يمكن لمستشار استراتيجي أو مدير مشاريع واحد قيادة المشروع بالكامل والاستعانة بخبراء دوليين عند الحاجة فقط."',
      },
      {
        time: '0:52–1:02',
        ost: 'شروطك. متفق عليها مسبقاً.',
        vis: 'أيقونات: مشروع · تعاقد مستمر · أجر بالنتيجة؛ ثم عن بُعد · في الموقع · هجين.',
        vo: '"اختر نظام المشروع أو التعاقد المستمر أو الأجر المرتبط بالنتيجة، والعمل عن بُعد أو في الموقع أو هجيناً، باتفاق مسبق."',
      },
      {
        time: '1:02–1:10',
        ost: 'خبرة عالمية. وإتقان محلي.',
        vis: 'تعرض الخطة على مجلس الإدارة وسط تفاعل إيجابي.',
        vo: '"خبرة عالمية، وإتقان محلي، وقائد واحد مسؤول."',
      },
      {
        time: '1:10–1:15',
        ost: 'شاركنا متطلبات مشروعك · optimiqconsultus.com',
        vis: 'بطاقة النهاية.',
        vo: '"شاركنا متطلبات مشروعك اليوم."',
      },
    ],
    3: [
      {
        time: '0:00–0:08',
        ost: 'عمل رائع. ولا تزال غير مرئي؟',
        vis: 'مستشار أول يحدّث سيرته الذاتية مساءً أمام حاسوبه.',
        vo: '"قدت تحولات وأصلحت عمليات وحققت نتائج فعلية. فلماذا لا يزال المشروع القادم يعتمد على من تعرف؟"',
      },
      {
        time: '0:08–0:17',
        ost: 'الشعار قبل الجوهر',
        vis: 'إشعار بريد: "قررنا المضي مع شركة أكبر."',
        vo: '"كثيراً ما يطغى اسم جهة عمل شهيرة على جودة العمل نفسه."',
      },
      {
        time: '0:17–0:30',
        ost: 'معيار واحد للجميع',
        vis: 'ثلاثة خبراء (من شركة عالمية، ومتخصصة، ومستقل) يتجهون نحو بوابة المعيار الذهبي.',
        vo: '"تقيّم OptimIQ الجميع بنفس المعيار، سواء كنت من شركة عالمية أو متخصصة أو مستقلاً. إنجازاتك المكتملة هي الأهم."',
      },
      {
        time: '0:30–0:45',
        ost: '5 خطوات واضحة',
        vis: 'مسار من خمس خطوات: تسجيل ← ملف ← مقابلة ← مراجعة ← نتيجة.',
        vo: '"سجّل خلال دقيقتين، وأكمل ملفك بالسرعة التي تناسبك، وأجرِ حواراً قصيراً ثم تُراجع من خبراء متمرسين لتعرف مستواك."',
      },
      {
        time: '0:45–0:57',
        ost: 'مشاريع تجدك',
        vis: 'شارة تظهر على الملف وإشعار هاتف: "تمت مطابقة مشروع جديد – الرياض".',
        vo: '"تصنيفك الموثّق يدعم أجرك ويربطك بمشاريع عبر الخليج وأوروبا وآسيا والمحيط الهادئ، بعضها غير معلن للعامة."',
      },
      {
        time: '0:57–1:08',
        ost: 'مرونة وتنسيق.',
        vis: 'مكالمة فيديو مع فريق محلي–دولي متكامل.',
        vo: '"اعمل بنظام المشروع أو التعاقد المستمر أو الأجر بالنتيجة ضمن فرق منسّقة وسفر أقل وتحكم أكبر بوقتك."',
      },
      {
        time: '1:08–1:15',
        ost: 'قدّم طلبك في دقيقتين · optimiqconsultus.com',
        vis: 'بطاقة النهاية.',
        vo: '"دع عملك يتحدث عنك. قدّم طلبك اليوم."',
      },
    ],
    4: [
      {
        time: '0:00–0:08',
        ost: 'عمل أفضل. ومناقصة ضاعت.',
        vis: 'شركاء في شركة استشارات متخصصة يقرؤون رسالة عدم الترسية.',
        vo: '"فريقك يتفوق على الأسماء الأكبر في التنفيذ، لكن على القائمة المختصرة غالباً ما يفوز الشعار الأكبر."',
      },
      {
        time: '0:08–0:18',
        ost: 'أكبر من طاقة فريقك؟',
        vis: 'يصل مشروع كبير وتظهر مقاعد شاغرة في فريق الشركة.',
        vo: '"وعندما يكون المشروع أكبر من طاقة فريقك، تضطر إلى الاعتذار."',
      },
      {
        time: '0:18–0:32',
        ost: 'الجدارة قبل التسويق',
        vis: 'ختم الاعتماد المستقل يُمنح لبطاقات خبراء الشركة.',
        vo: '"تعتمد OptimIQ خبراءك بشكل مستقل وفق المعيار الذهبي، ليرى العملاء دليلاً على القدرة لا مجرد علامة تجارية."',
      },
      {
        time: '0:32–0:44',
        ost: 'مشاريع مؤهلة + فريق عند الطلب',
        vis: 'تمتلئ المقاعد الشاغرة بخبراء OptimIQ الموثّقين.',
        vo: '"نطابق الخبراء المعتمدين مع مشاريع منتقاة، وعندما يكبر المشروع عن فريقك تستعين بخبرائنا الموثّقين."',
      },
      {
        time: '0:44–0:56',
        ost: 'تدرّج عبر المستويات',
        vis: 'إضاءة أربع شارات: مبدئي ← معتمد ← متقدم ← شريك استراتيجي.',
        vo: '"اعتمد شركتك بالكامل وتقدّم عبر أربعة مستويات نحو برامج أكبر ومتعددة السنوات."',
      },
      {
        time: '0:56–1:06',
        ost: 'علامتك تبقى لك',
        vis: 'شعار الشركة نفسه يبقى بارزاً في عرض العميل.',
        vo: '"وخلال ذلك كله، تحتفظ بعلامتك التجارية وعملائك وطريقة عملك."',
      },
      {
        time: '1:06–1:15',
        ost: 'سجّل شركتك الآن · optimiqconsultus.com',
        vis: 'بطاقة النهاية.',
        vo: '"نافس بالجدارة. سجّل شركتك اليوم."',
      },
    ],
    5: [
      {
        time: '0:00–0:06',
        ost: 'اعتماد OptimIQ',
        vis: 'خطوط دقيقة ترسم ختم اعتماد OptimIQ.',
        vo: '"ما الذي يتطلبه الحصول على اعتماد OptimIQ؟"',
      },
      {
        time: '0:06–0:18',
        ost: 'المعرفة · السلوك · أصحاب المصلحة · النتائج',
        vis: 'ينقسم الختم إلى أربعة محاور بأيقونات مميزة.',
        vo: '"نقيّم أربعة جوانب: المعرفة التخصصية الفعلية، والسلوك تحت الضغط، وإدارة أصحاب المصلحة، وملكية النتيجة."',
      },
      {
        time: '0:18–0:42',
        ost: '1 الأهلية · 2 العمل · 3 الأثر · 4 الاعتماد',
        vis: 'مسار من أربع محطات تقطعه بطاقة الملف مع تأكيد كل مرحلة.',
        vo: '"يُكتسب الاعتماد عبر أربع مراحل: أثبت أهليتك، واعرض أدلة مشاريعك، ونتأكد من الأثر مباشرة مع العملاء السابقين، ثم تؤكد لجنة المراجعة مستواك."',
      },
      {
        time: '0:42–0:55',
        ost: 'مشارك ← مستشار رئيسي',
        vis: 'أربع درجات صاعدة يتقدم خلالها الملف مع الإنجاز.',
        vo: '"يرتفع مستواك مع الإنجاز، من مشارك إلى محترف ثم ممارس أول ثم مستشار رئيسي."',
      },
      {
        time: '0:55–1:05',
        ost: 'يُكتسب. ثم يُحافَظ عليه.',
        vis: 'سهم تجديد دائري حول الختم مع تغذية راجعة من العملاء.',
        vo: '"ليست شارة لمرة واحدة، بل تتم مراجعة مستواك عبر الزمن من خلال آراء العملاء واستمرارية العمل."',
      },
      {
        time: '1:05–1:15',
        ost: 'ابدأ اعتمادك · تعاقد مع كفاءات معتمدة',
        vis: 'شاشة منقسمة تجمع محترفاً وعميلاً أمام الختم نفسه.',
        vo: '"للمحترفين، اعتماد يرافق مسيرتك. وللعملاء، ثقة قبل الاجتماع الأول. اعتماد OptimIQ. يُكتسب، ولا يُدَّعى."',
      },
    ],
  },
};
