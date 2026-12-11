(function () {
  const SANGABUYE_DICT = {
    // 1. VICHWA VYA SHULE & UONGOZI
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

    // 2. VITUFE VYA KAWAIDA & TOPBAR
    "Menyu": "Menu",
    "Toka": "Logout",
    "Hifadhi": "Save",
    "Tuma": "Send",
    "Chapisha": "Print",
    "Idhinisha": "Approve",
    "Kataa": "Reject",
    "Saini": "Sign",
    "Tafuta": "Search",
    "Tarehe": "Date",
    "Muda": "Time",
    "Hatua": "Action",
    "Hali": "Status",
    "Maelezo": "Description",
    "Kiasi (TZS)": "Amount (TZS)",
    "Jumla": "Total",

    // 3. MENYU ZA PEMBENI (SIDEBAR)
    "Dashibodi Kuu": "Main Dashboard",
    "Dashibodi & Takwimu": "Dashboard & Statistics",
    "Kikasha cha Ofisi": "Office Inbox",
    "Andika Barua / Agizo": "Write Official Letter / Memo",
    "Idhinisha Maombi ya Bajeti": "Approve Budget Requests",
    "Panga Bajeti Kuu ya Mwaka": "Plan Annual Master Budget",
    "Kesi za Nidhamu": "Discipline Cases",
    "Vikao vya Bodi ya Shule & Wazazi": "School Board & PTA Meetings",
    "Saini ya Mwisho Clearance": "Final Clearance Approval",
    "Kituo cha Ripoti Kuu": "Master Reports Center",
    "Ukaguzi wa Maamuzi": "Audit Trail",

    // 4. TAKWIMU (KPI) & JEDWALI
    "Jumla ya Wanafunzi": "Total Students",
    "Mapato Yaliyokusanywa": "Total Revenue Collected",
    "Bajeti Zinazosubiri Idhini": "Pending Budget Requests",
    "Barua / Memo Kwenye Kikasha": "Inbox Letters / Memos",
    "Jumla ya Vitabu Maktaba": "Total Library Books",
    "Jina la Mwanafunzi": "Student Name",
    "Kidato": "Form / Class",
    "Jina Kamili": "Full Name",
    "Cheo / Idara": "Role / Department",
    "IMEUNGANISHWA": "CONNECTED",
    "IMEIDHINISHWA": "APPROVED"
  };

  let currentLang = localStorage.getItem("sangabuyeLang") || "sw";

  function translateDOM(targetLang) {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    let node;
    while ((node = walker.nextNode())) {
      const parentTag = node.parentElement ? node.parentElement.tagName : "";
      if (parentTag === "SCRIPT" || parentTag === "STYLE") continue;

      let text = node.nodeValue;
      for (const [sw, en] of Object.entries(SANGABUYE_DICT)) {
        if (targetLang === "en" && text.includes(sw)) {
          text = text.replaceAll(sw, en);
        } else if (targetLang === "sw" && text.includes(en)) {
          text = text.replaceAll(en, sw);
        }
      }
      node.nodeValue = text;
    }

    // Badili pia maneno ya ndani ya visanduku (Placeholders)
    document.querySelectorAll("input[placeholder], textarea[placeholder]").forEach((el) => {
      let ph = el.getAttribute("placeholder");
      for (const [sw, en] of Object.entries(SANGABUYE_DICT)) {
        if (targetLang === "en" && ph.includes(sw)) ph = ph.replaceAll(sw, en);
        if (targetLang === "sw" && ph.includes(en)) ph = ph.replaceAll(en, sw);
      }
      el.setAttribute("placeholder", ph);
    });
  }

  window.toggleSystemLanguage = function () {
    currentLang = currentLang === "sw" ? "en" : "sw";
    localStorage.setItem("sangabuyeLang", currentLang);
    const btn = document.getElementById("langSwitchBtn");
    if (btn) btn.innerHTML = currentLang === "sw" ? "&#127760; English" : "&#127760; Kiswahili";
    translateDOM(currentLang);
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
      setTimeout(() => translateDOM("en"), 150);
    }
  });
})();
