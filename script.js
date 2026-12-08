/* الصور متخزنة كنص base64 في ملفات .b64 - بنحولها لصور وقت التحميل */
document.querySelectorAll('img[data-b64]').forEach(function (img) {
  fetch(img.dataset.b64).then(function (r) { return r.text(); }).then(function (txt) {
    img.src = 'data:image/webp;base64,' + txt.trim();
  }).catch(function () { });
});

/* ====== إعدادات ====== */
const WHATSAPP = "201015776031"; // بدّل الرقم برقم الجيم
const INFO_MSG = "السلام عليكم، عايز أعرف تفاصيل الاشتراك في فيت زون";

const ar = (n) => String(n).replace(/[0-9]/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]);
const waUrl = (t) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t)}`;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

$$(".wa-link").forEach((a) => {
  a.href = waUrl(INFO_MSG);
  a.target = "_blank";
  a.rel = "noopener";
});

/* هيدر */
const header = $("#header"), burger = $("#burger"), nav = $("#nav");
burger?.addEventListener("click", () => {
  const open = burger.getAttribute("aria-expanded") === "true";
  burger.setAttribute("aria-expanded", String(!open));
  nav.classList.toggle("is-open", !open);
});
$$("#nav a").forEach((a) => a.addEventListener("click", () => {
  nav.classList.remove("is-open");
  burger?.setAttribute("aria-expanded", "false");
}));
const onScroll = () => header?.classList.toggle("is-stuck", window.scrollY > 8);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

/* النموذج */
const form = $("#bookForm");
const success = $("#bookSuccess");
const successText = $("#bookSuccessText");
const waLink = $("#bookWaLink");
const phoneOk = (v) => /^01[0125][0-9]{8}$/.test(v.replace(/[\s-]/g, ""));

function setErr(name, msg) {
  const box = form.querySelector(`[data-err-for="${name}"]`);
  if (box) box.textContent = msg || "";
  form.querySelector(`[name="${name}"]`)?.closest(".field")?.classList.toggle("has-err", Boolean(msg));
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  let ok = true;

  if (!data.name || data.name.trim().length < 2) { setErr("name", "اكتب اسمك"); ok = false; } else setErr("name", "");
  if (!phoneOk(data.phone || "")) { setErr("phone", "رقم الموبايل لازم ١١ رقم ويبدأ بـ 01"); ok = false; } else setErr("phone", "");
  if (!data.goal) { setErr("goal", "اختار هدفك"); ok = false; } else setErr("goal", "");
  if (!data.day) { setErr("day", "اختار اليوم المفضل"); ok = false; } else setErr("day", "");
  if (!data.time) { setErr("time", "اختار الوقت المفضل"); ok = false; } else setErr("time", "");

  if (!ok) {
    form.querySelector(".has-err input, .has-err select")?.focus();
    return;
  }

  const msg =
    `طلب حصة تجريبية في فيت زون\n` +
    `الاسم: ${data.name.trim()}\n` +
    `الموبايل: ${data.phone.trim()}\n` +
    `الهدف: ${data.goal}\n` +
    `اليوم المفضل: ${data.day}\n` +
    `الوقت المفضل: ${data.time}`;

  successText.textContent = `سجلنا طلب حصة تجريبية باسم ${data.name.trim()} (${data.goal}) يوم ${data.day} في الفترة ${data.time}. اضغط الزرار وابعت الرسالة على واتساب وهنأكدلك الميعاد.`;
  waLink.href = waUrl(msg);
  form.hidden = true;
  success.hidden = false;
  success.scrollIntoView({ behavior: "smooth", block: "center" });
  window.open(waUrl(msg), "_blank", "noopener");
});

$("#bookAgain")?.addEventListener("click", () => {
  form.reset();
  form.hidden = false;
  success.hidden = true;
  form.scrollIntoView({ behavior: "smooth", block: "center" });
});

$("#year").textContent = ar(new Date().getFullYear());
