(function () {
  const RAW_DICT = {
    // 1. VICHWA VYA SHULE & IDARA
    "SHULE YA SEKONDARI SANGABUYE": "SANGABUYE SECONDARY SCHOOL",
    "OFISI YA MKUU WA SHULE": "HEADMASTER'S OFFICE",
    "OFISI YA MAKAMU WA MKUU WA SHULE": "DEPUTY HEADMASTER'S OFFICE",
    "OFISI YA MHASIBU": "BURSAR / ACCOUNTS OFFICE",
    "OFISI YA MTAALUMA": "ACADEMIC OFFICE",
    "IDARA YA MAKTABA": "LIBRARY DEPARTMENT",
    "IDARA YA NIDHAMU": "DISCIPLINE DEPARTMENT",
    "MLEZI & ZAHANATI": "MATRON, PATRON & DISPENSARY",
    "MICHEZO & MAZINGIRA": "SPORTS & ENVIRONMENT",
    "MWANAFUNZI": "STUDENT PORTAL",
    "MZAZI / MLEZI": "PARENT / GUARDIAN PORTAL",
    "MSIMAMIZI WA IT": "IT ADMINISTRATOR",
    "Sekondari Sangabuye": "Sangabuye Secondary",

    // 2. MENYU KUU & NDOGO (SIDEBAR)
    "Dashibodi Kuu (Idara Zote 12)": "Main Dashboard (All 12 Depts)",
    "Dashibodi & Hali ya Muunganiko": "Dashboard & Sync Status",
    "Ukaguzi wa Maamuzi (Audit)": "Decisions Audit Trail",
    "Kikasha, Barua & Wazazi": "Inbox, Letters & Parents",
    "Kikasha cha Idara Zote (Inbox)": "All Departments Inbox",
    "Andika Barua / Agizo (Word)": "Write Official Letter / Order",
    "Mhasibu, Bajeti & Malipo": "Bursar, Budget & Payments",
    "Idhinisha Maombi ya Bajeti": "Approve Budget Requests",
    "Panga Bajeti Kuu ya Mwaka": "Plan Annual Master Budget",
    "Daftari la Makusanyo (Mhasibu)": "Collections Register (Bursar)",
    "Taaluma, Maktaba & Walimu": "Academics, Library & Teachers",
    "Matokeo & Kazi (Mtaaluma/Walimu)": "Results & Tasks (Academic/Teachers)",
    "Stoo ya Vitabu & Azimo (Maktaba)": "Book Store & Loans (Library)",
    "Watumishi & Usalama (IT)": "Staff & System Security (IT)",
    "Makamu, Nidhamu, Afya & Michezo": "Deputy, Discipline, Health & Sports",
    "Uendeshaji & Zamu (Makamu)": "Operations & Duty Roster (Deputy)",
    "Nidhamu, Gate Pass & Wanafunzi": "Discipline, Gate Pass & Students",
    "Zahanati, Bweni & Chakula Maalum": "Dispensary, Hostel & Special Diet",
    "Michezo (UMISSETA) & Mazingira": "Sports (UMISSETA) & Environment",
    "Bodi, Clearance & Ripoti 20": "Board, Clearance & 20 Reports",
    "Vikao vya Bodi ya Shule & Wazazi": "School Board & PTA Meetings",
    "Saini ya Mwisho Clearance (Idara 8)": "Final Clearance Approval (8 Depts)",
    "Kituo cha Ripoti Kuu (20 A4)": "Master Reports Center (20 A4)",

    // 3. FOMU & LEBO ZA VITUFE (FORM LABELS & INPUTS)
    "Andika Barua / Agizo Rasmi la Mkuu wa Shule": "Write Official Headmaster Letter / Order",
    "Kwenda Kwa": "Send To",
    "Idara Zote & Watumishi Wote": "All Departments & All Staff",
    "Ofisi ya Makamu wa Mkuu wa Shule": "Deputy Headmaster's Office",
    "Ofisi ya Mhasibu": "Bursar's Office",
    "Ofisi ya Mtaaluma": "Academic Office",
    "Idara ya Maktaba": "Library Department",
    "Idara ya Nidhamu": "Discipline Department",
    "Mlezi & Zahanati": "Matron & Dispensary",
    "Michezo & Mazingira": "Sports & Environment",
    "Wazazi & Walezi Wote": "All Parents & Guardians",
    "Kumb. Na.": "Ref. No.",
    "Kichwa cha Barua / Agizo": "Subject / Title of Letter",
    "Tuma Idara Zote & Chapisha A4": "Send to All Depts & Print A4",
    "Hakiki Kwenye A4": "Preview on A4 Sheet",
    "Fungu la Bajeti": "Budget Category",
    "Chakula & Bweni": "Food & Boarding",
    "Taaluma & Mitihani": "Academics & Examinations",
    "Vifaa vya Ofisi & Rimu": "Office Supplies & Stationery",
    "Afya & Zahanati": "Health & Dispensary",
    "Ukarabati & Miundombinu": "Maintenance & Infrastructure",
    "Kiasi Kilichotengwa (TZS)": "Allocated Amount (TZS)",
    "Hifadhi Bajeti ya Mwaka": "Save Annual Budget",
    "Aina ya Kikao": "Meeting Type",
    "Kikao cha Bodi ya Shule": "School Board Meeting",
    "Kikao cha Wazazi (PTA)": "Parents Meeting (PTA)",
    "Kikao cha Kamati ya Manunuzi": "Procurement Committee Meeting",
    "Maazimio Makuu": "Key Resolutions",
    "Hifadhi Maazimio": "Save Resolutions",
    "Chagua Aina ya Ripoti (1 hadi 20)": "Select Report Type (1 to 20)",
    "Tengeneza Ripoti A4": "Generate A4 Report",
    "Andika Jina la Mwanafunzi": "Type Student Name",
    "Anza kuandika jina...": "Start typing name...",
    "Tafuta mwanafunzi...": "Search student...",
    "Tafuta idara au kichwa...": "Search department or subject...",
    "Sajili": "Register",
    "Hifadhi": "Save",
    "Tuma": "Send",
    "Chapisha": "Print",
    "Idhinisha": "Approve",
    "Idhinisha Mwisho": "Final Approval",
    "Kataa": "Reject",
    "Saini": "Sign",
    "Fungua": "Open",
    "Soma & Chapisha": "Read & Print",
    "Menyu": "Menu",
    "Toka": "Logout",

    // 4. VICHWA VYA JEDWALI & TAKWIMU (TABLES & KPIs)
    "Jumla ya Wanafunzi": "Total Students",
    "Mapato Yaliyokusanywa": "Total Revenue Collected",
    "Bajeti Zinazosubiri Idhini": "Pending Budget Requests",
    "Barua / Memo Kwenye Kikasha": "Inbox Letters / Memos",
    "Kesi za Nidhamu (Open)": "Open Discipline Cases",
    "Jumla ya Vitabu Maktaba": "Total Library Books",
    "Hali ya Muunganiko wa Idara Zote 12": "All 12 Departments Sync Status",
    "Idara / Ofisi": "Department / Office",
    "Taarifa Zinazosomwa": "Synced Data",
    "Hali ya Muunganiko": "Sync Status",
    "IMEUNGANISHWA": "CONNECTED",
    "IMEIDHINISHWA": "APPROVED",
    "Tarehe": "Date",
    "Muda": "Time",
    "Mwanafunzi": "Student",
    "Kidato": "Form / Class",
    "Jina Kamili": "Full Name",
    "Cheo / Idara": "Role / Department",
    "Kiasi (TZS)": "Amount (TZS)",
    "Hali": "Status",
    "Hatua": "Action",
    "Maelezo": "Description",
    "Kipengele": "Category / Item"
  };
  // Panga maneno kuanzia marefu zaidi kwenda mafupi ili yasikatike vibaya
  const SORTED_ENTRIES = Object.entries(RAW_DICT).sort((a, b) => b[0].length - a[0].length);
  let currentLang = localStorage.getItem("sangabuyeLang") || "sw";
  let isTranslating = false;

  function convertString(str, targetLang) {
    if (!str || typeof str !== "string") return str;
    let out = str;
    for (const [sw, en] of SORTED_ENTRIES) {
      if (targetLang === "en" && out.includes(sw)) {
        out = out.split(sw).join(en);
      } else if (targetLang === "sw" && out.includes(en)) {
        out = out.split(en).join(sw);
      }
    }
    return out;
  }

  function applyLanguageToDOM(rootNode, targetLang) {
    if (isTranslating) return;
    isTranslating = true;

    try {
      const walker = document.createTreeWalker(rootNode, NodeFilter.SHOW_TEXT, null, false);
      let node;
      while ((node = walker.nextNode())) {
        const tag = node.parentElement ? node.parentElement.tagName : "";
        if (tag === "SCRIPT" || tag === "STYLE") continue;
        const updated = convertString(node.nodeValue, targetLang);
        if (updated !== node.nodeValue) node.nodeValue = updated;
      }

      const elements = rootNode.querySelectorAll ? rootNode.querySelectorAll("input, textarea, select, option, button") : [];
      elements.forEach((el) => {
        if (el.hasAttribute("placeholder")) {
          const ph = el.getAttribute("placeholder");
          const newPh = convertString(ph, targetLang);
          if (newPh !== ph) el.setAttribute("placeholder", newPh);
        }
        if (el.tagName === "INPUT" && (el.type === "submit" || el.type === "button") && el.value) {
          el.value = convertString(el.value, targetLang);
        }
      });
    } finally {
      isTranslating = false;
    }
  }

  window.toggleSystemLanguage = function () {
    currentLang = currentLang === "sw" ? "en" : "sw";
    localStorage.setItem("sangabuyeLang", currentLang);
    const btn = document.getElementById("langSwitchBtn");
    if (btn) btn.innerHTML = currentLang === "sw" ? "&#127760; English" : "&#127760; Kiswahili";
    applyLanguageToDOM(document.body, currentLang);
  };

  document.addEventListener("DOMContentLoaded", () => {
    const topbarRight = document.querySelector(".topbar div:last-child");
    if (topbarRight && !document.getElementById("langSwitchBtn")) {
      const btn = document.createElement("button");
      btn.id = "langSwitchBtn";
      btn.type = "button";
      btn.className = "btn btn-primary btn-sm";
      btn.innerHTML = currentLang === "sw" ? "&#127760; English" : "&#127760; Kiswahili";
      btn.onclick = window.toggleSystemLanguage;
      topbarRight.insertBefore(btn, topbarRight.firstChild);
    }

    if (currentLang === "en") {
      applyLanguageToDOM(document.body, "en");
    }

    // Mwangalizi wa mabadiliko mapya (fomu na majedwali yanayojazwa na JS)
    const observer = new MutationObserver((mutations) => {
      if (currentLang === "en" && !isTranslating) {
        mutations.forEach((m) => {
          m.addedNodes.forEach((n) => {
            if (n.nodeType === 1) applyLanguageToDOM(n, "en");
          });
        });
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
  });
})();
