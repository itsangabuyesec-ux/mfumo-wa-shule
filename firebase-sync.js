// DARAJA LA REAL-TIME CLOUD SYNC - SHULE YA SEKONDARI SANGABUYE
(function () {
  const FIREBASE_DB_URL = "https://mfumo-wa-shule-80e15-default-rtdb.firebaseio.com";

  // Orodha ya hifadhi zote za idara 12 za mfumo wa shule
  const SYNC_KEYS = [
    "sangabuyeSharedUsersDB",
    "sangabuyeMhasibuDB",
    "sangabuyeMtaalumaDB",
    "sangabuyeAcademicDB",
    "sangabuyeMaktabaDB",
    "sangabuyeLibraryDB",
    "sangabuyeMwalimuDB",
    "sangabuyeNidhamuDB",
    "sangabuyeZahanatiDB",
    "sangabuyeMichezoDB",
    "sangabuyeMakamuDB",
    "sangabuyeHeadmasterDB",
    "sangabuyeHeadmasterInbox",
    "sangabuyeInterDeptMemos",
    "sangabuyeSharedGatePasses",
    "sangabuyeStudentPersonalDB"
  ];

  let isPullingFromCloud = false;
  let lastCloudSnapshot = "";
  const originalSetItem = localStorage.setItem.bind(localStorage);

  // 1. Tuma kipengele kimoja kwenda Firebase Cloud
  async function pushKeyToCloud(key, value) {
    try {
      const res = await fetch(`${FIREBASE_DB_URL}/${key}.json`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(value)
      });
      if (!res.ok) {
        updateCloudBadge(false, `Kosa la Firebase (${res.status}): Angalia Rules ziwe true`);
        return;
      }
      updateCloudBadge(true, "Imeunganishwa na Firebase Cloud");
    } catch (err) {
      updateCloudBadge(false, "Hakuna Intaneti au Kivinjari Kimezuia");
    }
  }

  // 2. Vuta taarifa zote mpya kutoka Firebase Cloud
  async function pullAllFromCloud() {
    try {
      const response = await fetch(`${FIREBASE_DB_URL}/.json?t=${Date.now()}`);
      if (!response.ok) {
        updateCloudBadge(false, `Kosa la Firebase (${response.status}): Angalia Rules ziwe true`);
        return;
      }

      const cloudData = await response.json();
      updateCloudBadge(true, "Imeunganishwa na Firebase Cloud");

      // Kama Firebase ni tupu mara ya kwanza, pandisha data za sasa za kifaa
      if (!cloudData) {
        for (const k of SYNC_KEYS) {
          const localVal = localStorage.getItem(k);
          if (localVal) await pushKeyToCloud(k, localVal);
        }
        return;
      }

      const currentSnap = JSON.stringify(cloudData);
      if (currentSnap === lastCloudSnapshot) return;
      lastCloudSnapshot = currentSnap;

      isPullingFromCloud = true;
      let hasUpdates = false;

      try {
        SYNC_KEYS.forEach((k) => {
          if (cloudData[k] && cloudData[k] !== localStorage.getItem(k)) {
            originalSetItem(k, cloudData[k]);
            hasUpdates = true;
          }
        });
      } finally {
        isPullingFromCloud = false;
      }

      // Sasisha skrini kama kuna taarifa mpya kutoka idara nyingine
      if (hasUpdates) {
        const refreshFns = [
          "renderAllHeadmasterViews",
          "renderAllMakamuViews",
          "renderAllNidhamuViews",
          "renderAllZahanatiViews",
          "renderAllMichezoViews",
          "renderAllStudentViews",
          "renderAllParentViews"
        ];
        refreshFns.forEach((fn) => {
          if (typeof window[fn] === "function") window[fn]();
        });
      }
    } catch (error) {
      updateCloudBadge(false, "Hakuna Intaneti au Kivinjari Kimezuia");
    }
  }

  // 3. Nasa kila mabadiliko ya localStorage na uyatume Firebase papo hapo
  localStorage.setItem = function (key, value) {
    originalSetItem(key, value);
    if (!isPullingFromCloud && SYNC_KEYS.includes(key)) {
      pushKeyToCloud(key, value);
    }
  };

  // 4. Onyesha alama ya hali ya mtandao juu ya ukurasa (Topbar)
  function updateCloudBadge(isOnline, reasonText = "") {
    const topbarRight = document.querySelector(".topbar div:last-child");
    if (!topbarRight) return;
    let badge = document.getElementById("cloudSyncBadge");
    if (!badge) {
      badge = document.createElement("span");
      badge.id = "cloudSyncBadge";
      badge.style.cssText = "padding:4px 10px; border-radius:12px; font-size:0.76rem; font-weight:700; cursor:help;";
      topbarRight.insertBefore(badge, topbarRight.firstChild);
    }
    badge.title = reasonText;
    if (isOnline) {
      badge.style.background = "#dcfce7";
      badge.style.color = "#166534";
      badge.innerHTML = "&#9729;&#65039; Cloud Sync: ON";
    } else {
      badge.style.background = "#fee2e2";
      badge.style.color = "#991b1b";
      badge.innerHTML = "&#9888;&#65039; Offline Mode";
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    pullAllFromCloud();
    setInterval(pullAllFromCloud, 4000);
  });
})();
