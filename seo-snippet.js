// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.bahareh.co.uk",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.bahareh.co.uk/","title_tag":"Psychotherapy London & Counselling Marylebone | Dr Bahareh","meta_description":"Consultant psychotherapist offering Psychotherapy London and Counselling in Marylebone, Richmond and Ascot for anxiety, trauma, addiction and wider mental health issues."},{"page_url":"http://www.bahareh.co.uk/","title_tag":"Psychotherapy London & Counselling Marylebone | Dr Bahareh","meta_description":"Consultant psychotherapist offering Psychotherapy London and Counselling in Marylebone, Richmond and Ascot for anxiety, trauma, addiction and wider mental health issues."},{"page_url":"https://www.bahareh.co.uk/about-therapy","title_tag":"Psychotherapy London & Trauma Support London | Dr Bahareh","meta_description":"Integrative psychotherapy and counselling in London for depression, anxiety, trauma, addiction and complex mental health issues, tailored to your unique life experience."},{"page_url":"https://www.bahareh.co.uk/fees","title_tag":"Psychotherapy London & Counselling Marylebone Fees | Dr Bahareh","meta_description":"Session fees for Psychotherapy London and Counselling in Marylebone, Richmond and Ascot, including free 20‑minute consultation and flexible appointment options."},{"page_url":"https://www.bahareh.co.uk/testimonials","title_tag":"Psychotherapy London & Anxiety Therapy Marylebone | Dr Bahareh","meta_description":"Read client testimonials for Psychotherapy London and Anxiety Therapy in Marylebone, Richmond and Ascot, highlighting long‑term support for trauma, addiction and loss."}],"keywords":["Psychotherapy London","Counselling Marylebone","Integrative Therapist Richmond","Mental Health Ascot","Existential Psychotherapy London","Addiction Counselling Richmond","Anxiety Therapy Marylebone","Trauma Support London","Psychological Services Ascot","Stress Management London"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://www.bahareh.co.uk/#professionalservice",
  "url": "https://www.bahareh.co.uk/",
  "name": "Dr Bahareh Haghighat-Khah Psychotherapy",
  "description": "Consultant Psychotherapist and Counsellor offering integrative (Existential Analytic) psychotherapy and counselling in Central London (Marylebone, St John's Wood, Maida Vale), South West London (Richmond) and Berkshire (Ascot). Special clinical interests include addiction, recovery, and psychosomatic issues, working with depression, anxiety, trauma, relationship problems, bereavement, identity issues, spiritual crisis, OCD and a wide range of other emotional and psychological difficulties.",
  "image": [
    "https://static.wixstatic.com/media/e6775c_cdec16fd98854b76bdef84e028fb83a9~mv2.jpg/v1/fill/w_98,h_134,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/e6775c_cdec16fd98854b76bdef84e028fb83a9~mv2.jpg",
    "https://static.wixstatic.com/media/e6775c_c727a4741b854ecba01662c0a9c63e3e~mv2.png/v1/fill/w_253,h_136,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/ukcp%20logo.png",
    "https://static.wixstatic.com/media/ad2aec9c03734bf8845a781997f5111d.jpg/v1/fill/w_122,h_87,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/ad2aec9c03734bf8845a781997f5111d.jpg"
  ],
  "logo": "https://static.wixstatic.com/media/e6775c_c727a4741b854ecba01662c0a9c63e3e~mv2.png/v1/fill/w_253,h_136,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/ukcp%20logo.png",
  "telephone": "+44-7745-129718",
  "email": "mailto:info@bahareh.co.uk",
  "areaServed": [
    {
      "@type": "Place",
      "name": "Marylebone, Central London"
    },
    {
      "@type": "Place",
      "name": "St John's Wood, Central London"
    },
    {
      "@type": "Place",
      "name": "Maida Vale, Central London"
    },
    {
      "@type": "Place",
      "name": "Richmond, South West London"
    },
    {
      "@type": "Place",
      "name": "Ascot, Berkshire"
    }
  ],
  "serviceArea": [
    {
      "@type": "AdministrativeArea",
      "name": "Central London"
    },
    {
      "@type": "AdministrativeArea",
      "name": "South West London"
    },
    {
      "@type": "AdministrativeArea",
      "name": "Berkshire"
    }
  ],
  "sameAs": [],
  "founder": {
    "@type": "Person",
    "name": "Dr Bahareh Haghighat-Khah",
    "jobTitle": "Consultant Psychotherapist and Counsellor",
    "description": "Integrative (Existential Analytic) Psychotherapist and Counsellor with a Doctorate in Psychotherapy & Counselling and over 20 years of experience in the mental health field. Registered with UKCP and accredited with MUPCA, with extensive training in humanistic, psychodynamic, psychoanalytic, existential, CBT elements, solution-focused therapy, mindfulness and meditation practices.",
    "honorificPrefix": "Dr",
    "award": [
      "PsychD - Doctorate in Psychotherapy & Counselling",
      "MSc - Psychotherapy & Counselling",
      "Postgraduate Diploma - Psychotherapy and Counselling",
      "Postgraduate Certificate - Psychotherapy and Counselling",
      "BSc (Hons) - Psychology"
    ],
    "affiliation": [
      {
        "@type": "Organization",
        "name": "UK Council for Psychotherapy (UKCP)"
      },
      {
        "@type": "Organization",
        "name": "MUPCA"
      }
    ]
  },
  "foundingLocation": {
    "@type": "Place",
    "name": "London, United Kingdom"
  },
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Psychotherapy and Counselling Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "name": "Psychotherapy and Counselling Initial Assessment",
        "description": "Initial assessment session for psychotherapy and counselling to explore current issues, past history and consider how to move forward.",
        "price": "100",
        "priceCurrency": "GBP"
      },
      {
        "@type": "Offer",
        "name": "Follow-up Psychotherapy and Counselling Session",
        "description": "Ongoing psychotherapy and counselling follow-up consultation sessions, with fees negotiated based on income and funding source.",
        "priceSpecification": {
          "@type": "PriceSpecification",
          "priceCurrency": "GBP",
          "minPrice": 90,
          "maxPrice": 120
        }
      },
      {
        "@type": "Offer",
        "name": "Preliminary Telephone Consultation",
        "description": "Preliminary telephone consultation to discuss psychotherapy and counselling needs and suitability.",
        "price": "0",
        "priceCurrency": "GBP"
      }
    ]
  },
  "makesOffer": [
    {
      "@type": "Offer",
      "name": "Individual Psychotherapy and Counselling",
      "description": "Integrative (Existential Analytic) psychotherapy and counselling for adults, focusing on both here-and-now experience and past relationships and experiences affecting current life."
    },
    {
      "@type": "Offer",
      "name": "Addiction Psychotherapy",
      "description": "Specialist psychotherapy for addiction and recovery, including substance misuse (drugs and alcohol), gambling, sex and pornography, gaming, co-dependent relationships and other behavioural addictions, as well as support for families affected by a loved one's addiction."
    },
    {
      "@type": "Offer",
      "name": "Psychosomatic and Mind-Body Psychotherapy",
      "description": "Psychotherapy focused on the connection between mind and body, including explained and unexplained physical illnesses, chronic pain, psychosomatic struggles and the impact of early trauma and childhood development on physical and mental health."
    }
  ],
  "knowsAbout": [
    "Psychotherapy",
    "Counselling",
    "Existential-Analytic Psychotherapy",
    "Humanistic psychotherapy",
    "Psychodynamic psychotherapy",
    "Psychoanalytic psychotherapy",
    "Cognitive behavioural elements",
    "Solution focused therapy",
    "Mindfulness",
    "Meditation",
    "Depression",
    "Anxiety",
    "Stress",
    "Addiction",
    "Trauma",
    "Childhood abuse",
    "Domestic violence",
    "Eating disorders",
    "Psychosomatic issues",
    "Relationship problems",
    "Bereavement and loss",
    "Identity problems",
    "Spiritual crisis",
    "Low self-esteem and confidence",
    "Obsessive compulsive difficulties",
    "Suicidal ideation",
    "Existential crisis"
  ],
  "potentialAction": {
    "@type": "ContactAction",
    "name": "Book an initial psychotherapy consultation",
    "target": "https://www.bahareh.co.uk/contact",
    "description": "Contact Dr Bahareh Haghighat-Khah to ask questions about psychotherapy and counselling or to arrange an initial consultation."
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
