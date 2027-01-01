import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpLeft,
  Award,
  BadgeCheck,
  BarChart3,
  BookMarked,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  CircleHelp,
  Clock3,
  Coins,
  Compass,
  Crown,
  ExternalLink,
  FileText,
  Flame,
  Globe2,
  GraduationCap,
  Heart,
  Lightbulb,
  LockKeyhole,
  Mail,
  Megaphone,
  Menu,
  MessageCircle,
  Phone,
  Play,
  Rocket,
  Search,
  Send,
  ShieldCheck,
  School,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Trophy,
  UserRound,
  UsersRound,
  Video,
  WalletCards,
  Handshake,
  Puzzle,
  Quote,
  X,
  Zap,
} from "lucide-react";

type Page =
  | "home"
  | "packages"
  | "roadmap"
  | "ideas"
  | "dashboard"
  | "mentoring"
  | "income"
  | "profile"
  | "chat"
  | "articles"
  | "about"
  | "social"
  | "contact"
  | "onboarding"
  | "access"
  | "experiences"
  | "experience"
  | "guide";

type ExperienceId =
  | "partnership"
  | "showcase"
  | "achievements"
  | "stories"
  | "feedback"
  | "organizations"
  | "challenges"
  | "skills"
  | "books"
  | "tours"
  | "open-learning"
  | "peer-chat"
  | "members";

type ProfessionalProfile = {
  fullName: string;
  email: string;
  field: string;
  degree: string;
  work: string;
  science: string;
  interests: string;
  concerns: string;
  courses: string;
  skills: string;
  strengths: string;
};

const emptyProfile: ProfessionalProfile = {
  fullName: "",
  email: "",
  field: "",
  degree: "",
  work: "",
  science: "",
  interests: "",
  concerns: "",
  courses: "",
  skills: "",
  strengths: "",
};

const packageData = [
  {
    name: "برنزی",
    tone: "bronze",
    description: "شروع مطمئن مسیر شناخت توانمندی‌ها و یادگیری اصول کسب‌وکار.",
    features: [
      "آموزش‌های جامع و کاربردی",
      "دسترسی همیشگی به تمام آپدیت‌ها",
      "استعدادسنجی با پرسشنامه‌های تخصصی",
    ],
  },
  {
    name: "نقره‌ای",
    tone: "silver",
    description: "همراهی تخصصی برای تبدیل توانمندی‌های فردی به یک کسب‌وکار واقعی.",
    features: [
      "تمام امکانات پکیج برنزی",
      "یک کارآفرین همیار اختصاصی",
      "مشاوره کسب‌وکار",
      "استعدادیابی توسط متخصص",
      "۵ ایده کسب‌وکار مختص شما",
      "۵ تور تجاری–آموزشی",
    ],
  },
  {
    name: "طلایی",
    tone: "gold",
    description: "همراهی اجرایی کامل برای ساخت، ورود به بازار و توسعه کسب‌وکار.",
    features: [
      "تمام امکانات پکیج نقره‌ای",
      "معرفی به سرمایه‌گذار",
      "دستیار اجرایی مرحله‌به‌مرحله کسب‌وکار",
      "لینک شدن با مشتری هدف",
      "۳۰ ایده کسب‌وکار مختص شما",
      "۱۵ تور تجاری–آموزشی",
    ],
  },
];

const experienceData: {
  id: ExperienceId;
  icon: typeof Trophy;
  title: string;
  eyebrow: string;
  description: string;
  metric: string;
  color: string;
  items: string[];
  paid?: boolean;
}[] = [
  {
    id: "partnership",
    icon: Handshake,
    title: "همکاری تجاری با جابینکست",
    eyebrow: "هم‌مسیر کسب‌وکار",
    description: "برای راه‌اندازی و توسعه یک کسب‌وکار مشترک، پیشنهاد همکاری خود را ارائه کنید.",
    metric: "از ایده تا قرارداد",
    color: "violet",
    items: ["ثبت پیشنهاد همکاری", "بررسی مدل درآمدی", "تطبیق هم‌بنیان‌گذار"],
  },
  {
    id: "showcase",
    icon: Megaphone,
    title: "ویترین تبلیغاتی کسب‌وکارها",
    eyebrow: "ساخته‌شده با جابینکست",
    description: "خدمات و محصولات کسب‌وکارهای متولدشده در اکوسیستم جابینکست را کشف کنید.",
    metric: "بازار واقعی",
    color: "blue",
    items: ["محصولات منتخب", "خدمات حرفه‌ای", "پیشنهادهای ویژه"],
  },
  {
    id: "achievements",
    icon: Trophy,
    title: "دستاوردها و موفقیت‌ها",
    eyebrow: "اثر قابل اندازه‌گیری",
    description: "مسیر رشد، نقاط عطف و نتایجی که اعضای جابینکست ساخته‌اند.",
    metric: "رشد جمعی",
    color: "yellow",
    items: ["کسب‌وکارهای راه‌اندازی‌شده", "درآمدهای ایجادشده", "بازارهای فتح‌شده"],
  },
  {
    id: "stories",
    icon: Quote,
    title: "داستان کارآفرینان برتر",
    eyebrow: "روایت‌های الهام‌بخش",
    description: "داستان واقعی آدم‌هایی که از یک مهارت ساده، کسب‌وکاری ماندگار ساخته‌اند.",
    metric: "تجربه دست‌اول",
    color: "coral",
    items: ["مصاحبه اختصاصی", "نقطه شکست و جهش", "درس‌های مسیر"],
  },
  {
    id: "feedback",
    icon: MessageCircle,
    title: "پیشنهادها و نظرات مخاطبان",
    eyebrow: "صدای شما",
    description: "تجربه خود را به اشتراک بگذارید و در بهتر شدن جابینکست نقش داشته باشید.",
    metric: "با هم بهتر می‌شویم",
    color: "violet",
    items: ["ثبت پیشنهاد", "نظرسنجی‌های فعال", "پاسخ تیم محصول"],
  },
  {
    id: "organizations",
    icon: School,
    title: "همکاری با مدارس و سازمان‌ها",
    eyebrow: "آموزش در مقیاس",
    description: "برنامه‌های اختصاصی برای مدارس، دانشگاه‌ها، شرکت‌ها و نهادهای آموزشی.",
    metric: "برنامه سازمانی",
    color: "blue",
    items: ["استعدادیابی گروهی", "بوت‌کمپ مهارت", "گزارش پیشرفت"],
  },
  {
    id: "challenges",
    icon: Puzzle,
    title: "۵۰۰ چالش تا کارآفرین شدن",
    eyebrow: "بازی بزرگ کارآفرینی",
    description: "هر روز یک اقدام واقعی؛ از شناخت خود تا ساخت کسب‌وکاری که مشتری دارد.",
    metric: "۵۰۰ مأموریت",
    color: "yellow",
    items: ["چالش روزانه", "امتیاز و لیگ", "جوایز مرحله‌ای"],
  },
  {
    id: "skills",
    icon: Zap,
    title: "۵۰ مهارت ضروری همگانی",
    eyebrow: "توسعه فردی بازی‌محور",
    description: "مهارت‌های ضروری زندگی و کار را با بازی، تمرین و چالش‌های عملی یاد بگیرید.",
    metric: "۵۰ مسیر مهارتی",
    color: "coral",
    items: ["ارتباط مؤثر", "تفکر و تصمیم‌گیری", "مدیریت خود و زمان"],
  },
  {
    id: "books",
    icon: BookMarked,
    title: "کتابخانه جابینکست",
    eyebrow: "کتاب‌هایی برای ساختن",
    description: "معرفی و خلاصه کاربردی کتاب‌های برگزیده کسب‌وکار، رشد فردی و کارآفرینی.",
    metric: "مطالعه هدفمند",
    color: "violet",
    items: ["انتخاب هفته", "خلاصه کاربردی", "باشگاه مطالعه"],
  },
  {
    id: "tours",
    icon: Globe2,
    title: "تورهای تجاری–آموزشی",
    eyebrow: "یادگیری در میدان واقعی",
    description:
      "بازدید هدفمند از کسب‌وکارها، رویدادها و بازارهای واقعی همراه با تحلیل و شبکه‌سازی حرفه‌ای.",
    metric: "تجربه، ارتباط، بازار",
    color: "blue",
    items: ["تقویم تورهای پیش‌رو", "آمادگی پیش از بازدید", "گزارش و شبکه‌سازی پس از تور"],
  },
  {
    id: "open-learning",
    icon: GraduationCap,
    title: "آموزش آزاد",
    eyebrow: "دانش روز، انتخاب آزاد",
    description:
      "مجموعه آموزش‌های کوتاه و چندقسمتی درباره موضوعات روز که می‌توانید جداگانه خریداری کنید.",
    metric: "خرید هر دوره به‌صورت مستقل",
    color: "yellow",
    items: ["موضوعات داغ این هفته", "مجموعه‌های چندقسمتی", "دوره‌های تازه منتشرشده"],
  },
  {
    id: "peer-chat",
    icon: MessageCircle,
    title: "گفت‌وگو با رقبا و کارآفرینان",
    eyebrow: "اتاق گفت‌وگوی حرفه‌ای",
    description: "فضای پیام مشترک برای ارتباط با رقبا، هم‌دوره‌ای‌ها و شرکت‌کنندگان چالش‌های جابینکست.",
    metric: "دسترسی ویژه با پرداخت",
    color: "coral",
    items: ["اتاق‌های موضوعی", "پیام مستقیم و گروهی", "شبکه شرکت‌کنندگان چالش‌ها"],
    paid: true,
  },
  {
    id: "members",
    icon: UsersRound,
    title: "شبکه اعضای جابینکست",
    eyebrow: "آدم‌ها را پیدا کن",
    description: "معرفی تک‌تک کارآفرینان و شرکت‌کنندگان سامانه همراه با پروفایل تخصصی و راه ارتباطی.",
    metric: "دسترسی ویژه با پرداخت",
    color: "violet",
    items: ["جست‌وجوی اعضا", "پروفایل حرفه‌ای و مهارت‌ها", "درخواست ارتباط مستقیم"],
    paid: true,
  },
];

const roadmap = [
  { title: "شناخت دارایی‌های حرفه‌ای", meta: "کشف مهارت", done: true },
  { title: "انتخاب مسئله ارزشمند", meta: "بازار", done: true },
  { title: "ساخت پیشنهاد قابل فروش", meta: "درآمد", done: false },
  { title: "ورود به بازارهای بین‌المللی", meta: "رشد جهانی", done: false },
];

const ideas = [
  { field: "مهارت", title: "تبدیل تجربه حرفه‌ای به خدمات مشاوره آنلاین", level: "فروش خدمات" },
  { field: "تخصص", title: "ساخت محصول دیجیتال برای یک بازار تخصصی", level: "محصول دیجیتال" },
  { field: "دانش", title: "طراحی دوره آموزشی برای مخاطبان بین‌المللی", level: "آموزش آنلاین" },
  { field: "مهارت", title: "راه‌اندازی استودیوی خدمات دورکاری جهانی", level: "بازار جهانی" },
];

function Logo({ onClick }: { onClick: () => void }) {
  return (
    <button className="logo" onClick={onClick} aria-label="jobinext.com">
      <span className="logo-mark">
        <ArrowUpLeft size={18} strokeWidth={2.5} />
      </span>
      <span dir="ltr">
        jobi<span>next</span>.com
      </span>
    </button>
  );
}

function Header({ page, navigate }: { page: Page; navigate: (page: Page) => void }) {
  const [open, setOpen] = useState(true);
  const links: { id: Page; label: string; icon: typeof Compass; detail: string }[] = [
    { id: "home", label: "خانه", icon: Building2, detail: "صفحه اصلی" },
    { id: "guide", label: "راهنما", icon: CircleHelp, detail: "از اینجا شروع کنید" },
    { id: "roadmap", label: "نقشه راه", icon: Compass, detail: "سفر ۱۰۰ مرحله‌ای" },
    { id: "packages", label: "پکیج‌ها", icon: BriefcaseBusiness, detail: "خدمات و دوره‌ها" },
    { id: "experiences", label: "داشبوردها", icon: BarChart3, detail: "ابزارهای رشد" },
    { id: "articles", label: "مقالات آموزشی", icon: BookOpen, detail: "یادگیری و مطالعه" },
    { id: "profile", label: "پروفایل", icon: UserRound, detail: "حساب کاربری" },
  ];
  const go = (id: Page) => {
    navigate(id);

  };
  return (
    <header className="header">
      <div className="container header-inner" style={{position:"relative",display:"flex",justifyContent:"space-between",direction:"rtl"}}>
        <div style={{display:"flex",alignItems:"center",gap:"clamp(16px, 5vw, 72px)"}}><Logo onClick={() => go("home")} />
        <button className="menu-button" style={{display:"flex",alignItems:"center",justifyContent:"center",width:56,height:56,borderRadius:16,background:"#e8f5ef",color:"#08734c",border:"1px solid #ccebdd"}} aria-expanded={open} aria-controls="jobinext-navigation" onClick={() => setOpen(!open)} aria-label="منو"><span style={{fontSize:46,lineHeight:1,fontWeight:700}}>⋯</span></button></div>
        <nav id="jobinext-navigation" aria-label="منوی اصلی" style={{display: open ? "flex" : "none", position:"absolute", top:"100%", right:0, width:"min(300px, calc(100vw - 24px))", maxHeight:"calc(100dvh - 100px)", overflowY:"auto", flexDirection:"column", gap:6, background:"#fff", padding:16, border:"1px solid #e2e8f0", borderRadius:"0 0 0 20px", boxShadow:"0 20px 60px #0f172a26", zIndex:100}}><div style={{padding:"8px 12px 12px",borderBottom:"1px solid #e2e8f0",color:"#334155"}}><strong>منوی Jobinext</strong><small style={{display:"block",marginTop:4}}>مسیر رشد و یادگیری شما</small></div>
          {links.map((link) => (
            <button
              key={link.id}
              aria-current={page === link.id ? "page" : undefined}
              style={{display:"flex",alignItems:"center",gap:12,textAlign:"right",width:"100%",padding:"12px",border:0,borderRadius:12,cursor:"pointer",background:page===link.id?"#e8f5ef":"transparent",color:page===link.id?"#08734c":"#334155"}}
              onClick={() => go(link.id)}
            >
              <span style={{display:"grid",placeItems:"center",width:40,height:40,borderRadius:12,background:"#f1f5f9",flexShrink:0}}><link.icon size={21}/></span><span style={{flex:1}}><strong style={{display:"block"}}>{link.label}</strong><small style={{display:"block",opacity:.75,marginTop:4}}>{link.detail}</small></span><ChevronLeft size={17}/>
            </button>
          ))}
          <button className="button primary" onClick={() => go("access")}>
            ثبت‌نام <ArrowLeft size={17} />
          </button>
        </nav>
        <button className="button primary desktop-cta" onClick={() => go("access")}>
          ثبت‌نام <ArrowLeft size={17} />
        </button>
      </div>
    </header>
  );
}

function SideNote({ children }: { children: React.ReactNode }) {
  return (
    <aside className="side-note">
      <CircleHelp size={16} />
      <div>
        <strong>یادداشت‌های حاشیه‌ای</strong>
        <p>{children}</p>
      </div>
    </aside>
  );
}

function SectionHeading({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function Home({ navigate }: { navigate: (page: Page) => void }) {
  return (
    <>
      <main className="hero">
        <div className="hero-orb orb-one" />
        <div className="hero-orb orb-two" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="pill">
              <Sparkles size={15} />
              بر اساس جدیدترین روش‌های کارآفرینی
            </div>
            <h1>
              از <em>مهارت به درآمد؛</em>
              <br />
              کسب‌وکاری برای <span>بازار جهانی</span>
            </h1>
            <p>
              هر مهارت، تخصص یا دانشی می‌تواند به یک کسب‌وکار واقعی تبدیل شود. جابینکست به تو یاد
              می‌دهد توانایی‌هایت را به پیشنهادی ارزشمند، درآمدی پایدار و کسب‌وکاری قابل توسعه در
              بازارهای جهانی تبدیل کنی.
            </p>
            <div className="hero-actions">
              <button className="button primary large" onClick={() => navigate("access")}>
                ثبت‌نام <ArrowLeft size={19} />
              </button>
              <button className="text-button" onClick={() => navigate("roadmap")}>
                مسیر مهارت تا بازار <ArrowLeft size={18} />
              </button>
            </div>
            <div className="trust-row">
              <span>
                <LockKeyhole size={16} /> امنیت
              </span>
              <i />
              <span>
                <Target size={16} /> وضوح مسیر کاربر
              </span>
              <i />
              <span>
                <BarChart3 size={16} /> شفافیت
              </span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="image-frame">
              <img
                src="https://images.unsplash.com/photo-1562071707-7249ab429b2a?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1200"
                alt="فردی در حال ساخت کسب‌وکار آنلاین با لپ‌تاپ"
              />
              <div className="image-shade" />
              <div className="floating-card progress-card">
                <div className="mini-icon">
                  <BarChart3 size={18} />
                </div>
                <div>
                  <small>میزان پیشرفت کاربر</small>
                  <strong>٪۶۴</strong>
                </div>
                <div className="mini-progress">
                  <span />
                </div>
              </div>
              <div className="floating-card world-card">
                <Globe2 size={22} />
                <div>
                  <small>توسعه در</small>
                  <strong>سطح جهانی</strong>
                </div>
              </div>
            </div>
            <div className="quote-badge">
              <span>«</span>
              <p>
                مهارت و تخصص
                <br />
                به درآمد
              </p>
            </div>
          </div>
        </div>
      </main>

      <section className="promise">
        <div className="container promise-grid">
          <SectionHeading
            eyebrow="jobinext.com"
            title="از چیزی که بلدی، کسب‌وکار بساز"
            text="یک مسیر روشن و اجرایی برای رسیدن از توانایی امروزت به درآمد پایدار فردا."
          />
          <div className="feature-grid">
            {[
              ["01", "استقلال مالی", BriefcaseBusiness],
              ["02", "تبدیل مهارت و تخصص به درآمد", GraduationCap],
              ["03", "ساخت کسب‌وکار جهانی", Globe2],
            ].map(([num, label, Icon]) => (
              <button
                className="feature-card"
                key={label as string}
                onClick={() => navigate("roadmap")}
              >
                <span className="feature-number">{num as string}</span>
                <Icon size={25} />
                <strong>{label as string}</strong>
                <ArrowUpLeft size={19} className="card-arrow" />
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="home-hub">
        <div className="container">
          <div className="hub-heading">
            <SectionHeading
              eyebrow="مرکز رشد شخصی"
              title="همه‌چیز برای تبدیل توانایی تو به کسب‌وکار"
              text="از کشف فرصت و ساخت پیشنهاد تا فروش، منتورینگ و ورود به بازار جهانی"
            />
            <button className="button outline" onClick={() => navigate("dashboard")}>
              مشاهده پیشرفت <ArrowLeft size={17} />
            </button>
          </div>
          <div className="hub-grid">
            <button className="hub-card featured-hub" onClick={() => navigate("experiences")}>
              <span className="hub-icon">
                <Sparkles />
              </span>
              <small>اکوسیستم فرصت‌ها</small>
              <h3>۱۳ داشبورد تخصصی برای ساختن آینده</h3>
              <p>تور تجاری، آموزش آزاد، شبکه اعضا، چالش، مهارت و بازار کسب‌وکارهای جابینکست</p>
              <span className="online-label">
                <i /> همین حالا کشف کن
              </span>
              <ArrowUpLeft className="hub-arrow" />
            </button>
            <button className="hub-card income-hub" onClick={() => navigate("income")}>
              <span className="hub-icon">
                <WalletCards />
              </span>
              <small>داشبورد</small>
              <h3>درآمد من</h3>
              <p>رصد مسیر تبدیل مهارت و تخصص تو به درآمد پایدار</p>
              <div className="hub-stat">
                <TrendingUp size={16} /> [Placeholder: درآمد]
              </div>
              <ArrowUpLeft className="hub-arrow" />
            </button>
            <button className="hub-card game-hub" onClick={() => navigate("roadmap")}>
              <div className="hub-level-row">
                <span className="hub-icon">
                  <Trophy />
                </span>
                <span className="level-pill">
                  <Flame size={14} /> ۱۲۰۰ XP
                </span>
              </div>
              <small>بازی یادگیری</small>
              <h3>نقشه راه ۱۰۰ مرحله‌ای</h3>
              <div className="hub-progress">
                <span />
              </div>
              <p>مرحله ۲۴ از ۱۰۰</p>
              <ArrowUpLeft className="hub-arrow" />
            </button>
            <button className="hub-card" onClick={() => navigate("profile")}>
              <span className="hub-icon">
                <UserRound />
              </span>
              <small>هویت حرفه‌ای</small>
              <h3>پروفایل تخصصی من</h3>
              <p>مهارت‌ها، دانش و تجربه‌های تو؛ پایه طراحی یک کسب‌وکار شخصی</p>
              <ArrowUpLeft className="hub-arrow" />
            </button>
            <button className="hub-card" onClick={() => navigate("chat")}>
              <span className="hub-icon coral">
                <Sparkles />
              </span>
              <small>همیشه در دسترس</small>
              <h3>دستیار هوش مصنوعی</h3>
              <p>پرسش از دستیار یا گفتگوی مستقیم با مشاور مجموعه</p>
              <span className="online-label">
                <i /> آنلاین
              </span>
              <ArrowUpLeft className="hub-arrow" />
            </button>
            <button className="hub-card" onClick={() => navigate("mentoring")}>
              <span className="hub-icon">
                <UsersRound />
              </span>
              <small>مشاوره ماهانه</small>
              <h3>داشبورد منتورینگ</h3>
              <p>همراهی کارآفرین همیار در مسیر رشد کسب‌وکار</p>
              <ArrowUpLeft className="hub-arrow" />
            </button>
            <button className="hub-card" onClick={() => navigate("articles")}>
              <span className="hub-icon">
                <BookOpen />
              </span>
              <small>دانش به‌روز</small>
              <h3>مقالات آموزشی</h3>
              <p>روش‌های کاربردی درآمدزایی و ساخت کسب‌وکار در بازار جهانی</p>
              <ArrowUpLeft className="hub-arrow" />
            </button>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <Logo onClick={() => navigate("home")} />
            <p>آموزش تبدیل هر مهارت، تخصص و دانشی به درآمد و کسب‌وکاری در سطح جهانی.</p>
          </div>
          <div>
            <strong>jobinext.com</strong>
            <button onClick={() => navigate("about")}>درباره ما</button>
            <button onClick={() => navigate("contact")}>ارتباط با ما</button>
            <button onClick={() => navigate("social")}>شبکه‌های اجتماعی</button>
          </div>
          <div>
            <strong>مسیر رشد</strong>
            <button onClick={() => navigate("roadmap")}>نقشه راه ۱۰۰ مرحله‌ای</button>
            <button onClick={() => navigate("articles")}>مقالات آموزشی</button>
            <button onClick={() => navigate("packages")}>انتخاب پکیج</button>
          </div>
          <div className="footer-social">
            <strong>همراه ما باشید</strong>
            <div>
              <button onClick={() => navigate("social")} aria-label="LinkedIn">
                <BriefcaseBusiness size={18} />
              </button>
              <button onClick={() => navigate("social")} aria-label="Instagram">
                <Globe2 size={18} />
              </button>
              <button onClick={() => navigate("social")} aria-label="YouTube">
                <Video size={18} />
              </button>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

function Packages({ selectPackage }: { selectPackage: (name: string) => void }) {
  return (
    <main className="page-shell">
      <div className="container">
        <SectionHeading
          eyebrow="سه سطح همراهی"
          title="پکیجی متناسب با نقطه امروزت انتخاب کن"
          text="از آموزش خودآموز تا همراهی اجرایی کامل؛ هر سطح مسیر روشن خودش را دارد."
        />
        <div className="packages-layout">
          <div className="package-grid">
            {packageData.map((item, index) => (
              <article className={`package-card ${item.tone}`} key={item.name}>
                {index === 1 && <span className="popular">انتخاب محبوب</span>}
                <div className="package-top">
                  <span className="package-dot" />
                  <h3>{item.name}</h3>
                </div>
                <p className="package-description">{item.description}</p>
                <div className="price">هزینه ثبت‌نام</div>
                <ul>
                  {item.features.map((feature) => (
                    <li key={feature}>
                      <Check size={17} /> {feature}
                    </li>
                  ))}
                </ul>
                <div className="payment-box">
                  <span>
                    <ShieldCheck size={16} /> پرداخت امن هزینه پکیج
                  </span>
                  <button
                    className={index === 1 ? "button primary full" : "button outline full"}
                    onClick={() => selectPackage(item.name)}
                  >
                    پرداخت و ثبت‌نام <ArrowLeft size={17} />
                  </button>
                </div>
              </article>
            ))}
          </div>
          <SideNote>مبلغ نهایی هر پکیج پیش از اتصال درگاه پرداخت در همین بخش درج می‌شود.</SideNote>
        </div>
      </div>
    </main>
  );
}

function Roadmap() {
  const [completed, setCompleted] = useState(23);
  const [selectedLevel, setSelectedLevel] = useState(24);
  const [chapter, setChapter] = useState(3);
  const chapterNames = [
    "کشف خود و توانمندی‌ها",
    "شکار ایده",
    "اعتبارسنجی مسئله",
    "شناخت مشتری",
    "ساخت راه‌حل",
    "مدل کسب‌وکار",
    "ورود به بازار",
    "فروش و درآمد",
    "رشد و تیم‌سازی",
    "درآمد جهانی",
  ];
  const chapterStart = (chapter - 1) * 10 + 1;
  const levels = Array.from({ length: 10 }, (_, index) => chapterStart + index);

  const finishLevel = () => {
    if (selectedLevel === completed + 1) {
      setCompleted(selectedLevel);
      if (selectedLevel % 10 === 0 && chapter < 10) setChapter(chapter + 1);
    }
  };

  return (
    <main className="game-shell">
      <div className="container">
        <div className="game-topbar">
          <div>
            <span className="eyebrow">
              <Trophy size={14} /> بازی یادگیری
            </span>
            <h2>سفر ۱۰۰ مرحله‌ای از مهارت تا کسب‌وکار جهانی</h2>
            <p>یاد بگیر، در بازار واقعی اجرا کن، بازخورد بگیر و قدم‌به‌قدم درآمدت را بساز.</p>
          </div>
          <div className="player-stats">
            <div>
              <Flame size={19} />
              <span>
                <small>روز متوالی</small>
                <strong>۷ روز</strong>
              </span>
            </div>
            <div>
              <Zap size={19} />
              <span>
                <small>امتیاز من</small>
                <strong>{(completed * 50).toLocaleString("fa-IR")} XP</strong>
              </span>
            </div>
            <div>
              <Crown size={19} />
              <span>
                <small>رتبه هفتگی</small>
                <strong>۱۲</strong>
              </span>
            </div>
          </div>
        </div>

        <div className="game-layout">
          <aside className="chapter-rail">
            <div className="rail-title">
              <Compass size={19} />
              <span>
                <small>نقشه سفر</small>
                <strong>۱۰ فصل · ۱۰۰ مرحله</strong>
              </span>
            </div>
            <div className="chapter-list">
              {chapterNames.map((name, index) => {
                const number = index + 1;
                const isDone = completed >= number * 10;
                const isLocked = completed + 1 < (number - 1) * 10 + 1;
                return (
                  <button
                    key={name}
                    disabled={isLocked}
                    className={`${chapter === number ? "active" : ""} ${isDone ? "done" : ""}`}
                    onClick={() => setChapter(number)}
                  >
                    <span>{isDone ? <Check size={15} /> : number.toLocaleString("fa-IR")}</span>
                    <div>
                      <small>فصل {number.toLocaleString("fa-IR")}</small>
                      <strong>{name}</strong>
                    </div>
                  </button>
                );
              })}
            </div>
          </aside>

          <section className="level-world">
            <div className="world-header">
              <div>
                <small>فصل {chapter.toLocaleString("fa-IR")} از ۱۰</small>
                <h3>{chapterNames[chapter - 1]}</h3>
              </div>
              <div className="world-progress">
                <span>{completed.toLocaleString("fa-IR")} / ۱۰۰</span>
                <div>
                  <i style={{ width: `${completed}%` }} />
                </div>
              </div>
            </div>

            <div className="map-area">
              <div className="map-dots" />
              <div className="level-path" />
              {levels.map((level, index) => {
                const done = level <= completed;
                const current = level === completed + 1;
                const locked = level > completed + 1;
                return (
                  <button
                    key={level}
                    disabled={locked}
                    className={`level-node node-${index + 1} ${done ? "done" : ""} ${
                      current ? "current" : ""
                    } ${selectedLevel === level ? "selected" : ""}`}
                    onClick={() => setSelectedLevel(level)}
                  >
                    <span>
                      {done ? (
                        <Check size={20} />
                      ) : locked ? (
                        <LockKeyhole size={17} />
                      ) : (
                        <Play size={18} />
                      )}
                    </span>
                    <strong>{level.toLocaleString("fa-IR")}</strong>
                    {current && <i>مرحله بعدی</i>}
                  </button>
                );
              })}
              <div className="map-landmark landmark-one">
                <Lightbulb size={22} />
              </div>
              <div className="map-landmark landmark-two">
                <Rocket size={22} />
              </div>
            </div>

            <div className="level-detail">
              <div className="level-detail-icon">
                <Award />
              </div>
              <div>
                <small>مرحله {selectedLevel.toLocaleString("fa-IR")}</small>
                <h4>[Placeholder: عنوان آموزش و مأموریت مرحله]</h4>
                <p>[Placeholder: توضیح محتوای آموزشی و خروجی اجرایی مورد انتظار کاربر]</p>
              </div>
              <div className="reward-chip">
                <Zap size={15} /> +۵۰ XP
              </div>
              <button
                className="button primary"
                disabled={selectedLevel !== completed + 1}
                onClick={finishLevel}
              >
                شروع مأموریت <ArrowLeft size={17} />
              </button>
            </div>
          </section>

          <aside className="leaderboard">
            <div className="leaderboard-title">
              <Trophy size={20} />
              <div>
                <small>لیگ سازندگان کسب‌وکار</small>
                <strong>برترین‌های این هفته</strong>
              </div>
            </div>
            <div className="league-pill">
              <Crown size={15} /> لیگ کارآفرینان
            </div>
            <div className="rank-list">
              {[
                ["۱", "[Placeholder: کاربر]", "۲۸۵۰"],
                ["۲", "[Placeholder: کاربر]", "۲۶۴۰"],
                ["۳", "[Placeholder: کاربر]", "۲۴۱۰"],
                ["۱۲", "شما", (completed * 50).toLocaleString("fa-IR")],
              ].map(([rank, name, points], index) => (
                <div
                  className={name === "شما" ? "rank-row me" : "rank-row"}
                  key={`${rank}-${index}`}
                >
                  <span className="rank-number">{rank}</span>
                  <div className="rank-avatar">
                    <UserRound size={15} />
                  </div>
                  <strong>{name}</strong>
                  <span>{points} XP</span>
                </div>
              ))}
            </div>
            <div className="weekly-challenge">
              <Target size={20} />
              <div>
                <small>چالش هفتگی</small>
                <strong>۳ مأموریت تا پاداش</strong>
                <div>
                  <span />
                </div>
              </div>
            </div>
          </aside>
        </div>
        <SideNote>
          عنوان و محتوای دقیق ۱۰۰ مرحله، قوانین امتیازدهی و اطلاعات کاربران برتر در سند مشخص نشده
          است.
        </SideNote>
      </div>
    </main>
  );
}

function Ideas() {
  const [filter, setFilter] = useState("همه");
  const visibleIdeas = useMemo(
    () => (filter === "همه" ? ideas : ideas.filter((idea) => idea.field === filter)),
    [filter],
  );
  return (
    <main className="page-shell">
      <div className="container">
        <SectionHeading
          eyebrow="ایده‌های کسب‌وکار"
          title="مدل‌های درآمدی متناسب با مهارت و تخصص تو"
          text="برای هر دانشی، مسیری به سوی بازار وجود دارد."
        />
        <div className="filter-row">
          {["همه", "مهارت", "تخصص", "دانش"].map((item) => (
            <button
              className={filter === item ? "filter active" : "filter"}
              onClick={() => setFilter(item)}
              key={item}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="ideas-layout">
          <div className="idea-grid">
            {visibleIdeas.map((idea, index) => (
              <article className="idea-card" key={idea.title}>
                <span className="idea-icon">{index % 2 ? <BookOpen /> : <Lightbulb />}</span>
                <small>{idea.field}</small>
                <h3>{idea.title}</h3>
                <div className="tag">
                  <GraduationCap size={14} /> {idea.level}
                </div>
                <button className="circle-button" aria-label="نمایش">
                  <ArrowUpLeft />
                </button>
              </article>
            ))}
          </div>
          <SideNote>
            پیشنهادها بر اساس مهارت‌ها، تجربه‌ها، علایق و بازار هدف هر کاربر شخصی‌سازی می‌شوند.
          </SideNote>
        </div>
      </div>
    </main>
  );
}

function Dashboard({ selectedPackage }: { selectedPackage: string }) {
  const [tasks, setTasks] = useState([true, true, false, false]);
  const progress = Math.round((tasks.filter(Boolean).length / tasks.length) * 100);
  return (
    <main className="dashboard-shell">
      <div className="container">
        <div className="dashboard-title">
          <div>
            <span className="eyebrow">داشبورد ساده</span>
            <h2>میزان پیشرفت کاربر</h2>
          </div>
          <div className="user-chip">
            <UserRound size={18} /> [Placeholder: نام کاربر]
          </div>
        </div>
        <div className="dashboard-grid">
          <section className="progress-panel">
            <div className="panel-head">
              <div>
                <small>حرکت کم‌خطا</small>
                <h3>از ایده تا درآمد</h3>
              </div>
              <span className="package-chip">{selectedPackage}</span>
            </div>
            <div className="big-progress">
              <div
                className="progress-ring"
                style={{ "--progress": `${progress * 3.6}deg` } as React.CSSProperties}
              >
                <div>
                  <strong>٪{progress.toLocaleString("fa-IR")}</strong>
                  <small>میزان پیشرفت کاربر</small>
                </div>
              </div>
              <div className="progress-copy">
                <span>
                  <i className="green" /> [Placeholder: تکمیل‌شده]
                </span>
                <span>
                  <i /> [Placeholder: باقی‌مانده]
                </span>
              </div>
            </div>
          </section>
          <section className="task-panel">
            <div className="panel-head">
              <div>
                <small>مسیر آموزشی</small>
                <h3>مرحله‌به‌مرحله</h3>
              </div>
              <span>
                {tasks.filter(Boolean).length.toLocaleString("fa-IR")} /{" "}
                {tasks.length.toLocaleString("fa-IR")}
              </span>
            </div>
            <div className="task-list">
              {tasks.map((checked, index) => (
                <label className={checked ? "task checked" : "task"} key={index}>
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => setTasks(tasks.map((task, i) => (i === index ? !task : task)))}
                  />
                  <span className="fake-check">{checked && <Check size={15} />}</span>
                  <span>
                    <small>
                      مرحله {String(index + 1).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)])}
                    </small>
                    <strong>[Placeholder: عنوان مرحله]</strong>
                  </span>
                  <ArrowUpLeft size={18} />
                </label>
              ))}
            </div>
          </section>
          <section className="dashboard-banner">
            <div className="banner-icon">
              <Globe2 />
            </div>
            <div>
              <small>هدف</small>
              <strong>استقلال مالی؛ از مهارت تا بازار جهانی</strong>
            </div>
            <span>[Placeholder]</span>
          </section>
          <SideNote>
            نام کاربر، مقدار اولیه پیشرفت و جزئیات فعالیت‌ها در سند در دسترس مشخص نشده است. برای
            نمایش تعامل، فعالیت‌ها قابل انتخاب هستند.
          </SideNote>
        </div>
      </div>
    </main>
  );
}

function Onboarding({
  profile,
  setProfile,
  onComplete,
}: {
  profile: ProfessionalProfile;
  setProfile: (profile: ProfessionalProfile) => void;
  onComplete: () => void;
}) {
  const [step, setStep] = useState(1);
  const fields: {
    step: number;
    key: keyof ProfessionalProfile;
    label: string;
    placeholder: string;
    type?: string;
  }[] = [
    { step: 1, key: "fullName", label: "اسم و فامیل", placeholder: "نام کامل خود را وارد کنید" },
    { step: 1, key: "email", label: "ایمیل", placeholder: "example@email.com", type: "email" },
    { step: 1, key: "field", label: "حوزه تخصص", placeholder: "مثال: طراحی، برنامه‌نویسی یا حقوق" },
    { step: 1, key: "degree", label: "سطح تجربه", placeholder: "مثال: تازه‌کار، متوسط یا حرفه‌ای" },
    { step: 2, key: "work", label: "سابقه کاری", placeholder: "تجربه‌های کاری خود را بنویسید" },
    {
      step: 2,
      key: "science",
      label: "دانش و تجربه تخصصی",
      placeholder: "آموزش، پژوهش، پروژه یا تجربه‌ای که در این حوزه دارید",
    },
    {
      step: 2,
      key: "courses",
      label: "دوره‌های آموزشی گذرانده شده",
      placeholder: "نام دوره‌های مهم را وارد کنید",
    },
    { step: 3, key: "interests", label: "علایق حرفه‌ای", placeholder: "به چه حوزه‌هایی علاقه دارید؟" },
    {
      step: 3,
      key: "concerns",
      label: "چالش‌های فعلی",
      placeholder: "مهم‌ترین دغدغه شما برای شروع چیست؟",
    },
    {
      step: 3,
      key: "skills",
      label: "مهارت‌های قابل ارائه",
      placeholder: "مهارت‌های فنی و نرم خود را بنویسید",
    },
    {
      step: 3,
      key: "strengths",
      label: "نقاط قوت حرفه‌ای",
      placeholder: "در چه کارهایی عملکرد بهتری دارید؟",
    },
  ];
  const currentFields = fields.filter((field) => field.step === step);

  return (
    <main className="onboarding-shell">
      <div className="onboarding-decor decor-one" />
      <div className="onboarding-decor decor-two" />
      <div className="container onboarding-wrap">
        <aside className="onboarding-aside">
          <Logo onClick={() => undefined} />
          <div>
            <span className="onboarding-kicker">
              <Sparkles size={15} /> شروع سفر شخصی تو
            </span>
            <h2>مسیر کارآفرینی، از شناخت خودت شروع می‌شود.</h2>
            <p>پاسخ‌های تو به یک پروفایل تخصصی تبدیل می‌شود و مسیر درآمدزایی را شخصی‌سازی می‌کند.</p>
          </div>
          <div className="onboarding-benefits">
            <span>
              <ShieldCheck size={17} /> اطلاعات امن و شفاف
            </span>
            <span>
              <Compass size={17} /> مسیر متناسب با مهارت و بازار هدف
            </span>
            <span>
              <FileText size={17} /> ساخت خودکار پروفایل حرفه‌ای
            </span>
          </div>
        </aside>
        <section className="onboarding-card">
          <div className="stepper">
            {[1, 2, 3, 4].map((number) => (
              <div className={step >= number ? "active" : ""} key={number}>
                <span>{step > number ? <Check size={15} /> : number.toLocaleString("fa-IR")}</span>
                <small>{["مشخصات", "تجربه‌ها", "شناخت تو", "مرور"][number - 1]}</small>
              </div>
            ))}
          </div>
          {step < 4 ? (
            <>
              <div className="form-heading">
                <small>مرحله {step.toLocaleString("fa-IR")} از ۴</small>
                <h3>{["اول با تو آشنا شویم", "تجربه‌های تو", "علایق و توانمندی‌ها"][step - 1]}</h3>
                <p>این اطلاعات بعداً از پروفایل حرفه‌ای تو قابل ویرایش است.</p>
              </div>
              <div className="onboarding-fields">
                {currentFields.map((field) => (
                  <label
                    className={
                      field.key === "fullName" || field.key === "email" ? "" : "wide-field"
                    }
                    key={field.key}
                  >
                    <span>{field.label}</span>
                    {step === 1 ? (
                      <input
                        type={field.type || "text"}
                        value={profile[field.key]}
                        placeholder={field.placeholder}
                        onChange={(event) =>
                          setProfile({ ...profile, [field.key]: event.target.value })
                        }
                      />
                    ) : (
                      <textarea
                        value={profile[field.key]}
                        placeholder={field.placeholder}
                        onChange={(event) =>
                          setProfile({ ...profile, [field.key]: event.target.value })
                        }
                      />
                    )}
                  </label>
                ))}
              </div>
            </>
          ) : (
            <div className="profile-preview">
              <div className="preview-avatar">
                <UserRound size={30} />
              </div>
              <div>
                <small>پروفایل حرفه‌ای تو آماده است</small>
                <h3>{profile.fullName || "[نام و نام خانوادگی]"}</h3>
                <p>
                  {profile.field || "[حوزه تخصص]"} · {profile.degree || "[سطح تجربه]"}
                </p>
              </div>
              <div className="preview-tags">
                {[profile.skills, profile.interests, profile.strengths].map((item, index) => (
                  <span key={index}>{item || `[Placeholder: مورد ${index + 1}]`}</span>
                ))}
              </div>
              <div className="preview-note">
                <Sparkles size={19} />
                مسیر پیشنهادی تو بر اساس پاسخ‌ها در حال آماده‌سازی است.
              </div>
            </div>
          )}
          <div className="form-actions">
            {step > 1 && (
              <button className="button outline" onClick={() => setStep(step - 1)}>
                <ArrowRight size={17} /> قبلی
              </button>
            )}
            <button
              className="button primary"
              onClick={() => (step === 4 ? onComplete() : setStep(step + 1))}
            >
              {step === 4 ? "ورود به پروفایل" : "ادامه"}
              <ArrowLeft size={17} />
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}

function IncomeDashboard() {
  const [period, setPeriod] = useState("این ماه");
  return (
    <main className="workspace-shell">
      <div className="container">
        <div className="workspace-heading">
          <div>
            <span className="eyebrow">
              <WalletCards size={14} /> داشبورد درآمد من
            </span>
            <h2>درآمد من</h2>
            <p>تصویر شفاف مسیر تبدیل مهارت، پروژه و کسب‌وکار به درآمد</p>
          </div>
          <div className="period-switch">
            {["این ماه", "۳ ماه", "همه"].map((item) => (
              <button
                className={period === item ? "active" : ""}
                onClick={() => setPeriod(item)}
                key={item}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
        <div className="income-grid">
          <section className="income-main">
            <div className="income-main-top">
              <div>
                <small>درآمد کل · {period}</small>
                <h3>[Placeholder: مبلغ درآمد]</h3>
                <span>
                  <TrendingUp size={15} /> [Placeholder: درصد رشد]
                </span>
              </div>
              <div className="income-orb">
                <Coins />
              </div>
            </div>
            <div className="income-chart">
              {[35, 50, 42, 68, 58, 82, 72, 91, 78, 94, 88, 100].map((height, index) => (
                <span key={index} style={{ height: `${height}%` }}>
                  <i />
                </span>
              ))}
            </div>
            <div className="chart-labels">
              <span>شروع</span>
              <span>امروز</span>
            </div>
          </section>
          <section className="income-goal-card">
            <div className="income-card-icon">
              <Target />
            </div>
            <small>هدف درآمدی</small>
            <h3>[Placeholder: هدف ماهانه]</h3>
            <div className="income-ring">
              <div>
                <strong>٪۶۴</strong>
                <small>پیشرفت</small>
              </div>
            </div>
            <button className="button outline full">ویرایش هدف</button>
          </section>
          <section className="income-sources">
            <div className="panel-head">
              <div>
                <small>منابع درآمد</small>
                <h3>درآمد از کجا می‌آید؟</h3>
              </div>
              <BarChart3 size={20} />
            </div>
            {[
              ["خدمات تخصصی", "٪۴۵", "#ee7358"],
              ["فروش محصول دیجیتال", "٪۳۰", "#3c8468"],
              ["آموزش و مشاوره", "٪۲۵", "#d3a63e"],
            ].map(([label, value, color]) => (
              <div className="source-row" key={label}>
                <span style={{ background: color }} />
                <strong>{label}</strong>
                <i />
                <b>{value}</b>
              </div>
            ))}
          </section>
          <section className="income-opportunity">
            <div>
              <Sparkles size={20} />
              <span>
                <small>پیشنهاد هوشمند</small>
                <strong>[Placeholder: فرصت درآمدی متناسب با مهارت شما]</strong>
              </span>
            </div>
            <button className="button primary">
              مشاهده فرصت <ArrowLeft size={16} />
            </button>
          </section>
          <SideNote>مبالغ، درصدها و منابع درآمد در سند در دسترس مشخص نشده است.</SideNote>
        </div>
      </div>
    </main>
  );
}

function ProfessionalProfilePage({
  profile,
  editProfile,
}: {
  profile: ProfessionalProfile;
  editProfile: () => void;
}) {
  const hasProfile = Boolean(profile.fullName);
  const resumeRows: [string, keyof ProfessionalProfile][] = [
    ["سابقه کاری", "work"],
    ["دانش و تجربه تخصصی", "science"],
    ["دوره‌های آموزشی گذرانده شده", "courses"],
    ["مهارت‌های قابل ارائه", "skills"],
    ["نقاط قوت حرفه‌ای", "strengths"],
    ["علایق حرفه‌ای", "interests"],
    ["چالش‌های فعلی", "concerns"],
  ];
  return (
    <main className="workspace-shell">
      <div className="container">
        <div className="profile-header">
          <div className="profile-identity">
            <div className="large-avatar">
              <UserRound />
              <span />
            </div>
            <div>
              <span className="profile-level">
                <Crown size={13} /> سطح ۳ · ایده‌پرداز
              </span>
              <h2>{profile.fullName || "[Placeholder: نام و نام خانوادگی]"}</h2>
              <p>
                {profile.field || "[حوزه تخصص]"} · {profile.degree || "[سطح تجربه]"}
              </p>
            </div>
          </div>
          <button className="button outline" onClick={editProfile}>
            <FileText size={17} /> {hasProfile ? "ویرایش پروفایل" : "تکمیل پروفایل"}
          </button>
        </div>
        <div className="profile-grid">
          <section className="profile-score-card">
            <div className="score-circle">
              <div>
                <strong>{hasProfile ? "۷۸" : "۲۴"}</strong>
                <small>امتیاز پروفایل</small>
              </div>
            </div>
            <h3>{hasProfile ? "پروفایل خوبی ساختی!" : "پروفایلت را کامل کن"}</h3>
            <p>پروفایل کامل‌تر، پیشنهادهای دقیق‌تر و فرصت‌های درآمدی مناسب‌تری می‌سازد.</p>
            <div className="profile-progress">
              <span style={{ width: hasProfile ? "78%" : "24%" }} />
            </div>
          </section>
          <section className="resume-card">
            <div className="resume-heading">
              <div>
                <small>پروفایل هوشمند</small>
                <h3>دارایی‌های حرفه‌ای من</h3>
              </div>
              <span>
                <Mail size={14} /> {profile.email || "[Placeholder: ایمیل]"}
              </span>
            </div>
            <div className="resume-list">
              {resumeRows.map(([label, key]) => (
                <div className="resume-row" key={key}>
                  <span>
                    {key === "skills" || key === "strengths" ? (
                      <Zap size={17} />
                    ) : key === "interests" ? (
                      <Heart size={17} />
                    ) : (
                      <BriefcaseBusiness size={17} />
                    )}
                  </span>
                  <div>
                    <small>{label}</small>
                    <p>{profile[key] || `[Placeholder: ${label}]`}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
          <section className="achievement-card">
            <div className="panel-head">
              <div>
                <small>دستاوردها</small>
                <h3>نشان‌های من</h3>
              </div>
              <Award size={20} />
            </div>
            <div className="badges-grid">
              {[
                [Lightbulb, "ایده‌پرداز"],
                [Flame, "۷ روز مداوم"],
                [Trophy, "رقابت هفتگی"],
                [LockKeyhole, "قفل‌شده"],
              ].map(([Icon, label], index) => (
                <div className={index === 3 ? "locked" : ""} key={label as string}>
                  <span>
                    <Icon size={22} />
                  </span>
                  <small>{label as string}</small>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

function ChatDashboard() {
  const [mode, setMode] = useState<"ai" | "advisor">("ai");
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "سلام! من دستیار مسیر کارآفرینی تو هستم. امروز برای تبدیل ایده‌ات به یک کسب‌وکار چه کمکی می‌توانم بکنم؟",
    },
  ]);
  const sendMessage = () => {
    if (!input.trim()) return;
    const value = input;
    setMessages([...messages, { from: "user", text: value }]);
    setInput("");
    window.setTimeout(
      () =>
        setMessages((current) => [
          ...current,
          {
            from: "bot",
            text:
              mode === "ai"
                ? "[Placeholder: پاسخ شخصی‌سازی‌شده هوش مصنوعی بر اساس پروفایل حرفه‌ای کاربر]"
                : "[Placeholder: پیام برای مشاور مجموعه ارسال شد]",
          },
        ]),
      450,
    );
  };
  return (
    <main className="chat-shell">
      <div className="container chat-wrap">
        <aside className="chat-sidebar">
          <div className="chat-brand">
            <span>
              <MessageCircle />
            </span>
            <div>
              <small>مرکز گفتگو</small>
              <strong>همراه تو، هر لحظه</strong>
            </div>
          </div>
          <button className={mode === "ai" ? "active" : ""} onClick={() => setMode("ai")}>
            <span className="ai-icon">
              <Sparkles size={18} />
            </span>
            <div>
              <strong>دستیار هوش مصنوعی</strong>
              <small>پاسخ سریع · آنلاین</small>
            </div>
          </button>
          <button className={mode === "advisor" ? "active" : ""} onClick={() => setMode("advisor")}>
            <span>
              <UserRound size={18} />
            </span>
            <div>
              <strong>مشاور مجموعه</strong>
              <small>[Placeholder: زمان پاسخ]</small>
            </div>
          </button>
          <div className="chat-tip">
            <Lightbulb size={17} />
            <p>هرچه پروفایلت کامل‌تر باشد، پاسخ‌های دقیق‌تری دریافت می‌کنی.</p>
          </div>
        </aside>
        <section className="chat-panel">
          <div className="chat-panel-head">
            <div>
              <span className={mode === "ai" ? "ai-avatar" : "advisor-avatar"}>
                {mode === "ai" ? <Sparkles /> : <UserRound />}
                <i />
              </span>
              <div>
                <strong>{mode === "ai" ? "دستیار هوش مصنوعی جابینکست" : "مشاور مجموعه"}</strong>
                <small>{mode === "ai" ? "آنلاین · پاسخ فوری" : "[Placeholder: وضعیت مشاور]"}</small>
              </div>
            </div>
            <button aria-label="جستجو">
              <Search size={19} />
            </button>
          </div>
          <div className="chat-messages">
            <span className="chat-date">امروز</span>
            {messages.map((message, index) => (
              <div className={`chat-message ${message.from}`} key={index}>
                {message.from === "bot" && (
                  <span>{mode === "ai" ? <Sparkles size={16} /> : <UserRound size={16} />}</span>
                )}
                <p>{message.text}</p>
              </div>
            ))}
            {messages.length === 1 && (
              <div className="quick-questions">
                {[
                  "چطور ایده‌ام را اعتبارسنجی کنم؟",
                  "مهارت‌های من چه درآمدی می‌سازند؟",
                  "مرحله بعدی من چیست؟",
                ].map((question) => (
                  <button key={question} onClick={() => setInput(question)}>
                    {question}
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="chat-input-box">
            <button aria-label="افزودن فایل">
              <FileText size={19} />
            </button>
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => event.key === "Enter" && sendMessage()}
              placeholder="سؤالت را بنویس..."
            />
            <button className="send-button" onClick={sendMessage} disabled={!input.trim()}>
              <Send size={19} />
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}

function ArticlesDashboard() {
  const [category, setCategory] = useState("همه");
  const categories = ["همه", "ایده و اعتبارسنجی", "فروش", "رشد", "سرمایه‌گذاری"];
  const articleItems = [
    ["ایده و اعتبارسنجی", "چطور قبل از ساخت محصول، ایده خود را اعتبارسنجی کنیم؟", "۸ دقیقه"],
    ["فروش", "چطور از مهارت فعلی‌مان اولین درآمد را بسازیم؟", "۶ دقیقه"],
    ["رشد", "ساختن یک تیم کوچک که واقعاً نتیجه می‌سازد", "۱۰ دقیقه"],
    ["سرمایه‌گذاری", "آنچه باید قبل از گفتگو با سرمایه‌گذار بدانید", "۷ دقیقه"],
    ["فروش", "تبدیل تخصص به یک پیشنهاد واضح و قابل فروش", "۵ دقیقه"],
    ["رشد", "از بازار ایران تا اولین مشتری جهانی", "۹ دقیقه"],
  ];
  const visible =
    category === "همه" ? articleItems : articleItems.filter((item) => item[0] === category);
  return (
    <main className="workspace-shell">
      <div className="container">
        <div className="workspace-heading articles-heading">
          <div>
            <span className="eyebrow">
              <BookOpen size={14} /> کتابخانه رشد
            </span>
            <h2>مقالات آموزشی</h2>
            <p>دانش کاربردی برای حرکت کم‌خطا از ایده تا درآمد</p>
          </div>
          <label className="article-search">
            <Search size={17} />
            <input placeholder="جستجو در مقالات..." />
          </label>
        </div>
        <div className="article-categories">
          {categories.map((item) => (
            <button
              className={category === item ? "active" : ""}
              onClick={() => setCategory(item)}
              key={item}
            >
              {item}
            </button>
          ))}
        </div>
        <article className="featured-article">
          <div className="featured-visual">
            <Rocket size={54} />
            <span>راهنمای ویژه</span>
          </div>
          <div>
            <span className="article-tag">از مهارت به درآمد</span>
            <h3>نقشه راه ساخت کسب‌وکار از تخصصی که امروز داری</h3>
            <p>راهنمای مرحله‌به‌مرحله برای تبدیل مهارت و دانش به کسب‌وکاری مستقل با بازار جهانی.</p>
            <button className="text-button">
              مطالعه مقاله <ArrowLeft size={17} />
            </button>
          </div>
        </article>
        <div className="articles-grid">
          {visible.map(([tag, title, time], index) => (
            <article className="article-card" key={title}>
              <div className={`article-cover cover-${(index % 3) + 1}`}>
                {index % 3 === 0 ? (
                  <Lightbulb />
                ) : index % 3 === 1 ? (
                  <TrendingUp />
                ) : (
                  <UsersRound />
                )}
                <span>{String(index + 1).padStart(2, "0")}</span>
              </div>
              <div className="article-body">
                <span className="article-tag">{tag}</span>
                <h3>{title}</h3>
                <div>
                  <span>
                    <Clock3 size={14} /> {time}
                  </span>
                  <button aria-label="مطالعه">
                    <ArrowUpLeft size={18} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}

function AboutPage({ navigate }: { navigate: (page: Page) => void }) {
  return (
    <main className="about-shell">
      <div className="container">
        <div className="about-hero">
          <span className="eyebrow">درباره ما</span>
          <h2>ما فاصله میان چیزی که بلدی و درآمدی که شایسته آنی را کوتاه می‌کنیم.</h2>
          <p>
            jobinext.com برای هر کسی ساخته شده که مهارت، تخصص یا دانشی دارد و می‌خواهد آن را به
            درآمدی پایدار و کسب‌وکاری مستقل در سطح جهانی تبدیل کند.
          </p>
          <button className="button primary large" onClick={() => navigate("access")}>
            سفر من را شروع کن <ArrowLeft size={18} />
          </button>
        </div>
        <div className="about-values">
          {[
            [Compass, "مسیر روشن", "حرکت مرحله‌به‌مرحله و کم‌خطا از ایده تا درآمد"],
            [ShieldCheck, "اعتماد و شفافیت", "تصمیم‌گیری آگاهانه در مسیر مالی و سرمایه‌گذاری"],
            [Globe2, "نگاه جهانی", "ساخت کسب‌وکاری که توان رشد در سطح جهانی دارد"],
          ].map(([Icon, title, text]) => (
            <div key={title as string}>
              <span>
                <Icon size={24} />
              </span>
              <h3>{title as string}</h3>
              <p>{text as string}</p>
            </div>
          ))}
        </div>
        <div className="about-story">
          <div>
            <small>چرا جابینکست؟</small>
            <h3>آنچه امروز بلدی، می‌تواند نقطه شروع کسب‌وکار فردای تو باشد.</h3>
          </div>
          <div className="story-stats">
            <span>
              <strong>۱۰۰</strong>
              مرحله آموزشی
            </span>
            <span>
              <strong>۳</strong>
              سطح همراهی
            </span>
            <span>
              <strong>۱</strong>
              مسیر شخصی
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}

function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <main className="workspace-shell">
      <div className="container contact-layout">
        <div className="contact-copy">
          <span className="eyebrow">ارتباط با ما</span>
          <h2>سؤال داری؟ گفت‌وگو را از همین‌جا شروع کن.</h2>
          <p>تیم jobinext.com برای پاسخ به پرسش‌های مسیر آموزشی، ثبت‌نام و منتورینگ همراه تو است.</p>
          <div className="contact-ways">
            <div>
              <span>
                <Mail />
              </span>
              <div>
                <small>ایمیل</small>
                <strong>[Placeholder: ایمیل مجموعه]</strong>
              </div>
            </div>
            <div>
              <span>
                <Phone />
              </span>
              <div>
                <small>تلفن</small>
                <strong>[Placeholder: شماره تماس]</strong>
              </div>
            </div>
            <div>
              <span>
                <Clock3 />
              </span>
              <div>
                <small>ساعت پاسخگویی</small>
                <strong>[Placeholder: زمان پاسخگویی]</strong>
              </div>
            </div>
          </div>
        </div>
        <form
          className="contact-form"
          onSubmit={(event) => {
            event.preventDefault();
            setSent(true);
          }}
        >
          <div>
            <label>
              نام و نام خانوادگی
              <input required placeholder="نام کامل" />
            </label>
            <label>
              ایمیل
              <input required type="email" placeholder="example@email.com" />
            </label>
          </div>
          <label>
            موضوع
            <input required placeholder="موضوع پیام" />
          </label>
          <label>
            پیام شما
            <textarea required placeholder="چطور می‌توانیم کمک کنیم؟" />
          </label>
          <button className="button primary" type="submit">
            {sent ? <Check size={18} /> : <Send size={18} />}
            {sent ? "پیام شما ثبت شد" : "ارسال پیام"}
          </button>
        </form>
      </div>
    </main>
  );
}

function SocialDashboard() {
  return (
    <main className="social-shell">
      <div className="container">
        <div className="social-heading">
          <span className="eyebrow">شبکه‌های اجتماعی</span>
          <h2>یادگیری وقتی قدرتمندتر است که با هم پیش برویم.</h2>
          <p>به جامعه متخصصان، سازندگان و کارآفرینان جابینکست بپیوندید.</p>
        </div>
        <div className="social-grid">
          {[
            [
              BriefcaseBusiness,
              "LinkedIn",
              "محتوای حرفه‌ای، فرصت‌ها و ارتباط با اکوسیستم",
              "linkedin",
            ],
            [Globe2, "Instagram", "آموزش‌های کوتاه، داستان مسیر کاربران و پشت صحنه", "instagram"],
            [Video, "YouTube", "ویدئوهای آموزشی، وبینارها و گفتگو با کارآفرینان", "youtube"],
          ].map(([Icon, title, text, network]) => (
            <article className={`social-card ${network}`} key={title as string}>
              <span className="social-icon">
                <Icon size={27} />
              </span>
              <small>jobinext.com</small>
              <h3>{title as string}</h3>
              <p>{text as string}</p>
              <strong>[Placeholder: شناسه شبکه اجتماعی]</strong>
              <button className="button outline full">
                دنبال کردن <ExternalLink size={16} />
              </button>
            </article>
          ))}
        </div>
        <div className="social-community">
          <div>
            <UsersRound />
            <span>
              <small>جامعه سازندگان</small>
              <strong>تجربه‌ها را به اشتراک بگذار، همکار پیدا کن و جهانی رشد کن.</strong>
            </span>
          </div>
          <button className="button primary">پیوستن به جامعه</button>
        </div>
      </div>
    </main>
  );
}

function MentoringDashboard() {
  const [view, setView] = useState<"upcoming" | "history">("upcoming");
  const [selectedSlot, setSelectedSlot] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const slots = ["[Placeholder: زمان ۱]", "[Placeholder: زمان ۲]", "[Placeholder: زمان ۳]"];

  const submitMessage = () => {
    if (!message.trim()) return;
    setSent(true);
    setMessage("");
    window.setTimeout(() => setSent(false), 2200);
  };

  return (
    <main className="mentoring-shell">
      <div className="container">
        <div className="mentoring-hero">
          <div>
            <span className="eyebrow">داشبورد منتورینگ</span>
            <h2>کارآفرین همیار در مسیر از ایده تا درآمد</h2>
            <p>مشاوره ماهانه برای حرکت کم‌خطا و ساخت کسب‌وکار مستقل</p>
          </div>
          <div className="mentoring-status">
            <span className="status-dot" />
            <div>
              <small>وضعیت منتورینگ</small>
              <strong>[Placeholder: وضعیت]</strong>
            </div>
          </div>
        </div>

        <div className="mentoring-grid">
          <section className="mentor-card">
            <div className="mentor-cover">
              <div className="mentor-avatar">
                <UserRound size={30} />
              </div>
              <span className="online-badge">[Placeholder]</span>
            </div>
            <div className="mentor-info">
              <small>کارآفرین همیار</small>
              <h3>[Placeholder: نام منتور]</h3>
              <p>[Placeholder: تخصص و سابقه منتور]</p>
              <div className="mentor-metrics">
                <span>
                  <UsersRound size={16} />
                  <strong>[Placeholder]</strong>
                  کارآفرین
                </span>
                <span>
                  <Video size={16} />
                  <strong>[Placeholder]</strong>
                  جلسه
                </span>
              </div>
              <button className="button outline full" onClick={() => setView("upcoming")}>
                <MessageCircle size={17} /> ارتباط با کارآفرین همیار
              </button>
            </div>
          </section>

          <section className="session-panel">
            <div className="panel-head session-heading">
              <div>
                <small>مشاوره ماهانه</small>
                <h3>جلسه‌های منتورینگ</h3>
              </div>
              <div className="session-tabs">
                <button
                  className={view === "upcoming" ? "active" : ""}
                  onClick={() => setView("upcoming")}
                >
                  پیش‌رو
                </button>
                <button
                  className={view === "history" ? "active" : ""}
                  onClick={() => setView("history")}
                >
                  گذشته
                </button>
              </div>
            </div>

            {view === "upcoming" ? (
              <>
                <div className="next-session">
                  <div className="calendar-tile">
                    <CalendarDays size={22} />
                    <strong>[Placeholder]</strong>
                  </div>
                  <div className="next-session-copy">
                    <small>جلسه بعدی</small>
                    <strong>[Placeholder: موضوع جلسه]</strong>
                    <span>
                      <Clock3 size={14} /> [Placeholder: تاریخ و ساعت]
                    </span>
                  </div>
                  <button className="button primary">
                    <Video size={17} /> ورود به جلسه
                  </button>
                </div>

                <div className="booking-box">
                  <div className="booking-title">
                    <div>
                      <small>زمان‌بندی</small>
                      <strong>انتخاب زمان مشاوره ماهانه</strong>
                    </div>
                    <CalendarDays size={20} />
                  </div>
                  <div className="slot-grid">
                    {slots.map((slot) => (
                      <button
                        key={slot}
                        className={selectedSlot === slot ? "slot active" : "slot"}
                        onClick={() => setSelectedSlot(slot)}
                      >
                        <Clock3 size={14} />
                        {slot}
                      </button>
                    ))}
                  </div>
                  <button
                    className="button primary full"
                    disabled={!selectedSlot}
                    onClick={() => setSelectedSlot("[Placeholder: ثبت شد]")}
                  >
                    {selectedSlot === "[Placeholder: ثبت شد]" ? (
                      <>
                        <Check size={17} /> [Placeholder: ثبت شد]
                      </>
                    ) : (
                      <>
                        ثبت جلسه <ArrowLeft size={17} />
                      </>
                    )}
                  </button>
                </div>
              </>
            ) : (
              <div className="session-history">
                {[1, 2, 3].map((item) => (
                  <div className="history-row" key={item}>
                    <span className="history-icon">
                      <Check size={16} />
                    </span>
                    <div>
                      <small>[Placeholder: تاریخ جلسه]</small>
                      <strong>[Placeholder: موضوع جلسه {item.toLocaleString("fa-IR")}]</strong>
                    </div>
                    <button>مشاهده یادداشت‌ها</button>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="mentor-message-panel">
            <div className="message-heading">
              <div className="message-icon">
                <MessageCircle size={20} />
              </div>
              <div>
                <small>پرسش از منتور</small>
                <strong>ارتباط با کارآفرین همیار</strong>
              </div>
              <span>[Placeholder: زمان پاسخ]</span>
            </div>
            <div className="message-input">
              <input
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                onKeyDown={(event) => event.key === "Enter" && submitMessage()}
                placeholder="[Placeholder: متن پرسش]"
                aria-label="متن پرسش"
              />
              <button onClick={submitMessage} disabled={!message.trim()} aria-label="ارسال">
                {sent ? <Check size={19} /> : <Send size={19} />}
              </button>
            </div>
            {sent && <p className="sent-message">[Placeholder: پیام ارسال شد]</p>}
          </section>

          <section className="mentoring-goal">
            <div>
              <Target size={22} />
              <span>
                <small>هدف این ماه</small>
                <strong>[Placeholder: هدف تعیین‌شده با منتور]</strong>
              </span>
            </div>
            <div className="goal-progress">
              <span style={{ width: "64%" }} />
            </div>
            <strong>٪۶۴</strong>
          </section>

          <SideNote>
            نام منتور، زمان جلسه‌ها، موضوع مشاوره، وضعیت منتورینگ و زمان پاسخ در سند در دسترس مشخص
            نشده است.
          </SideNote>
        </div>
      </div>
    </main>
  );
}

function AccessGate({ onUnlock }: { onUnlock: () => void }) {
  const [code, setCode] = useState("");
  const [error, setError] = useState(false);

  const unlock = (event: React.FormEvent) => {
    event.preventDefault();
    if (code.trim().toUpperCase() === "JOBI-1404") {
      setError(false);
      onUnlock();
    } else {
      setError(true);
    }
  };

  return (
    <main className="access-shell">
      <div className="access-glow glow-one" />
      <div className="access-glow glow-two" />
      <section className="access-card">
        <div className="access-icon">
          <LockKeyhole />
        </div>
        <span className="eyebrow">ورود امن دانش‌پژوه</span>
        <h2>رمز اختصاصی خودت را وارد کن</h2>
        <p>
          صفحه ثبت‌نام فقط برای افرادی نمایش داده می‌شود که رمز شخصی صادرشده از جابینکست را دارند.
        </p>
        <form onSubmit={unlock}>
          <label>
            رمز ورود اختصاصی
            <div className={error ? "access-input invalid" : "access-input"}>
              <LockKeyhole size={18} />
              <input
                value={code}
                onChange={(event) => {
                  setCode(event.target.value);
                  setError(false);
                }}
                placeholder="مثال: JOBI-1404"
                dir="ltr"
                autoFocus
              />
            </div>
          </label>
          {error && <span className="access-error">رمز واردشده معتبر نیست. دوباره تلاش کن.</span>}
          <button className="button primary large full" type="submit">
            تأیید و نمایش ثبت‌نام <ArrowLeft size={18} />
          </button>
        </form>
        <div className="demo-code">
          <Sparkles size={15} />
          رمز نسخه نمایشی: <strong dir="ltr">JOBI-1404</strong>
        </div>
      </section>
    </main>
  );
}

function ExperiencesHub({ openExperience }: { openExperience: (id: ExperienceId) => void }) {
  return (
    <main className="experience-shell">
      <div className="experience-hero">
        <div className="container experience-hero-inner">
          <div>
            <span className="experience-kicker">
              <Sparkles size={16} /> فراتر از یک دوره آموزشی
            </span>
            <h2>
              اینجا هر مسیر،
              <br />
              به یک <em>تجربه واقعی</em> می‌رسد.
            </h2>
            <p>
              از توسعه فردی و چالش‌های عملی تا همکاری تجاری، معرفی محصول و روایت موفقیت؛ اکوسیستم
              جابینکست برای حرکت ساخته شده است.
            </p>
          </div>
          <div className="experience-score">
            <strong>{experienceData.length.toLocaleString("fa-IR")}</strong>
            <span>داشبورد تخصصی</span>
            <i />
            <small>یک اکوسیستم یکپارچه برای رشد</small>
          </div>
        </div>
      </div>
      <div className="container experience-grid">
        {experienceData.map((item, index) => {
          const Icon = item.icon;
          return (
            <button
              className={`experience-card ${item.color}`}
              key={item.id}
              onClick={() => openExperience(item.id)}
            >
              <span className="experience-number">{String(index + 1).padStart(2, "0")}</span>
              {item.paid && (
                <span className="paid-badge">
                  <LockKeyhole size={12} /> دسترسی ویژه
                </span>
              )}
              <span className="experience-icon">
                <Icon />
              </span>
              <small>{item.eyebrow}</small>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <div>
                <strong>{item.metric}</strong>
                <ArrowUpLeft size={20} />
              </div>
            </button>
          );
        })}
      </div>
    </main>
  );
}

function ExperienceSpecialContent({ id }: { id: ExperienceId }) {
  const [selected, setSelected] = useState("");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    "کسی تجربه ورود به بازار کشورهای همسایه را دارد؟",
    "برای چالش اعتبارسنجی این هفته دنبال هم‌تیمی هستم.",
  ]);

  if (id === "tours") {
    return (
      <section className="special-panel">
        <div className="special-head">
          <div>
            <small>تقویم تجربه‌های میدانی</small>
            <h3>تورهای تجاری–آموزشی پیش‌رو</h3>
          </div>
          <Globe2 />
        </div>
        <div className="tour-list">
          {[
            ["بازدید از کارخانه نوآوری", "تهران", "۱۸ خرداد"],
            ["تور بازار و فروش B2B", "اصفهان", "۲۵ خرداد"],
            ["اکوسیستم صادرات دیجیتال", "آنلاین و حضوری", "۸ تیر"],
          ].map(([title, place, date]) => (
            <article key={title}>
              <span>
                <CalendarDays size={18} />
              </span>
              <div>
                <strong>{title}</strong>
                <small>
                  {place} · {date}
                </small>
              </div>
              <button className="button outline" onClick={() => setSelected(title)}>
                {selected === title ? <Check size={16} /> : <ArrowLeft size={16} />}
                {selected === title ? "رزرو شد" : "رزرو تور"}
              </button>
            </article>
          ))}
        </div>
      </section>
    );
  }

  if (id === "open-learning") {
    return (
      <section className="special-panel">
        <div className="special-head">
          <div>
            <small>فروشگاه آموزش آزاد</small>
            <h3>امروز چه چیزی یاد می‌گیری؟</h3>
          </div>
          <GraduationCap />
        </div>
        <div className="course-market">
          {[
            ["هوش مصنوعی برای کسب‌وکارهای کوچک", "۶ قسمت", "۴۹۰ هزار تومان"],
            ["اصول مذاکره در بازار امروز", "۴ قسمت", "۳۲۰ هزار تومان"],
            ["ساخت برند شخصی با محتوای کوتاه", "۸ قسمت", "۶۴۰ هزار تومان"],
          ].map(([title, episodes, price], index) => (
            <article key={title}>
              <span className={`course-cover course-${index + 1}`}>
                {index === 0 ? <Sparkles /> : index === 1 ? <Handshake /> : <Megaphone />}
              </span>
              <small>{episodes} · آموزش چندقسمتی</small>
              <h4>{title}</h4>
              <div>
                <strong>{price}</strong>
                <button onClick={() => setSelected(title)}>
                  {selected === title ? <Check size={16} /> : <WalletCards size={16} />}
                  {selected === title ? "خریداری شد" : "خرید دوره"}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    );
  }

  if (id === "peer-chat") {
    const send = () => {
      if (!message.trim()) return;
      setMessages([...messages, message]);
      setMessage("");
    };
    return (
      <section className="special-panel community-room">
        <div className="special-head">
          <div>
            <small>اتاق عمومی اعضای دوره و چالش</small>
            <h3>گفت‌وگوی کارآفرینان جابینکست</h3>
          </div>
          <span className="live-chip">۱۲۸ نفر آنلاین</span>
        </div>
        <div className="room-messages">
          {messages.map((text, index) => (
            <div
              className={index === messages.length - 1 && messages.length > 2 ? "mine" : ""}
              key={index}
            >
              <span>
                <UserRound size={16} />
              </span>
              <div>
                <small>
                  {index === messages.length - 1 && messages.length > 2
                    ? "شما"
                    : `عضو ${index + 1}`}
                </small>
                <p>{text}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="room-input">
          <input
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            onKeyDown={(event) => event.key === "Enter" && send()}
            placeholder="پیام خود را برای اعضای شبکه بنویسید..."
          />
          <button onClick={send} disabled={!message.trim()}>
            <Send size={18} />
          </button>
        </div>
      </section>
    );
  }

  if (id === "members") {
    return (
      <section className="special-panel">
        <div className="special-head">
          <div>
            <small>دایرکتوری تخصصی اعضا</small>
            <h3>کارآفرینان و شرکت‌کنندگان را پیدا کن</h3>
          </div>
          <label className="member-search">
            <Search size={16} />
            <input placeholder="جست‌وجوی نام یا تخصص..." />
          </label>
        </div>
        <div className="member-grid">
          {[
            ["سارا احمدی", "توسعه محصول", "هم‌بنیان‌گذار"],
            ["امیر رضایی", "فروش B2B", "کارآفرین"],
            ["نگار محمدی", "برند و محتوا", "شرکت‌کننده طلایی"],
            ["علی کریمی", "تجارت الکترونیک", "منتور"],
          ].map(([name, field, role]) => (
            <article key={name}>
              <span>
                <UserRound />
              </span>
              <small>{role}</small>
              <h4>{name}</h4>
              <p>{field}</p>
              <button onClick={() => setSelected(name)}>
                {selected === name ? <Check size={15} /> : <MessageCircle size={15} />}
                {selected === name ? "درخواست ارسال شد" : "درخواست ارتباط"}
              </button>
            </article>
          ))}
        </div>
      </section>
    );
  }

  return null;
}

function ExperienceDashboard({ id, back }: { id: ExperienceId; back: () => void }) {
  const item = experienceData.find((entry) => entry.id === id) ?? experienceData[0];
  const Icon = item.icon;
  const [active, setActive] = useState(0);
  const [done, setDone] = useState(false);
  const [unlocked, setUnlocked] = useState(!item.paid);

  return (
    <main className={`detail-shell ${item.color}`}>
      <div className="container">
        <button className="detail-back" onClick={back}>
          <ArrowRight size={17} /> بازگشت به همه داشبوردها
        </button>
        <div className="detail-hero">
          <div className="detail-copy">
            <span className="detail-icon">
              <Icon />
            </span>
            <small>{item.eyebrow}</small>
            <h2>{item.title}</h2>
            <p>{item.description}</p>
            <button
              className="button primary large"
              onClick={() => (item.paid && !unlocked ? setUnlocked(true) : setDone(true))}
            >
              {item.paid && !unlocked ? (
                <LockKeyhole size={18} />
              ) : done ? (
                <Check size={18} />
              ) : (
                <Rocket size={18} />
              )}
              {item.paid && !unlocked
                ? "پرداخت و فعال‌سازی دسترسی"
                : done
                  ? "درخواست شما ثبت شد"
                  : "شروع این مسیر"}
            </button>
          </div>
          <div className="detail-meter">
            <div>
              <strong>{item.metric}</strong>
              <span>{item.paid && !unlocked ? "دسترسی قفل‌شده" : "مسیر ویژه جابینکست"}</span>
            </div>
            <div className="detail-orbit">
              <Icon />
              <i />
              <i />
            </div>
          </div>
        </div>
        {item.paid && !unlocked ? (
          <section className="premium-gate">
            <span>
              <LockKeyhole />
            </span>
            <div>
              <small>دسترسی حرفه‌ای</small>
              <h3>این داشبورد پس از پرداخت برای شما فعال می‌شود.</h3>
              <p>
                با فعال‌سازی، به تمام امکانات ارتباطی، پروفایل‌ها و شبکه تخصصی اعضای جابینکست دسترسی
                خواهید داشت.
              </p>
            </div>
            <button className="button primary" onClick={() => setUnlocked(true)}>
              <WalletCards size={17} /> پرداخت هزینه دسترسی
            </button>
          </section>
        ) : (
          <>
            <ExperienceSpecialContent id={id} />
            <div className="detail-content">
              <section className="detail-steps">
                <div className="detail-section-head">
                  <span>مسیر پیشنهادی</span>
                  <h3>قدم بعدی تو همین‌جاست</h3>
                </div>
                {item.items.map((label, index) => (
                  <button
                    className={active === index ? "active" : ""}
                    onClick={() => setActive(index)}
                    key={label}
                  >
                    <span>{(index + 1).toLocaleString("fa-IR")}</span>
                    <div>
                      <small>
                        گام {String(index + 1).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)])}
                      </small>
                      <strong>{label}</strong>
                    </div>
                    {active === index ? <BadgeCheck /> : <ChevronLeft />}
                  </button>
                ))}
              </section>
              <aside className="detail-action">
                <span>
                  <Sparkles />
                </span>
                <small>پیشنهاد هوشمند برای تو</small>
                <h3>{item.items[active]}</h3>
                <p>
                  این بخش در نسخه نهایی با اطلاعات پروفایل، سطح مهارت و هدف کسب‌وکار شما شخصی‌سازی
                  می‌شود.
                </p>
                <div className="detail-progress">
                  <span style={{ width: `${35 + active * 25}%` }} />
                </div>
                <strong>آمادگی مسیر: ٪{(35 + active * 25).toLocaleString("fa-IR")}</strong>
              </aside>
            </div>
          </>
        )}
      </div>
    </main>
  );
}


function Guide({navigate}: {navigate:(page:Page)=>void}) {
 const sections: {id:Page; title:string; detail:string}[] = [
 {id:"home",title:"خانه",detail:"برای شروع و مشاهده خدمات و مسیرهای اصلی به خانه مراجعه کنید."},
 {id:"roadmap",title:"نقشه راه",detail:"برای یادگیری گام‌به‌گام و اجرای تمرین‌ها، دوره ۱۰۰ مرحله‌ای را تهیه کنید."},
 {id:"packages",title:"پکیج‌ها",detail:"برای مقایسه خدمات و انتخاب بسته متناسب با نیازتان."},
 {id:"experiences",title:"داشبوردها",detail:"برای استفاده از ابزارهای رشد، ارتباطات و امکانات تخصصی."},
 {id:"articles",title:"مقالات آموزشی",detail:"برای مطالعه و افزایش دانش در هر زمان."},
 {id:"profile",title:"پروفایل",detail:"برای مشاهده و به‌روزرسانی اطلاعات حرفه‌ای خود."}];
 return <main className="container" style={{padding:"48px 16px"}}><h2>راهنمای شروع Jobinext</h2><p>پس از تکمیل پروفایل، از خانه شروع کنید و بر اساس هدف خود بخش مناسب را انتخاب کنید. منوی سه نقطه همیشه در دسترس شماست.</p><div style={{display:"grid",gap:16,gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",margin:"24px 0"}}>{sections.map(x=><section key={x.id} style={{border:"1px solid #ddd",borderRadius:16,padding:20}}><h3>{x.title}</h3><p>{x.detail}</p><button className="button primary" onClick={()=>navigate(x.id)}>ورود به بخش</button></section>)}</div><button className="button primary" onClick={()=>navigate("home")}>شروع از خانه</button></main>;
}
function CoursePurchase(){
 const [plan,setPlan]=useState(0);
 const money=(n:number)=>n.toLocaleString("fa-IR")+" تومان";
 return <main className="container" style={{padding:"48px 16px",maxWidth:800}}><LockKeyhole size={36}/><h2>سفر ۱۰۰ مرحله‌ای از مهارت تا کسب‌وکار</h2><p>دسترسی به دوره پس از تأیید پرداخت در حساب کاربری فعال می‌شود.</p><h3>قیمت کل: {money(200000000)}</h3><fieldset style={{display:"grid",gap:12,margin:"24px 0",padding:16,border:"1px solid #ddd",borderRadius:12}}><legend>روش پرداخت</legend>{[0,6,12].map(n=><label key={n}><input type="radio" name="plan" checked={plan===n} onChange={()=>setPlan(n)}/> {n===0?"نقدی":n.toLocaleString("fa-IR")+" ماهه بدون سود"}</label>)}</fieldset><p>پرداخت اولیه: {money(plan===0?200000000:50000000)}</p>{plan>0&&<><p>مبلغ هر قسط: {money(150000000/plan)}</p><p>دسترسی پس از تأیید پیش‌پرداخت فعال می‌شود؛ اقساط معوق می‌توانند موجب محدودیت دسترسی شوند.</p></>}<button className="button primary" disabled>پرداخت آنلاین (در انتظار اتصال درگاه)</button><p role="status">درگاه بانکی هنوز فعال نیست. در این نسخه هیچ وجهی دریافت نمی‌شود.</p></main>;
}

function App() {
  const [page, setPage] = useState<Page>("home");
  const [selectedPackage, setSelectedPackage] = useState("نقره‌ای");
  const [toast, setToast] = useState("");
  const [profile, setProfile] = useState<ProfessionalProfile>(emptyProfile);
  const [experience, setExperience] = useState<ExperienceId>("partnership");

  const navigate = (next: Page) => {
    setPage(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const selectPackage = (name: string) => {
    setSelectedPackage(name);
    setToast(`پکیج ${name} انتخاب شد`);
    window.setTimeout(() => {
      setToast("");
      navigate("access");
    }, 900);
  };

  const openExperience = (id: ExperienceId) => {
    setExperience(id);
    navigate("experience");
  };

  return (
    <div dir="rtl">
      <Header page={page} navigate={navigate} />
      {page === "home" && <Home navigate={navigate} />}
      {page === "packages" && <Packages selectPackage={selectPackage} />}
      {page === "roadmap" && <CoursePurchase />}
      {page === "guide" && <Guide navigate={navigate} />}
      {page === "ideas" && <Ideas />}
      {page === "dashboard" && <Dashboard selectedPackage={selectedPackage} />}
      {page === "mentoring" && <MentoringDashboard />}
      {page === "income" && <IncomeDashboard />}
      {page === "profile" && (
        <ProfessionalProfilePage profile={profile} editProfile={() => navigate("onboarding")} />
      )}
      {page === "chat" && <ChatDashboard />}
      {page === "articles" && <ArticlesDashboard />}
      {page === "about" && <AboutPage navigate={navigate} />}
      {page === "contact" && <ContactPage />}
      {page === "social" && <SocialDashboard />}
      {page === "access" && <AccessGate onUnlock={() => navigate("onboarding")} />}
      {page === "experiences" && <ExperiencesHub openExperience={openExperience} />}
      {page === "experience" && (
        <ExperienceDashboard id={experience} back={() => navigate("experiences")} />
      )}
      {page === "onboarding" && (
        <Onboarding
          profile={profile}
          setProfile={setProfile}
          onComplete={() => navigate("guide")}
        />
      )}
      {toast && (
        <div className="toast">
          <Check size={18} /> {toast}
        </div>
      )}
    </div>
  );
}

// Keep the existing site separate until real authentication is connected.
export { App as SitePreview };
export { default } from "./AuthScreen";
