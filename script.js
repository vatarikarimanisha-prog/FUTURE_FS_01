const themeToggle = document.getElementById("theme-toggle");
const root = document.documentElement;

function setTheme(theme) {
  if (theme === "light") {
    root.style.setProperty("color-scheme", "light");
    root.style.setProperty("--bg-primary", "#f8fafc");
    root.style.setProperty("--bg-secondary", "#f1f5f9");
    root.style.setProperty("--bg-header", "rgba(248, 250, 252, 0.88)");
    root.style.setProperty("--bg-input", "#ffffff");
    root.style.setProperty("--bg-input-focus", "#f1f5f9");
    root.style.setProperty("--bg-button-secondary", "rgba(226, 232, 240, 0.5)");
    root.style.setProperty("--bg-skill-tag", "rgba(56, 189, 248, 0.1)");
    root.style.setProperty("--bg-social-btn", "rgba(56, 189, 248, 0.1)");
    root.style.setProperty("--bg-social-btn-hover", "rgba(56, 189, 248, 0.15)");
    
    root.style.setProperty("--text-primary", "#0f172a");
    root.style.setProperty("--text-secondary", "#334155");
    root.style.setProperty("--text-tertiary", "#64748b");
    root.style.setProperty("--text-brand", "#0f172a");
    root.style.setProperty("--text-button-primary", "#ffffff");
    root.style.setProperty("--text-button-secondary", "#0f172a");
    root.style.setProperty("--text-skill-tag", "#0f172a");
    root.style.setProperty("--text-social-btn", "#0369a1");
    
    root.style.setProperty("--accent-primary", "#0284c7");
    root.style.setProperty("--accent-secondary", "#0ea5e9");
    root.style.setProperty("--accent-tertiary", "#3b82f6");
    
    root.style.setProperty("--border-color", "rgba(15, 23, 42, 0.08)");
    root.style.setProperty("--border-input", "rgba(15, 23, 42, 0.15)");
    root.style.setProperty("--border-social", "rgba(15, 23, 42, 0.1)");
    
    root.style.setProperty("--gradient-primary", "linear-gradient(135deg, #0ea5e9 0%, #3b82f6 100%)");
    root.style.setProperty("--gradient-bg", 
      "radial-gradient(circle at top, rgba(59, 130, 246, 0.08), transparent 32%), radial-gradient(circle at 20% 20%, rgba(14, 165, 233, 0.06), transparent 24%), #f8fafc");
    
    themeToggle.textContent = "🌙";
  } else {
    root.style.setProperty("color-scheme", "dark");
    root.style.setProperty("--bg-primary", "#080a12");
    root.style.setProperty("--bg-secondary", "rgba(15, 23, 42, 0.9)");
    root.style.setProperty("--bg-header", "rgba(8, 10, 18, 0.88)");
    root.style.setProperty("--bg-input", "rgba(15, 23, 42, 0.6)");
    root.style.setProperty("--bg-input-focus", "rgba(15, 23, 42, 0.9)");
    root.style.setProperty("--bg-button-secondary", "rgba(148, 163, 184, 0.12)");
    root.style.setProperty("--bg-skill-tag", "rgba(56, 189, 248, 0.12)");
    root.style.setProperty("--bg-social-btn", "rgba(56, 189, 248, 0.12)");
    root.style.setProperty("--bg-social-btn-hover", "rgba(56, 189, 248, 0.2)");
    
    root.style.setProperty("--text-primary", "#e6edf8");
    root.style.setProperty("--text-secondary", "#cbd5e1");
    root.style.setProperty("--text-tertiary", "#94a3b8");
    root.style.setProperty("--text-brand", "#ffffff");
    root.style.setProperty("--text-button-primary", "#0f172a");
    root.style.setProperty("--text-button-secondary", "#e2e8f0");
    root.style.setProperty("--text-skill-tag", "#cbd5e1");
    root.style.setProperty("--text-social-btn", "#7dd3fc");
    
    root.style.setProperty("--accent-primary", "#7dd3fc");
    root.style.setProperty("--accent-secondary", "#38bdf8");
    root.style.setProperty("--accent-tertiary", "#3b82f6");
    
    root.style.setProperty("--border-color", "rgba(148, 163, 184, 0.12)");
    root.style.setProperty("--border-input", "rgba(148, 163, 184, 0.3)");
    root.style.setProperty("--border-social", "rgba(148, 163, 184, 0.3)");
    
    root.style.setProperty("--gradient-primary", "linear-gradient(135deg, #38bdf8 0%, #3b82f6 100%)");
    root.style.setProperty("--gradient-bg",
      "radial-gradient(circle at top, rgba(96, 165, 250, 0.12), transparent 32%), radial-gradient(circle at 20% 20%, rgba(56, 189, 248, 0.08), transparent 24%), #080a12");
    
    themeToggle.textContent = "☀️";
  }
  localStorage.setItem("portfolio-theme", theme);
}

themeToggle.addEventListener("click", () => {
  const currentTheme = localStorage.getItem("portfolio-theme") || "light";
  setTheme(currentTheme === "dark" ? "light" : "dark");
});

const savedTheme = localStorage.getItem("portfolio-theme") || "light";
setTheme(savedTheme);

const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    document.getElementById("successMessage").style.display = "block";

    contactForm.reset();
  });
}