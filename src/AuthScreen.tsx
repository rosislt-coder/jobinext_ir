import { useState, type FormEvent } from "react";
import { ArrowLeft, ArrowUpLeft } from "lucide-react";
import "./auth.css";

type Step = "entry" | "forgot" | "reset" | "verify" | "code" | "done";
const digits = (s: string) => s.replace(/[۰-۹٠-٩]/g, (c) => String(c.charCodeAt(0) & 15));

export default function AuthScreen() {
  const [signup, setSignup] = useState(false);
  const [phone, setPhone] = useState(false);
  const [step, setStep] = useState<Step>("entry");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [note, setNote] = useState("");
  const entry = step === "entry";
  const titles = {
    entry: signup ? "ساخت حساب رایگان" : "ورود به حساب",
    forgot: "فراموشی رمز عبور",
    reset: "رمز عبور جدید",
    verify: "تأیید ایمیل",
    code: "تأیید شماره موبایل",
    done: "پایان پیش‌نمایش",
  };
  const hints = {
    entry: "یکی از دو روش زیر را انتخاب کنید.",
    forgot: "برای مشاهده مسیر بازیابی، ایمیل نمونه را وارد کنید.",
    reset: "رمزی با حداقل ۸ نویسه انتخاب کنید.",
    verify: "در نسخه اصلی، لینک تأیید به ایمیل شما می‌رسد.",
    code: "کد نمونه ۱۲۳۴۵۶ را وارد کنید.",
    done: "آزمایش با موفقیت انجام شد. حسابی ساخته نشد و وارد سایت نشدید.",
  };
  const actions = {
    entry: phone ? "دریافت کد آزمایشی" : signup ? "ثبت‌نام" : "ورود",
    forgot: "نمایش لینک آزمایشی",
    reset: "تغییر رمز و بازگشت به ورود",
    verify: "شبیه‌سازی تأیید ایمیل",
    code: "تأیید کد",
    done: "بازگشت به فرم",
  };

  function go(next: Step, message = "") {
    setStep(next);
    setErrors({});
    setNote(message);
  }

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const value = (id: string) => (form.elements.namedItem(id) as HTMLInputElement).value;
    const issues: Record<string, string> = {};
    if (step === "forgot" || (entry && !phone)) {
      const email = value("email").trim();
      if (!email) issues.email = "ایمیل را وارد کنید.";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) issues.email = "ایمیل معتبر وارد کنید.";
    }
    if (step === "reset" || (entry && !phone)) {
      if (!value("pass")) issues.pass = "رمز عبور را وارد کنید.";
      else if (value("pass").length < 8) issues.pass = "حداقل ۸ نویسه وارد کنید.";
      if ((signup || step === "reset") && (!value("repeat") || value("pass") !== value("repeat")))
        issues.repeat = "تکرار رمز باید با رمز عبور یکسان باشد.";
    }
    if (entry && phone && !/^09\d{9}$/.test(digits(value("mobile").trim())))
      issues.mobile = "شماره موبایل ۱۱ رقمی با ۰۹ وارد کنید.";
    if (step === "code" && digits(value("otp").trim()) !== "123456")
      issues.otp = "کد آزمایشی صحیح نیست.";
    if (Object.keys(issues).length) {
      setNote("");
      setErrors(issues);
      (form.elements.namedItem(Object.keys(issues)[0]) as HTMLInputElement).focus();
      return;
    }
    form.reset();
    if (step === "reset") {
      setSignup(false);
      go("entry", "بازیابی آزمایشی انجام شد. رمز واقعی تغییر نکرد.");
    } else if (step === "forgot") go("reset");
    else if (entry && phone) go("code");
    else if (entry && signup) go("verify");
    else go(step === "done" ? "entry" : "done");
  }

  function field(id: string, label: string, placeholder: string, type = "password") {
    return (
      <label>
        {label}
        <input
          id={id}
          dir="ltr"
          type={type}
          placeholder={placeholder}
          inputMode={id === "otp" ? "numeric" : undefined}
          autoComplete={type === "password" ? "new-password" : "off"}
          aria-invalid={!!errors[id]}
          aria-describedby={id + "-error"}
        />
        <span id={id + "-error"} role="alert">
          {errors[id]}
        </span>
      </label>
    );
  }

  return (
    <div className="jn-auth" lang="fa" dir="rtl">
      <div className="jn-auth-bar">
        <strong>
          <ArrowUpLeft aria-hidden="true" />
          <bdi dir="ltr">
            jobi<span>next</span>.com
          </bdi>
        </strong>
        <small>نسخه آزمایشی</small>
      </div>
      <main>
        <aside>
          <b>مسیر رشد جابینکست</b>
          <h2>
            از مهارت امروزت
            <br />
            به <span>کسب‌وکار فردا</span>
          </h2>
          مسیرت را انتخاب کن و قدم به قدم پیش برو.
          <svg viewBox="0 0 320 260" fill="none" aria-hidden="true">
            <circle cx="160" cy="130" r="120" stroke="#ffffff26" />
            <circle cx="160" cy="130" r="86" stroke="#ffffff50" strokeDasharray="3 7" />
            <path
              d="M10 214H92V159H168V104H244V49H306M281 24L306 49L281 74"
              stroke="var(--yellow)"
              strokeWidth="8"
              strokeLinejoin="round"
            />
            <circle cx="92" cy="159" r="10" fill="white" />
            <circle cx="168" cy="104" r="10" fill="white" />
          </svg>
        </aside>
        <form
          key={step + String(phone) + String(signup)}
          onSubmit={submit}
          autoComplete="off"
          noValidate
        >
          <h1 aria-live="polite">{titles[step]}</h1>
          <p>{hints[step]}</p>
          {entry && (
            <div className="jn-method">
              {["ایمیل", "شماره موبایل"].map((label, i) => (
                <button
                  type="button"
                  key={label}
                  aria-pressed={phone === !!i}
                  onClick={() => {
                    setPhone(!!i);
                    go("entry");
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
          {((entry && !phone) || step === "forgot") &&
            field("email", "ایمیل", "test@example.com", "email")}
          {entry && phone && field("mobile", "شماره موبایل", "09120000000", "tel")}
          {step === "code" && field("otp", "کد شش‌رقمی", "123456", "text")}
          {((entry && !phone) || step === "reset") && (
            <>
              {field("pass", "رمز عبور", "••••••••")}
              {signup || step === "reset" ? (
                field("repeat", "تکرار رمز عبور", "••••••••")
              ) : (
                <button type="button" onClick={() => go("forgot")}>
                  رمز عبور را فراموش کردم
                </button>
              )}
            </>
          )}
          {note && <p role="status">{note}</p>}
          <button type="submit">
            {actions[step]} <ArrowLeft size={18} />
          </button>
          {entry ? (
            <div>
              {signup ? "حساب دارید؟" : "حساب ندارید؟"}{" "}
              <button
                type="button"
                onClick={() => {
                  setSignup(!signup);
                  go("entry");
                }}
              >
                {signup ? "ورود" : "ثبت‌نام رایگان"}
              </button>
            </div>
          ) : (
            <div>
              {step === "reset" && (
                <button type="button" onClick={() => go("forgot")}>
                  لینک منقضی شده؟ درخواست مجدد
                </button>
              )}
              {(step === "verify" || step === "code") && (
                <button type="button" onClick={() => go(step, "درخواست مجدد شبیه‌سازی شد.")}>
                  {step === "code" ? "دریافت مجدد کد" : "درخواست لینک تازه"}
                </button>
              )}
              {step !== "done" && (
                <button type="button" onClick={() => go("entry")}>
                  بازگشت به فرم
                </button>
              )}
            </div>
          )}
          <small>
            اطلاعات واقعی وارد نکنید.
            <br />
            هیچ داده یا پیامی ارسال نمی‌شود.
          </small>
        </form>
      </main>
    </div>
  );
}
