// ===== کپی شماره کارت =====
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-copy]");
  if (!el) return;
  const text = el.getAttribute("data-copy");
  if (!text) return;

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      el.classList.add("copied");
      const hint = el.querySelector(".copy-hint");
      const old = hint ? hint.textContent : "";
      if (hint) hint.textContent = "✓ کپی شد";
      setTimeout(() => {
        el.classList.remove("copied");
        if (hint) hint.textContent = old;
      }, 1800);
    }).catch(() => {});
  }
});

// ===== تب‌های پنل مدیریت =====
document.addEventListener("click", (e) => {
  const tab = e.target.closest(".admin-tab");
  if (!tab) return;
  if (!tab.dataset.tab) return;

  document.querySelectorAll(".admin-tab").forEach(t => t.classList.remove("active"));
  document.querySelectorAll(".admin-panel").forEach(p => p.classList.remove("active"));

  tab.classList.add("active");
  const panel = document.getElementById("tab-" + tab.dataset.tab);
  if (panel) panel.classList.add("active");
});

// ===== جست‌وجوی زنده در تب کوپن‌ها =====
document.addEventListener("input", (e) => {
  if (e.target.id !== "couponSearch") return;
  const q = e.target.value.trim().toLowerCase();
  document.querySelectorAll("#couponsBody tr").forEach(tr => {
    const hay = (tr.dataset.search || "").toLowerCase();
    tr.style.display = (!q || hay.includes(q)) ? "" : "none";
  });
});

// ===== جلوگیری از ارسال دوباره فرم‌ها =====
document.querySelectorAll("form").forEach(f => {
  f.addEventListener("submit", () => {
    const btn = f.querySelector('button[type="submit"]');
    if (btn) {
      setTimeout(() => { btn.disabled = true; }, 20);
      setTimeout(() => { btn.disabled = false; }, 3000);
    }
  });
});