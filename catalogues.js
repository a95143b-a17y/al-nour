[stdout cut: the last 4000 of 69700 bytes]
   state.history = cache.history;
      state.knowledge = cache.knowledge;
      fillLibraryFilter("hadiths");
      fillLibraryFilter("history");
      fillLibraryFilter("knowledge");
      renderLibrary("hadiths");
      renderLibrary("history");
      renderLibrary("knowledge");
      setStatus("hadiths-status",state.hadiths.length + " " + t("hadithReady") + " · cache locale");
      setStatus("histoire-status",state.history.length + " " + t("historyReady") + " · " + t("wikiCredit"));
      setStatus("connaissances-status",state.knowledge.length + " " + t("knowledgeReady") + " · " + t("wikiCredit"));
      if ($("#hadiths-count")) $("#hadiths-count").textContent = state.hadiths.length + " / 500";
      if ($("#histoire-count")) $("#histoire-count").textContent = state.history.length + " / 500";
      if ($("#connaissances-count")) $("#connaissances-count").textContent = state.knowledge.length + " / 500";
      buildQuizBank();
      return;
    }

    state.hadiths = [];
    state.history = [];
    state.knowledge = [];
    state.quiz = [];
    if ($("#hadiths-results")) $("#hadiths-results").innerHTML = "";
    if ($("#histoire-results")) $("#histoire-results").innerHTML = "";
    if ($("#connaissances-results")) $("#connaissances-results").innerHTML = "";
    if ($("#quiz-results")) $("#quiz-results").innerHTML = "";

    await Promise.all([
      loadHadiths(state.locale,requestId),
      loadWikis("history",state.locale,requestId),
      loadWikis("knowledge",state.locale,requestId)
    ]);
    if (requestId !== state.requestId) return;
    buildQuizBank();
    if (state.hadiths.length && state.history.length && state.knowledge.length) writeCache();
  }

  function injectStyle() {
    if ($("#alnour-catalogue-style")) return;
    const style = el("style");
    style.id = "alnour-catalogue-style";
    style.textContent =
      ".catalogue-entry{margin:0 0 10px;text-align:start;overflow-wrap:anywhere}" +
      ".catalogue-entry h3{margin:0 0 10px;color:var(--gold)}" +
      ".catalogue-extract{white-space:pre-wrap;line-height:1.75}" +
      ".catalogue-meta-line{font-size:.88rem}" +
      ".catalog-links{display:flex;flex-wrap:wrap;gap:14px;margin-top:12px}" +
      ".catalog-links a{color:var(--gold);text-underline-offset:3px}" +
      ".hadith-arabic{font-family:serif;font-size:1.6rem;line-height:2.1;text-align:right;direction:rtl;margin:10px 0}" +
      ".quiz-session{margin-top:16px;padding:18px;border:1px solid var(--line);border-radius:16px;background:rgba(0,0,0,.08)}" +
      ".quiz-excerpt{padding:14px;border-left:3px solid var(--gold);background:rgba(216,182,106,.08);border-radius:8px}" +
      ".quiz-options{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px;margin:14px 0}" +
      ".quiz-option{text-align:start;white-space:normal;border-radius:12px}" +
      ".quiz-option:disabled{opacity:.7;cursor:default}" +
      ".quiz-feedback{font-weight:700;color:var(--gold)}" +
      ".catalog-note{margin-top:10px;padding:10px 12px;border:1px solid var(--line);border-radius:12px;color:var(--muted);font-size:.9rem}";
    document.head.append(style);
  }

  function injectNotes() {
    const hadith = $("#hadiths");
    const history = $("#histoire");
    if (hadith && !hadith.querySelector(".catalog-note")) {
      const note = el("p","catalog-note",t("hadithLicence"));
      const intro = hadith.querySelector(":scope > p");
      if (intro) intro.after(note);
    }
    if (history && !history.querySelector(".catalog-note")) {
      const note = el("p","catalog-note",t("sourceNote"));
      const intro = history.querySelector(":scope > p");
      if (intro) intro.after(note);
    }
  }

  function init() {
    injectStyle();
    injectNotes();
    setTextLabels();
    attachLibraryControls();
    attachQuizFilters();
    const language = $("#lang");
    if (language) language.addEventListener("change",() => {
      window.setTimeout(reloadAll,0);
    });
    reloadAll();
  }

  init();
})();