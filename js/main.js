/* K Rossi Wellness — site behavior */

// ── Contact form destination ─────────────────────────────────────────────
// Paste a form endpoint URL here (e.g. from Formspree, Basin, or your own
// backend) to have inquiries POSTed as JSON. Leave empty to fall back to
// opening the visitor's email app with a pre-filled message.
const FORM_ENDPOINT = "";
const CONTACT_EMAIL = "hello@krossiwellness.com";

// ── Nav: solid background after scrolling ────────────────────────────────
const nav = document.getElementById("nav");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 40);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// ── Mobile menu ──────────────────────────────────────────────────────────
const menuToggle = document.getElementById("menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");

function setMenu(open) {
  mobileMenu.hidden = !open;
  menuToggle.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}
menuToggle.addEventListener("click", () => setMenu(mobileMenu.hidden));
mobileMenu.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => setMenu(false))
);

// ── Scroll-reveal animations ─────────────────────────────────────────────
const revealables = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealables.forEach((el) => observer.observe(el));
} else {
  revealables.forEach((el) => el.classList.add("visible"));
}

// ── Contact form ─────────────────────────────────────────────────────────
const form = document.getElementById("contact-form");
const thanks = document.getElementById("form-thanks");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!form.reportValidity()) return;

  const data = Object.fromEntries(new FormData(form).entries());
  const submitBtn = form.querySelector('button[type="submit"]');

  if (FORM_ENDPOINT) {
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Request failed: " + res.status);
      form.hidden = true;
      thanks.hidden = false;
    } catch (err) {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send Inquiry";
      alert("Sorry, something went wrong sending your inquiry. Please email " + CONTACT_EMAIL + " directly.");
    }
  } else {
    // No endpoint configured — open the visitor's email app instead.
    const subject = "New inquiry from " + data.name + " — " + data.service_interest;
    const body = [
      "Name: " + data.name,
      "Email: " + data.email,
      "Service interest: " + data.service_interest,
      "Due date: " + (data.due_date || "—"),
      "",
      data.message || "",
    ].join("\n");
    window.location.href =
      "mailto:" + CONTACT_EMAIL +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);
    form.hidden = true;
    thanks.hidden = false;
  }
});

// ── Footer year ──────────────────────────────────────────────────────────
document.getElementById("year").textContent = new Date().getFullYear();
