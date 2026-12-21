// Single toggle to enable/disable the AI Assistant across UI widgets and /api/assistant.
export const AI_ASSISTANT_ENABLED = false;

export type FaqPageKey =
  | 'home'
  | 'clients'
  | 'consultants'
  | 'firms'
  | 'certified'
  | 'about'
  | 'calculators'
  | 'contact';

export interface FaqItem {
  qEn: string;
  qAr: string;
  aEn: string;
  aAr: string;
}

export interface PageFaqConfig {
  headingEn: string;
  headingAr: string;
  subtitleEn: string;
  subtitleAr: string;
  items: FaqItem[];
}

export const PAGE_FAQS: Record<FaqPageKey, PageFaqConfig> = {
  home: {
    headingEn: 'Frequently Asked Questions',
    headingAr: 'الأسئلة الشائعة',
    subtitleEn: 'How OptimIQ Consultus works across clients, practitioners, and boutique firms.',
    subtitleAr: 'كيف تعمل منصة OptimIQ Consultus للعملاء والممارسين وشركات الاستشارات.',
    items: [
      {
        qEn: 'What makes OptimIQ Consultus different from a traditional consulting firm or freelancer platform?',
        qAr: 'ما الذي يميّز OptimIQ Consultus عن شركات الاستشارات التقليدية أو منصات العمل الحر؟',
        aEn: 'Traditional firms charge heavy brand overhead while open marketplaces rely on unverified profiles. OptimIQ evaluates every consultant, strategic advisor, and project manager through a three-stage process covering domain knowledge, executive behaviour, and direct past-client verification before they are shortlisted.',
        aAr: 'تفرض الشركات التقليدية تكاليف شعار مرتفعة، بينما تعتمد المنصات المفتوحة على ملفات غير موثّقة. تقوم OptimIQ بتقييم كل مستشار وخبير استراتيجي ومدير مشاريع عبر ثلاث مراحل تشمل المعرفة التخصصية والسلوك التنفيذي والتحقق المباشر مع العملاء السابقين قبل الترشيح.',
      },
      {
        qEn: 'Who is OptimIQ Consultus built for?',
        qAr: 'لمن صُممت منصة OptimIQ Consultus؟',
        aEn: 'OptimIQ serves three audiences: organizations and boards commissioning high-value mandates (Clients), independent or senior practitioners seeking merit-based global work (Consultants, Advisors & PMs), and boutique or mid-size consulting firms scaling capacity without fixed payroll (Partner Firms).',
        aAr: 'تخدم OptimIQ ثلاث فئات رئيسية: المؤسسات ومجالس الإدارة الباحثة عن خبراء موثّقين (العملاء)، والممارسين المستقلين والقياديين الباحثين عن مشاريع قائمة على الكفاءة (المستشارون والخبراء ومديرو المشاريع)، وشركات الاستشارات المتخصصة والمتوسطة الراغبة في التوسع دون رواتب ثابتة إضافية.',
      },
      {
        qEn: 'Which advisory domains and regions do you cover?',
        qAr: 'ما المجالات الاستشارية والمناطق الجغرافية التي تغطونها؟',
        aEn: 'We cover nine connected advisory domains: Strategy & Growth, Revenue Enhancement, Customer & Market Experience, Digital Transformation, AI & Emerging Tech, Supply Chain & ESG, Finance & Operations, Talent & Manpower, and People, L&D & Culture — with core operations across India, the UAE, and Saudi Arabia serving GCC and global mandates.',
        aAr: 'نغطي تسعة مجالات استشارية مترابطة تشمل الاستراتيجية والنمو، وتعزيز الإيرادات، وتجربة العملاء، والتحول الرقمي، والذكاء الاصطناعي، وسلاسل الإمداد والاستدامة، والمالية والعمليات، والمواهب، والموارد البشرية والثقافة — مع حضور أساسي في الهند والإمارات والسعودية لخدمة مشاريع الخليج والعالم.',
      },
      {
        qEn: 'How do I log in to the OptimIQ Members Portal after registering?',
        qAr: 'كيف أسجّل الدخول إلى بوابة أعضاء OptimIQ بعد التسجيل؟',
        aEn: 'After submitting a Client, Consultant, or Consulting Firm registration form, your account is created and a temporary password is sent to your registered email inbox. Use that temporary password on the Members Portal login page, where you will be prompted to set your own permanent password.',
        aAr: 'بعد إرسال نموذج تسجيل العميل أو المستشار أو شركة الاستشارات، يتم إنشاء حسابك وإرسال كلمة مرور مؤقتة إلى بريدك الإلكتروني المسجّل. استخدمها في صفحة دخول بوابة الأعضاء حيث سيُطلب منك تعيين كلمة مرور دائمة خاصة بك.',
      },
      {
        qEn: 'How can I estimate the value or savings before committing?',
        qAr: 'كيف يمكنني تقدير القيمة أو التوفير قبل الالتزام؟',
        aEn: 'Use our interactive Value, Earnings, and Firm Win-Back Calculators on the Calculators page to benchmark client budget retention, consultant annual upside, or partner firm revenue recovery based on your own inputs.',
        aAr: 'استخدم الحاسبات التفاعلية للقيمة والعوائد واستعادة إيرادات الشركات في صفحة الحاسبات لتقدير وفورات المشروع أو دخلك الإضافي أو الإيرادات المستعادة بناءً على مدخلاتك.',
      },
    ],
  },
  clients: {
    headingEn: 'Frequently Asked Questions for Clients',
    headingAr: 'الأسئلة الشائعة للعملاء',
    subtitleEn: 'Shortlisting, verification rigor, pricing structure, and engagement governance.',
    subtitleAr: 'الترشيح، ومعايير التحقق، وهيكلة التكلفة، وحوكمة التنفيذ.',
    items: [
      {
        qEn: 'How does OptimIQ verify experts before shortlisting?',
        qAr: 'كيف تتحقق OptimIQ من كفاءة الخبراء قبل الترشيح؟',
        aEn: 'Every practitioner passes three independent checks: domain knowledge validation, behavioural & judgement evaluation, and direct verification calls with past client sponsors.',
        aAr: 'يمر كل ممارس بثلاث مراحل مستقلة: تأكيد المعرفة التخصصية، اختبار السلوك المهني، والتواصل المباشر مع العملاء السابقين.',
      },
      {
        qEn: 'How fast can we receive a shortlist?',
        qAr: 'كم يستغرق الحصول على قائمة مختصرة؟',
        aEn: 'We respond within 1 business day and deliver a curated shortlist of pre-evaluated specialists within days.',
        aAr: 'نتواصل معك خلال يوم عمل واحد، ونقدّم قائمة مختصرة من 3 خبراء موثّقين خلال أيام قليلة.',
      },
      {
        qEn: 'How do engagement costs compare with global consulting firms?',
        qAr: 'كيف تقارن تكلفة المشاريع بشركات الاستشارات العالمية الكبرى؟',
        aEn: 'Because you pay directly for verified senior expertise rather than multi-layered brand overhead, organizations typically retain $180K – $240K in value on a $500K transformation scope. You can model your exact mandate budget with the Client Value Calculator above.',
        aAr: 'لأنك تدفع مقابل الخبرة القيادية الموثّقة مباشرة دون طبقات النفقات الإدارية للشعارات الكبرى، تحتفظ المؤسسات عادةً بقيمة تتراوح بين $180K و$240K في مشروع بقيمة $500K. يمكنك حساب تقديرك الدقيق عبر حاسبة قيمة العميل أعلاه.',
      },
      {
        qEn: 'Can we hire a single advisor, a project manager, or a full delivery team?',
        qAr: 'هل يمكننا الاستعانة بمستشار واحد أو مدير مشاريع أو فريق متكامل؟',
        aEn: 'Yes. Select whether you need A Consultant, A Strategic Advisor, A Project Manager, or A Full Team in the requirement form, and we match practitioners aligned to your sector and delivery timeline.',
        aAr: 'نعم. يمكنك تحديد احتياجك في النموذج سواء كان مستشاراً أو خبيراً استراتيجياً أو مدير مشاريع أو فريقاً متكاملاً، وسنرشّح لك الكفاءات المتوافقة مع قطاعك وجدولك الزمني.',
      },
      {
        qEn: 'Are our mandate details kept confidential?',
        qAr: 'هل تبقى تفاصيل مشروعنا سرية تماماً؟',
        aEn: 'Yes. Project briefs are shared only under confidentiality with vetted, shortlisted specialists relevant to your requirement. After submitting your requirement, you also receive Members Portal access details to track engagement updates securely.',
        aAr: 'نعم. تتم مشاركة ملخصات المشاريع بسرية تامة مع الخبراء الموثّقين والمرشّحين فقط. وبعد إرسال طلبك تصلك بيانات دخول بوابة الأعضاء لمتابعة المستجدات بأمان.',
      },
    ],
  },
  consultants: {
    headingEn: 'Frequently Asked Questions for Consultants & Advisors',
    headingAr: 'الأسئلة الشائعة للمستشارين والخبراء',
    subtitleEn: 'Eligibility, CTQ evaluation, confidentiality, and project matching.',
    subtitleAr: 'الأهلية، وتقييم CTQ، وسرية الملف، ومطابقة المشاريع.',
    items: [
      {
        qEn: 'Who can apply to join as an OptimIQ practitioner?',
        qAr: 'من يمكنه التقدّم للانضمام كممارس في OptimIQ؟',
        aEn: 'Independent consultants, strategic advisors, project/PMO managers, and former or boutique-firm specialists with demonstrable delivery impact across any of our nine advisory domains can apply — regardless of whether their background is a global brand or an independent practice.',
        aAr: 'يمكن للمستشارين المستقلين، والخبراء الاستراتيجيين، ومديري المشاريع، والمتخصصين من الشركات الكبرى أو المتخصصة ممن لديهم أثر تنفيذي موثّق في أي من مجالاتنا التسعة التقدّم للانضمام.',
      },
      {
        qEn: 'How long does the initial application take, and what happens next?',
        qAr: 'كم يستغرق التقديم المبدئي وما الخطوة التالية؟',
        aEn: 'The initial application takes about 2 minutes. Once submitted, we create your Members Portal account, send a temporary password to your email inbox, and invite you to complete your Stage 2 CTQ profile at your own pace.',
        aAr: 'يستغرق التقديم المبدئي نحو دقيقتين. بعد الإرسال ننشئ حسابك في بوابة الأعضاء ونرسل كلمة مرور مؤقتة إلى بريدك الإلكتروني لاستكمال ملف المرحلة الثانية (CTQ) بالسرعة التي تناسبك.',
      },
      {
        qEn: 'Is my profile kept confidential from my current employer or clients?',
        qAr: 'هل يبقى ملفي سرياً عن جهة عملي أو عملائي الحاليين؟',
        aEn: 'Yes. Your profile is never listed publicly and stays strictly confidential until a specific mandate matches your expertise and you approve sharing it.',
        aAr: 'نعم. لا يُنشر ملفك علناً ويبقى سرياً تماماً حتى يتطابق مشروع مناسب مع خبرتك وتوافق على مشاركته.',
      },
      {
        qEn: 'What does OptimIQ evaluate during certification?',
        qAr: 'ما الذي تقيّمه OptimIQ خلال عملية الاعتماد؟',
        aEn: 'We assess three dimensions: real domain mastery, executive judgement and communication behaviour, and verified outcomes confirmed directly with past project sponsors. Based on experience and proof, practitioners are placed in Associate, Professional, Senior Practitioner, or Principal tiers.',
        aAr: 'نقيّم ثلاثة محاور: التمكن التخصصي الفعلي، والسلوك المهني والقيادي، والنتائج الموثّقة مباشرة مع العملاء السابقين، ويُصنَّف الممارس ضمن مستوى مشارك أو محترف أو ممارس أول أو مستشار رئيسي.',
      },
      {
        qEn: 'Does certification guarantee immediate projects?',
        qAr: 'هل يضمن الاعتماد الحصول على مشاريع فورية؟',
        aEn: 'While demand depends on client mandate flow and domain fit, certified practitioners gain priority matching for GCC and global engagements — with illustrative upside of +$30K–$40K per year for 30–40 additional matched project days.',
        aAr: 'يعتمد التعيين على تدفق مشاريع العملاء وتوافق التخصص، لكن الممارسين المعتمدين يحصلون على أولوية المطابقة في مشاريع الخليج والعالم بعائد إضافي تقديري يصل إلى +$30K–$40K سنوياً.',
      },
    ],
  },
  firms: {
    headingEn: 'Frequently Asked Questions for Consulting Firms',
    headingAr: 'الأسئلة الشائعة لشركات الاستشارات',
    subtitleEn: 'Partnering for qualified mandate flow and on-demand certified bench capacity.',
    subtitleAr: 'الشراكة للحصول على مشاريع مؤهلة وطاقة تنفيذ مرنة ومعتمدة.',
    items: [
      {
        qEn: 'How does OptimIQ help boutique and mid-size firms win bigger bids?',
        qAr: 'كيف تساعد OptimIQ الشركات المتخصصة والمتوسطة على الفوز بمشاريع أكبر؟',
        aEn: 'Instead of competing solely on global brand size, partner firms compete on verified practitioner outcomes and gain access to an on-demand bench of OptimIQ Certified specialists to fill niche capability or bandwidth gaps.',
        aAr: 'بدلاً من المنافسة بناءً على حجم العلامة التجارية فقط، تنافس الشركات الشريكة بإنجازات ممارسيها الموثّقة وتحصل على خبراء معتمدين عند الحاجة لسد فجوات التخصص أو السعة.',
      },
      {
        qEn: 'Do we need to add permanent headcount to scale delivery?',
        qAr: 'هل نحتاج إلى توظيف دائم للتوسع في تنفيذ المشاريع؟',
        aEn: 'No. You bring in verified specialists only when a live mandate requires extra capacity or specific domain expertise, eliminating fixed bench payroll costs.',
        aAr: 'لا. تستعين بخبراء موثّقين فقط عند وجود مشروع يتطلب طاقة إضافية أو تخصصاً محدداً، مما يلغي تكاليف الرواتب الثابتة.',
      },
      {
        qEn: 'Can we join for qualified leads only, bench capacity only, or both?',
        qAr: 'هل يمكن الانضمام لفرص المشاريع فقط أم لسعة الخبراء فقط أم كليهما؟',
        aEn: 'All three options are supported. In the registration form, choose Qualified Client Leads, On-Demand Certified Bench, or Both so our partnerships team tailors onboarding to your firm goals.',
        aAr: 'جميع الخيارات الثلاثة متاحة. اختر في نموذج التسجيل: فرص عملاء مؤهلة، أو فريق معتمد عند الطلب، أو كلاهما، ليقوم فريق الشراكات بتخصيص الانضمام لاحتياج شركتك.',
      },
      {
        qEn: 'What firm sizes are eligible to partner with OptimIQ?',
        qAr: 'ما أحجام الشركات المؤهلة للشراكة مع OptimIQ؟',
        aEn: 'We partner with focused practices ranging from 1–10 practitioners up to 200+ specialist firms across our nine advisory domains.',
        aAr: 'نعقد شراكات مع شركات الاستشارات التي يتراوح حجمها من 1–10 ممارسين وحتى أكثر من 200 ممارس ضمن مجالاتنا الاستشارية التسعة.',
      },
      {
        qEn: 'What happens after we submit the firm registration form?',
        qAr: 'ماذا يحدث بعد إرسال نموذج تسجيل الشركة؟',
        aEn: 'Your firm account is created in the Members Portal, a temporary password is sent to your work email, and our partnerships team calls within 1 business day to align on domains, capacity, and upcoming mandate flow.',
        aAr: 'يتم إنشاء حساب شركتك في بوابة الأعضاء وإرسال كلمة مرور مؤقتة إلى بريدك الوظيفي، ويتواصل معك فريق الشراكات خلال يوم عمل واحد لمواءمة التخصصات وفرص المشاريع.',
      },
    ],
  },
  certified: {
    headingEn: 'Frequently Asked Questions about OptimIQ Certified',
    headingAr: 'الأسئلة الشائعة حول اعتماد OptimIQ',
    subtitleEn: 'Evaluation standards, credential tiers, and independent verification.',
    subtitleAr: 'معايير التقييم ومستويات الاعتماد والتحقق المستقل.',
    items: [
      {
        qEn: 'Can OptimIQ Certified status be purchased?',
        qAr: 'هل يمكن شراء شهادة اعتماد OptimIQ؟',
        aEn: 'No. Certification cannot be bought or fast-tracked through payment. It is awarded solely after independent validation of domain mastery, executive behaviour, and direct confirmation of past client outcomes.',
        aAr: 'لا. لا يمكن شراء الاعتماد أو تجاوز التقييم مقابل رسوم. يُمنح فقط بعد التحقق المستقل من التمكن التخصصي والسلوك التنفيذي ونتائج العملاء السابقين.',
      },
      {
        qEn: 'What are the four certified practitioner tiers?',
        qAr: 'ما مستويات الاعتماد الأربعة للممارسين؟',
        aEn: 'The four tiers are Associate (0–5 years), Professional (5–10 years), Senior Practitioner (10–15 years), and Principal (15+ years) — reflecting both depth of experience and verified delivery leadership.',
        aAr: 'المستويات الأربعة هي: مشارك (0–5 سنوات)، ومحترف (5–10 سنوات)، وممارس أول (10–15 سنة)، ومستشار رئيسي (15+ سنة) بما يعكس عمق الخبرة وقيادة التنفيذ الموثّقة.',
      },
      {
        qEn: 'What is included in the three-stage evaluation?',
        qAr: 'ماذا تتضمن مراحل التقييم الثلاث؟',
        aEn: 'Stage 1 verifies core domain and methodology knowledge; Stage 2 evaluates executive behaviour, problem solving, and judgement; Stage 3 directly confirms tangible delivery outcomes with previous client sponsors.',
        aAr: 'تتحقق المرحلة الأولى من المعرفة التخصصية والمنهجية، وتقيّم الثانية السلوك القيادي وحل المشكلات، وتؤكد الثالثة النتائج الفعلية مباشرة مع العملاء السابقين.',
      },
      {
        qEn: 'Can practitioners advance from one tier to the next?',
        qAr: 'هل يمكن للممارسين الترقّي من مستوى اعتماد إلى آخر؟',
        aEn: 'Yes. As you deliver more verified mandates and accumulate confirmed client outcomes on OptimIQ, your standing can progress upward toward Senior Practitioner and Principal.',
        aAr: 'نعم. مع إنجاز المزيد من المشاريع الموثّقة وتراكم تقييمات العملاء الإيجابية عبر OptimIQ، يمكنك الترقّي نحو مستوى ممارس أول ثم مستشار رئيسي.',
      },
      {
        qEn: 'How do clients confirm a practitioner holds valid certification?',
        qAr: 'كيف يتأكد العملاء من أن الممارس معتمد فعلياً؟',
        aEn: 'Every practitioner shortlisted by OptimIQ for a client mandate carries an independently verified tier and validated reference record within our controlled shortlist process.',
        aAr: 'يحمل كل ممارس ترشّحه OptimIQ للعملاء تصنيف اعتماد موثّقاً وسجل مراجع تم التحقق منه بشكل مستقل ضمن عملية الترشيح.',
      },
    ],
  },
  about: {
    headingEn: 'Frequently Asked Questions about OptimIQ',
    headingAr: 'الأسئلة الشائعة عن OptimIQ Consultus',
    subtitleEn: 'Our mission, brand identity, regional hubs, and contact channels.',
    subtitleAr: 'رسالتنا، وهويتنا، ومكاتبنا الإقليمية، وقنوات التواصل.',
    items: [
      {
        qEn: 'What does the Nine Arc Rise logo symbolize?',
        qAr: 'إلى ماذا يرمز شعار Nine Arc Rise؟',
        aEn: 'The nine surrounding arcs/dots represent OptimIQ’s nine core advisory domains, while the five rising bars symbolize continuous progression driven by verified execution and measurable results.',
        aAr: 'تمثل النقاط التسع المحيطة مجالات الاستشارة التسعة الأساسية في OptimIQ، بينما ترمز الأعمدة الخمسة الصاعدة إلى التطور المستمر القائم على التنفيذ الموثّق والنتائج القابلة للقياس.',
      },
      {
        qEn: 'Where does OptimIQ Consultus operate?',
        qAr: 'أين تعمل OptimIQ Consultus؟',
        aEn: 'Our primary operational presence spans India, the United Arab Emirates, and Saudi Arabia, supporting organizations, practitioners, and boutique firms on GCC and international mandates.',
        aAr: 'يمتد تواجدنا التشغيلي الرئيسي عبر الهند والإمارات العربية المتحدة والمملكة العربية السعودية، لخدمة المؤسسات والممارسين والشركات الاستشارية في الخليج والعالم.',
      },
      {
        qEn: 'What does "Global Expertise | Connected Impact | Optimized Results" mean?',
        qAr: 'ماذا تعني عبارة "خبرة عالمية | تأثير مترابط | نتائج مُثبتة"؟',
        aEn: 'It captures our core promise: uniting cross-border specialist talent (Global Expertise) across nine interdependent practice areas (Connected Impact) to deliver verified outcomes without unnecessary overhead (Optimized Results).',
        aAr: 'تعكس وعدنا الأساسي: جمع الخبرات التخصصية العابرة للحدود عبر تسعة مجالات مترابطة لتحقيق نتائج موثّقة دون نفقات إدارية غير ضرورية.',
      },
      {
        qEn: 'How can I reach the OptimIQ leadership or partnerships team?',
        qAr: 'كيف يمكنني التواصل مع فريق القيادة أو الشراكات في OptimIQ؟',
        aEn: 'Clients and general inquiries can email Solutions@optimiqconsultus.com or connect@optimiq-consultus.com, while consultants and advisors can email Joinus@optimiqconsultus.com. You can also call +91 9168772020 or submit the Contact page form.',
        aAr: 'يمكن للعملاء مراسلتنا عبر Solutions@optimiqconsultus.com أو connect@optimiq-consultus.com، وللمستشارين عبر Joinus@optimiqconsultus.com، أو الاتصال على ‎+91 9168772020 أو استخدام نموذج صفحة تواصل معنا.',
      },
    ],
  },
  calculators: {
    headingEn: 'Frequently Asked Questions about the Calculators',
    headingAr: 'الأسئلة الشائعة حول الحاسبات التفاعلية',
    subtitleEn: 'Methodology, illustrative assumptions, and saving your estimates.',
    subtitleAr: 'المنهجية، والافتراضات التقديرية، وحفظ النتائج.',
    items: [
      {
        qEn: 'Are the calculator outputs guaranteed quotes or illustrative benchmarks?',
        qAr: 'هل نتائج الحاسبات عروض أسعار مضمونة أم مؤشرات استرشادية؟',
        aEn: 'All calculator outputs are illustrative benchmark diagnostics modeled from typical consulting fee structures and project scopes. Final commercial terms are confirmed after scoping your exact requirement.',
        aAr: 'جميع نتائج الحاسبات هي مؤشرات استرشادية مبنية على نماذج تسعير ونطاقات مشاريع نموذجية. يتم تأكيد الشروط التجارية النهائية بعد دراسة متطلباتك الفعلية.',
      },
      {
        qEn: 'What are the three calculators designed to measure?',
        qAr: 'ما الذي تقيسه الحاسبات الثلاث؟',
        aEn: 'The Client calculator estimates value retained versus traditional hiring alternatives; the Consultant calculator estimates starting certification tier and illustrative annual upside; and the Firm calculator estimates annual revenue win-back potential using an on-demand certified bench.',
        aAr: 'تقدّر حاسبة العملاء القيمة الموفّرة مقارنة بالبدائل التقليدية؛ وتقدّر حاسبة المستشارين مستوى الاعتماد والعائد السنوي الإضافي؛ وتقدّر حاسبة الشركات الإيرادات السنوية الممكن استعادتها عبر فريق معتمد عند الطلب.',
      },
      {
        qEn: 'Are my calculator selections saved automatically?',
        qAr: 'هل تُحفظ اختياراتي في الحاسبة تلقائياً؟',
        aEn: 'Yes. Your slider and option selections are saved locally in your browser so you can switch pages without losing them, and they automatically attach when you fill out the corresponding registration form.',
        aAr: 'نعم. تُحفظ اختياراتك محلياً في متصفحك لتتمكن من التنقل دون فقدانها، وتُرفَق تلقائياً عند تعبئة نموذج التسجيل المقابل.',
      },
      {
        qEn: 'Can OptimIQ build a custom benchmark for our organization or firm?',
        qAr: 'هل يمكن لـ OptimIQ إعداد تقدير مخصص لمؤسستنا أو شركتنا؟',
        aEn: 'Yes. Share your target scope via the Client or Firm registration form, or reach out on the Contact page, and our advisory team will respond within 1 business day.',
        aAr: 'نعم. شاركنا نطاق عملك عبر نموذج العملاء أو الشركات أو عبر صفحة تواصل معنا وسيرد فريقنا خلال يوم عمل واحد.',
      },
    ],
  },
  contact: {
    headingEn: 'Frequently Asked Questions about Contacting Us',
    headingAr: 'الأسئلة الشائعة حول التواصل معنا',
    subtitleEn: 'Response times, email routing, and account creation.',
    subtitleAr: 'سرعة الاستجابة، وقنوات المراسلة، وإنشاء الحسابات.',
    items: [
      {
        qEn: 'How quickly will OptimIQ reply to my message?',
        qAr: 'ما مدى سرعة رد OptimIQ على رسالتي؟',
        aEn: 'Our team responds to all client, practitioner, and consulting firm inquiries within 1 business day.',
        aAr: 'يرد فريقنا على جميع استفسارات العملاء والممارسين وشركات الاستشارات خلال يوم عمل واحد.',
      },
      {
        qEn: 'Does submitting the Contact form create a Members Portal account?',
        qAr: 'هل يؤدي إرسال نموذج التواصل إلى إنشاء حساب في بوابة الأعضاء؟',
        aEn: 'No. The Contact form is strictly for general messages and direct conversations. Members Portal accounts (with temporary login passwords) are created only when you register on For Clients, For Consultants, or For Consulting Firms.',
        aAr: 'لا. نموذج التواصل مخصص للاستفسارات العامة والمحادثات المباشرة فقط. تُنشأ حسابات بوابة الأعضاء (مع كلمة مرور مؤقتة) فقط عند التسجيل عبر صفحات العملاء أو المستشارين أو شركات الاستشارات.',
      },
      {
        qEn: 'Which email address should I use?',
        qAr: 'ما عنوان البريد الإلكتروني الأنسب لتواصلي؟',
        aEn: 'Use Solutions@optimiqconsultus.com or connect@optimiq-consultus.com for client mandates and partnerships, and Joinus@optimiqconsultus.com for consultant, advisor, or project manager inquiries.',
        aAr: 'استخدم Solutions@optimiqconsultus.com أو connect@optimiq-consultus.com لطلبات العملاء والشراكات، وJoinus@optimiqconsultus.com لاستفسارات المستشارين والخبراء ومديري المشاريع.',
      },
      {
        qEn: 'Which regions and time zones does your team support?',
        qAr: 'ما المناطق والمواقيت الزمنية التي يدعمها فريقكم؟',
        aEn: 'We operate across India, the UAE, and Saudi Arabia, supporting clients and specialists throughout GCC, MENA, European, and global time zones.',
        aAr: 'نعمل عبر الهند والإمارات والسعودية، وندعم العملاء والممارسين في منطقة الخليج والشرق الأوسط وأوروبا والعالم.',
      },
    ],
  },
};

export function buildFaqSchema(pageKey: FaqPageKey) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: PAGE_FAQS[pageKey].items.map((item) => ({
      '@type': 'Question',
      name: item.qEn,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.aEn,
      },
    })),
  };
}

export function buildAssistantKnowledgeBase(): string {
  const sections = (Object.entries(PAGE_FAQS) as Array<[FaqPageKey, PageFaqConfig]>).map(
    ([key, cfg]) => {
      const qaText = cfg.items.map((item) => `Q: ${item.qEn}\nA: ${item.aEn}`).join('\n');
      return `## ${key.toUpperCase()} FAQs\n${qaText}`;
    }
  );
  return sections.join('\n\n');
}

export function findFaqFallback(query: string, pageKey: FaqPageKey, lang: 'en' | 'ar') {
  const tokens = query
    .toLowerCase()
    .replace(/[^a-z0-9\u0600-\u06ff\s]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 3);

  const candidates: Array<{ score: number; item: FaqItem; page: FaqPageKey }> = [];
  (Object.entries(PAGE_FAQS) as Array<[FaqPageKey, PageFaqConfig]>).forEach(([page, cfg]) => {
    cfg.items.forEach((item) => {
      const haystack = `${item.qEn} ${item.aEn} ${item.qAr} ${item.aAr}`.toLowerCase();
      let score = page === pageKey ? 1 : 0;
      for (const token of tokens) {
        if (haystack.includes(token)) score += 2;
      }
      candidates.push({ score, item, page });
    });
  });

  candidates.sort((a, b) => b.score - a.score);
  const top = candidates.filter((c) => c.score >= 2).slice(0, 2);

  if (top.length > 0) {
    return top
      .map(({ item }) =>
        lang === 'ar' ? `• **${item.qAr}**\n${item.aAr}` : `• **${item.qEn}**\n${item.aEn}`
      )
      .join('\n\n');
  }

  return lang === 'ar'
    ? 'لا تتوفر إجابة مباشرة لهذا السؤال حالياً لأن مفتاح Gemini API غير مفعّل بعد على الخادم. يمكنك تصفح الأسئلة الشائعة أعلاه أو التواصل معنا عبر Solutions@optimiqconsultus.com أو صفحة /contact وسنرد خلال يوم عمل واحد.'
    : 'Live Gemini AI responses will activate once GEMINI_API_KEY is configured on the server. Meanwhile, I could not find an exact FAQ match for your question — please contact Solutions@optimiqconsultus.com (clients/firms) or Joinus@optimiqconsultus.com (consultants), or visit /contact and our team will reply within 1 business day.';
}
