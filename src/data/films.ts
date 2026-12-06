export type Lang = 'en' | 'ar';

export interface FilmScene {
  time: string;
  ost: string;
  vis: string;
  vo: string;
}

export const FILMS_DATA: Record<Lang, Record<number, FilmScene[]>> = {
  en: {
    1: [
      {
        time: '0:00–0:04',
        ost: '"Anyone can look brilliant on paper."',
        vis: 'A flawless executive CV on screen flickers, then dissolves into a verified Nine Arc Rise seal.',
        vo: '"Anyone can look brilliant on paper."',
      },
      {
        time: '0:04–0:10',
        ost: '"Only results count."',
        vis: 'A tense boardroom; a critical programme milestone board turning red.',
        vo: '"But when the stakes are real, only results count."',
      },
      {
        time: '0:10–0:20',
        ost: '"Proven before you meet them."',
        vis: 'Warm light reveals seasoned practitioners stepping forward with verified project records.',
        vo: '"OptimIQ Consultus brings you people who have already proven it. Before you ever meet them."',
      },
      {
        time: '0:20–0:34',
        ost: '"The right expert · The right work · The right growth"',
        vis: 'A client team celebrating delivery; an expert arriving in Riyadh; two firm partners shaking hands.',
        vo: '"For organizations, the right expert without the big-firm bill. For experts, your results speak first. For firms, grow bigger without hiring more."',
      },
      {
        time: '0:34–0:40',
        ost: '"How do we know? That stays with us."',
        vis: 'The Nine Arc Rise seal completes its luminous bar ramp.',
        vo: '"How do we know who is proven? That stays with us."',
      },
      {
        time: '0:40–0:45',
        ost: '"Proven, Not Polished. · optimiqconsultus.com"',
        vis: 'Official OptimIQ Consultus end lockup.',
        vo: '"Proven, not polished. Find out where you fit."',
      },
    ],
    2: [
      {
        time: '0:00–0:05',
        ost: '"The project that can\'t fail."',
        vis: 'A Saudi executive late at night; a board deck with one slide in red.',
        vo: '"The project that can\'t fail."',
      },
      {
        time: '0:05–0:14',
        ost: '"Hope is not a strategy."',
        vis: 'A glossy proposal with a famous logo; the fee counter keeps climbing.',
        vo: '"You could pay a famous name and hope. Or pick from a pile of perfect CVs, and hope harder."',
      },
      {
        time: '0:14–0:26',
        ost: '"Proven before you meet them."',
        vis: 'A calm, seasoned specialist walks into the boardroom.',
        vo: '"Or you could start with someone who has already done it. Proven, before you ever meet them."',
      },
      {
        time: '0:26–0:42',
        ost: '"Less risk. No overhead. More result."',
        vis: 'Milestones turn green; the board nods; the budget bar shows room to spare.',
        vo: '"Senior expertise that delivers. Less risk. None of the big-firm overhead."',
      },
      {
        time: '0:55–1:00',
        ost: '"See What You Could Keep · optimiqconsultus.com"',
        vis: 'Client Cost Benchmark preview.',
        vo: '"So, what is your next project really costing you?"',
      },
    ],
    3: [
      {
        time: '0:00–0:05',
        ost: '"You\'ve delivered."',
        vis: 'A seasoned consultant in front of a wall of delivered enterprise outcomes.',
        vo: '"You\'ve delivered. Again and again."',
      },
      {
        time: '0:05–0:13',
        ost: '"Logos win. Results wait."',
        vis: 'An email reads: "We went with a larger firm."',
        vo: '"So why does the next great project still go to a bigger logo, or a better-written CV?"',
      },
      {
        time: '0:13–0:24',
        ost: '"Your results speak first."',
        vis: 'The OptimIQ Certified seal unlocks direct client mandates.',
        vo: '"Here, your results speak first. Prove it once, and the right work starts finding you."',
      },
      {
        time: '0:24–0:42',
        ost: '"Better projects · Global clients · A clear path up"',
        vis: 'A phone lights up with a new project match; international specialists collaborate.',
        vo: '"Better projects. Clients around the world. People who help you grow."',
      },
      {
        time: '0:42–1:00',
        ost: '"Can you prove it? · See What You Could Earn"',
        vis: 'Practitioner Earnings Calculator preview.',
        vo: '"The question isn\'t whether you\'re good enough. It\'s whether you can prove it."',
      },
    ],
    4: [
      {
        time: '0:00–0:05',
        ost: '"Better work. Lost bid."',
        vis: 'Two boutique firm partners review an unsuccessful bid notice.',
        vo: '"Better work. Lost bid."',
      },
      {
        time: '0:05–0:13',
        ost: '"Too big for today\'s team."',
        vis: 'A major mandate lands while the core team calendar is already at capacity.',
        vo: '"And the project that could change your year? Too big for the team you have today."',
      },
      {
        time: '0:13–0:25',
        ost: '"The right clients. The right people. No extra salaries."',
        vis: 'Verified specialists slot seamlessly into the firm delivery grid.',
        vo: '"What if the right clients came to you, and the right people were there the moment you needed them?"',
      },
      {
        time: '0:25–0:42',
        ost: '"Grow bigger. Without hiring more."',
        vis: 'Firm revenue rises while fixed overhead stays flat.',
        vo: '"More bids won. More projects accepted. And your brand stays yours."',
      },
      {
        time: '0:42–1:00',
        ost: '"How much work did you miss? · See What You\'re Missing"',
        vis: 'Partner Firm Win-Back Calculator preview.',
        vo: '"So, how much work did your firm miss last year? Find out. Then grow with us."',
      },
    ],
    5: [
      {
        time: '0:00–0:05',
        ost: '"Not everyone gets this."',
        vis: 'Mint-teal lines begin to draw the Nine Arc Rise seal in darkness.',
        vo: '"Not everyone gets this."',
      },
      {
        time: '0:05–0:15',
        ost: '"Can\'t be bought. Can\'t be faked."',
        vis: 'A closed dossier, a verification lock, and a panel review.',
        vo: '"It can\'t be bought. It can\'t be faked. And it isn\'t designed to be easy."',
      },
      {
        time: '0:15–0:28',
        ost: '"Earned on real results."',
        vis: 'The Nine Arc Rise seal completes and illuminates a verified profile.',
        vo: '"It\'s earned on real results, and it keeps being earned."',
      },
      {
        time: '0:28–0:38',
        ost: '"Proof that opens doors."',
        vis: 'Split view: a practitioner advancing; a client executive confident before day one.',
        vo: '"For professionals, proof that opens doors. For clients, confidence before the first meeting."',
      },
      {
        time: '0:38–0:45',
        ost: '"OptimIQ Certified. Earned, Not Claimed."',
        vis: 'Official OptimIQ Certified seal.',
        vo: '"OptimIQ Certified. Earned, not claimed. Do you have what it takes?"',
      },
    ],
  },
  ar: {
    1: [
      {
        time: '0:00–0:04',
        ost: '"أي شخص يمكن أن يبدو رائعاً على الورق."',
        vis: 'سيرة ذاتية تنفيذية متقنة على الشاشة تتلاشى لتظهر مكانها شارة التوثيق.',
        vo: '"أي شخص يمكن أن يبدو رائعاً على الورق."',
      },
      {
        time: '0:04–0:10',
        ost: '"النتائج وحدها هي ما يهم."',
        vis: 'اجتماع مجلس إدارة حاسم؛ لوحة مؤشرات المشروع تتحول إلى اللون الأحمر.',
        vo: '"لكن عندما تكون الرهانات حقيقية، النتائج وحدها هي ما يهم."',
      },
      {
        time: '0:10–0:20',
        ost: '"مُثبَتون قبل أن تلتقيهم."',
        vis: 'إضاءة دافئة تكشف عن خبراء متمرسين بسجلات مشاريع موثّقة.',
        vo: '"أوبتيم آي كيو كونسلتس تجمعك بمن أثبتوا جدارتهم فعلياً، قبل أن تلتقيهم."',
      },
      {
        time: '0:20–0:34',
        ost: '"الخبير المناسب · العمل المناسب · النمو المناسب"',
        vis: 'فريق عميل يحتفل بإنجاز مشروع؛ خبير يصل إلى الرياض؛ شريكان يصافحان بعضهما بعد الفوز بعقد كبير.',
        vo: '"للمؤسسات: الخبير المناسب دون فاتورة الشركات الكبرى. وللخبراء: نتائجك تتحدث أولاً. ولشركات الاستشارات: انمُ أكثر دون توظيف المزيد."',
      },
      {
        time: '0:34–0:40',
        ost: '"كيف نتحقق من الجدارة؟ هذا سرّنا المهني."',
        vis: 'اكتمال شارة Nine Arc Rise المضيئة.',
        vo: '"كيف نعرف من هو المُثبَت فعلياً؟ هذه منهجيتنا الخاصة."',
      },
      {
        time: '0:40–0:45',
        ost: '"مُثبَتٌ بالإنجاز، لا بالمظهر · optimiqconsultus.com"',
        vis: 'الشعار الرسمي لشركة OptimIQ Consultus.',
        vo: '"مُثبَتٌ بالإنجاز، لا بالمظهر. اكتشف المسار المناسب لك."',
      },
    ],
    2: [
      {
        time: '0:00–0:05',
        ost: '"المشروع الذي لا يحتمل الفشل."',
        vis: 'مدير تنفيذي في الرياض في وقت متأخر؛ عرض لمجلس الإدارة يتضمن مساراً حرجاً.',
        vo: '"المشروع الذي لا يحتمل الفشل."',
      },
      {
        time: '0:05–0:14',
        ost: '"الأمل ليس استراتيجية."',
        vis: 'عرض فني يحمل شعاراً شهيراً بينما عداد التكاليف يرتفع باستمرار.',
        vo: '"يمكنك أن تدفع لاسم شهير وتأمل خيراً، أو تختار من كومة سير ذاتية مثالية وتأمل أكثر."',
      },
      {
        time: '0:14–0:26',
        ost: '"مُثبَتون قبل أن تلتقيهم."',
        vis: 'خبير متمرس وهادئ يدخل قاعة الاجتماع بثقة.',
        vo: '"أو يمكنك البدء مع خبير أنجز هذا العمل من قبل. مُثبَت قبل أن تلتقيه."',
      },
      {
        time: '0:26–0:42',
        ost: '"مخاطر أقل. بلا نفقات إدارية زائدة. نتائج أكبر."',
        vis: 'مؤشرات الإنجاز تتحول للأخضر؛ رضا مجلس الإدارة؛ وفر واضح في الميزانية.',
        vo: '"خبرة قيادية تحقق النتائج. مخاطر أقل، ودون النفقات الإدارية للشركات الكبرى."',
      },
      {
        time: '0:55–1:00',
        ost: '"احسب ما يمكنك توفيره · optimiqconsultus.com"',
        vis: 'لمحة عن حاسبة تكلفة المشروع للعملاء.',
        vo: '"إذن، كم يكلّفك مشروعك القادم فعلاً؟"',
      },
    ],
    3: [
      {
        time: '0:00–0:05',
        ost: '"لقد حققت النتائج مراراً وتكراراً."',
        vis: 'مستشار متمرس أمام سجل حافل بالمشاريع الناجحة.',
        vo: '"لقد أنجزت وحققت النتائج مراراً وتكراراً."',
      },
      {
        time: '0:05–0:13',
        ost: '"الشعارات تفوز.. والنتائج تنتظر."',
        vis: 'رسالة بريد إلكتروني: "لقد اخترنا شركة أكبر حجماً."',
        vo: '"لماذا يذهب المشروع الكبير التالي دائماً إلى شعار أكبر أو سيرة ذاتية منمّقة؟"',
      },
      {
        time: '0:13–0:24',
        ost: '"نتائجك تتحدث أولاً."',
        vis: 'شارة اعتماد OptimIQ تفتح الأبواب لمشاريع مباشرة.',
        vo: '"هنا، نتائجك تتحدث أولاً. أثبت جدارتك مرة واحدة، وستبدأ المشاريع المناسبة بالوصول إليك."',
      },
      {
        time: '0:24–0:42',
        ost: '"مشاريع أفضل · عملاء عالميون · مسار واضح للارتقاء"',
        vis: 'إشعار بتطابق مشروع جديد؛ تعاون مثمر مع خبراء دوليين.',
        vo: '"مشاريع أفضل، عملاء حول العالم، ومسار واضح للارتقاء المهني."',
      },
      {
        time: '0:42–1:00',
        ost: '"هل يمكنك إثبات ذلك؟ · احسب دخلك المحتمل"',
        vis: 'لمحة عن حاسبة عوائد الخبراء.',
        vo: '"السؤال ليس هل أنت كفؤ بما يكفي، بل هل يمكنك إثبات ذلك؟"',
      },
    ],
    4: [
      {
        time: '0:00–0:05',
        ost: '"عمل أفضل.. وعرض لم يُكتب له الفوز."',
        vis: 'شريكان في شركة استشارات يقرآن إشعار عدم ترسية مناقصة.',
        vo: '"جودة عمل أفضل.. ولكن المناقصة ضاعت."',
      },
      {
        time: '0:05–0:13',
        ost: '"أكبر من طاقة فريقك الحالي."',
        vis: 'فرصة مشروع ضخم تصل بينما جدول الفريق الأساسي ممتلئ بالكامل.',
        vo: '"والمشروع الذي قد يغيّر عامك بالكامل؟ أكبر من حجم فريقك اليوم."',
      },
      {
        time: '0:13–0:25',
        ost: '"العملاء المناسبون. الخبراء المناسبون. بلا رواتب إضافية."',
        vis: 'انضمام خبراء موثّقين بسلاسة إلى هيكل تنفيذ المشروع.',
        vo: '"ماذا لو وصل إليك العملاء المناسبون، وتوفر الخبراء المناسبون في اللحظة التي تحتاجهم فيها؟"',
      },
      {
        time: '0:25–0:42',
        ost: '"انمُ أكثر، دون توظيف المزيد."',
        vis: 'منحنى الإيرادات يرتفع بينما تظل التكاليف الثابتة مستقرة.',
        vo: '"فوز بمناقصات أكثر، قبول مشاريع أكبر، وتظل علامتك التجارية ملكاً لك."',
      },
      {
        time: '0:42–1:00',
        ost: '"كم من العمل فات شركتك العام الماضي؟"',
        vis: 'لمحة عن حاسبة نمو شركات الاستشارات.',
        vo: '"كم من العمل فات شركتك العام الماضي؟ اكتشف الرقم، وانمُ معنا."',
      },
    ],
    5: [
      {
        time: '0:00–0:05',
        ost: '"لا يحصل الجميع على هذا الاعتماد."',
        vis: 'خطوط مضيئة ترسم شارة اعتماد OptimIQ.',
        vo: '"لا يحصل الجميع على هذا الاعتماد."',
      },
      {
        time: '0:05–0:15',
        ost: '"لا يُشترى.. ولا يُزيَّف."',
        vis: 'ملف موثّق وقفل أمان ومراجعة لجنة متخصصة.',
        vo: '"لا يمكن شراؤه، ولا يمكن تزييفه، ولم يُصمَّم ليكون سهلاً."',
      },
      {
        time: '0:15–0:28',
        ost: '"يُكتسَب بالنتائج الفعلية."',
        vis: 'تكتمل الشارة وتستقر على ملف الخبير الموثّق.',
        vo: '"يُكتسَب على أساس النتائج الحقيقية، ويستمر تجديده بالأداء."',
      },
      {
        time: '0:28–0:38',
        ost: '"إثبات يفتح الأبواب."',
        vis: 'ثقة للعميل قبل الاجتماع الأول، وفرص أكبر للمحترف.',
        vo: '"للمحترفين: إثبات يفتح الأبواب. وللعملاء: ثقة قبل الاجتماع الأول."',
      },
      {
        time: '0:38–0:45',
        ost: '"اعتماد OptimIQ. يُكتسَب ولا يُدَّعى."',
        vis: 'الشارة الرسمية لاعتماد OptimIQ.',
        vo: '"اعتماد OptimIQ. يُكتسَب ولا يُدَّعى. هل تمتلك ما يؤهلك له؟"',
      },
    ],
  },
};
