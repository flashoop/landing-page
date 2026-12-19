(() => {
  const root = document.documentElement;
  const zhDict = window.SITE_I18N?.zh ?? { pages: {}, strings: {} };
  const enCache = {
    title: document.title,
    description: document.querySelector('meta[name="description"]')?.getAttribute("content") ?? "",
    text: new WeakMap(),
    html: new WeakMap(),
    placeholder: new WeakMap(),
  };

  let currentLang = localStorage.getItem("lang") === "zh" ? "zh" : "en";
  const t = (key, fallback) =>
    currentLang === "zh" && zhDict.strings[key] ? zhDict.strings[key] : fallback;

  // 1. Theme toggle (defaults to dark, persists in localStorage)
  const savedTheme = localStorage.getItem("theme");
  const initialTheme = savedTheme === "light" || savedTheme === "dark" ? savedTheme : "dark";
  root.setAttribute("data-theme", initialTheme);

  const themeBtn = document.querySelector("[data-theme-toggle]");
  const syncThemeIcon = () => {
    if (!themeBtn) return;
    const isDark = root.getAttribute("data-theme") === "dark";
    themeBtn.setAttribute(
      "aria-label",
      isDark ? t("ui.themeToLight", "Switch to light mode") : t("ui.themeToDark", "Switch to dark mode"),
    );
    themeBtn.textContent = isDark ? "☀" : "☾";
  };

  if (themeBtn) {
    syncThemeIcon();
    themeBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("theme", next);
      syncThemeIcon();
    });
  }

  // 2. Language toggle (EN / 中文, persists in localStorage)
  const langBtn = document.querySelector("[data-lang-toggle]");
  const applyLanguage = (lang) => {
    currentLang = lang === "zh" ? "zh" : "en";
    root.setAttribute("lang", currentLang === "zh" ? "zh-CN" : "en");

    const pageId = document.body.getAttribute("data-page");
    const pageMeta = pageId ? zhDict.pages[pageId] : null;
    const metaDesc = document.querySelector('meta[name="description"]');

    if (currentLang === "zh") {
      if (pageMeta?.title) document.title = pageMeta.title;
      if (metaDesc && pageMeta?.description) {
        metaDesc.setAttribute("content", pageMeta.description);
      }
    } else {
      document.title = enCache.title;
      if (metaDesc) metaDesc.setAttribute("content", enCache.description);
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!enCache.text.has(el)) enCache.text.set(el, el.textContent);
      el.textContent =
        currentLang === "zh" && zhDict.strings[key] ? zhDict.strings[key] : enCache.text.get(el);
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (!enCache.html.has(el)) enCache.html.set(el, el.innerHTML);
      el.innerHTML =
        currentLang === "zh" && zhDict.strings[key] ? zhDict.strings[key] : enCache.html.get(el);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (!enCache.placeholder.has(el)) {
        enCache.placeholder.set(el, el.getAttribute("placeholder") ?? "");
      }
      const next =
        currentLang === "zh" && zhDict.strings[key]
          ? zhDict.strings[key]
          : enCache.placeholder.get(el);
      el.setAttribute("placeholder", next);
    });

    if (langBtn) {
      langBtn.textContent = currentLang === "zh" ? "EN" : "中";
      langBtn.setAttribute(
        "aria-label",
        currentLang === "zh" ? t("ui.langToEn", "Switch to English") : t("ui.langToZh", "Switch to Chinese"),
      );
      langBtn.setAttribute("title", langBtn.getAttribute("aria-label"));
    }

    syncThemeIcon();
  };

  applyLanguage(currentLang);

  if (langBtn) {
    langBtn.addEventListener("click", () => {
      const next = currentLang === "zh" ? "en" : "zh";
      localStorage.setItem("lang", next);
      applyLanguage(next);
    });
  }

  // 3. Mobile navigation menu
  const menuBtn = document.querySelector("[data-menu-toggle]");
  const navLinks = document.querySelector("[data-nav-links]");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
  }

  // 4. Copy buttons for code blocks & email
  document.querySelectorAll("[data-copy-target], [data-copy-text]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const targetId = btn.getAttribute("data-copy-target");
      const rawText = targetId
        ? document.getElementById(targetId)?.textContent?.trim() ?? ""
        : btn.getAttribute("data-copy-text") ?? "";
      if (!rawText) return;
      try {
        await navigator.clipboard.writeText(rawText);
        const prev = btn.textContent;
        btn.textContent = t("ui.copied", "Copied");
        setTimeout(() => {
          btn.textContent = prev;
        }, 1600);
      } catch {
        // Fallback ignored in non-HTTPS contexts
      }
    });
  });

  // 5. Tally Forms integration on contribute.html
  const cfg = window.SITE_CONFIG ?? {};
  const tallyMount = document.getElementById("tally-embed-mount");
  const tallyExternalLink = document.getElementById("tally-external-link");
  const fallbackForm = document.getElementById("contributor-fallback-form");

  if (tallyExternalLink && cfg.tallyFormUrl) {
    tallyExternalLink.setAttribute(
      "href",
      cfg.tallyFormId ? `https://tally.so/r/${cfg.tallyFormId}` : cfg.tallyFormUrl,
    );
  }

  if (tallyMount && cfg.tallyFormId) {
    const embedUrl = `https://tally.so/embed/${encodeURIComponent(cfg.tallyFormId)}?alignLeft=1&hideTitle=1&dynamicHeight=1`;
    const iframe = document.createElement("iframe");
    iframe.setAttribute("data-tally-src", embedUrl);
    iframe.src = embedUrl;
    iframe.width = "100%";
    iframe.height = "680";
    iframe.frameBorder = "0";
    iframe.title = "Contributor Application (Tally Forms)";
    iframe.style.borderRadius = "8px";
    tallyMount.innerHTML = "";
    tallyMount.appendChild(iframe);
    if (fallbackForm) fallbackForm.style.display = "none";

    // Load Tally's official embed script so dynamicHeight=1 resizes the iframe automatically.
    if (typeof window.Tally !== "undefined") {
      window.Tally.loadEmbeds();
    } else if (!document.querySelector('script[src="https://tally.so/widgets/embed.js"]')) {
      const script = document.createElement("script");
      script.src = "https://tally.so/widgets/embed.js";
      script.async = true;
      script.onload = () => window.Tally?.loadEmbeds();
      document.body.appendChild(script);
    }
  }

  // Fallback interactive form -> opens pre-filled mailto to flashoop@gmail.com
  if (fallbackForm) {
    fallbackForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(fallbackForm);
      const name = String(data.get("name") || "").trim();
      const github = String(data.get("github") || "").trim();
      const role = String(data.get("role") || "").trim();
      const project = String(data.get("project") || "").trim();
      const note = String(data.get("note") || "").trim();
      const email = cfg.contactEmail || "flashoop@gmail.com";
      const subject = `[Contributor Application] ${role || "Open Source"} - ${name || github || "Applicant"}`;
      const body = [
        `Name: ${name}`,
        `GitHub: ${github}`,
        `Focus Area: ${role}`,
        `Target Project: ${project}`,
        "",
        "Background & Proposal:",
        note,
      ].join("\n");
      window.location.href = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
  }

  // 6. Interactive view tabs (e.g. trial-guide.html Step 5)
  document.querySelectorAll("[data-tab-group]").forEach((group) => {
    const tabs = [...group.querySelectorAll("[data-tab-target]")];
    const panels = [...group.querySelectorAll("[data-tab-panel]")];
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.getAttribute("data-tab-target");
        tabs.forEach((b) => b.setAttribute("aria-selected", String(b === tab)));
        panels.forEach((p) => {
          p.hidden = p.getAttribute("data-tab-panel") !== target;
        });
      });
    });
  });

  // 7. Screenshot click-to-zoom lightbox
  const lightbox = document.getElementById("shot-lightbox");
  const lightboxImg = document.getElementById("shot-lightbox-img");
  const lightboxCap = document.getElementById("shot-lightbox-caption");
  const lightboxClose = document.getElementById("shot-lightbox-close");
  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
  };

  if (lightbox && lightboxImg && lightboxCap) {
    document.querySelectorAll("[data-lightbox-src]").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const src = trigger.getAttribute("data-lightbox-src");
        const img = trigger.querySelector("img");
        const fig = trigger.closest(".shot-frame");
        const cap = fig?.querySelector(".shot-caption")?.textContent?.trim() ?? img?.alt ?? "";
        if (!src) return;
        lightboxImg.src = src;
        lightboxImg.alt = img?.alt ?? cap;
        lightboxCap.textContent = cap;
        lightbox.hidden = false;
        document.body.style.overflow = "hidden";
      });
    });

    lightboxClose?.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !lightbox.hidden) closeLightbox();
    });
  }
})();
