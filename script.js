/**
 * Atora - Core Logic (BGM 修正版)
 */

// 1. グローバルにオーディオオブジェクトを定義（メモリ上に保持）
const globalBgm = new Audio("bgm.mp3");
globalBgm.loop = true;
globalBgm.volume = 0.2;

// --- index.html 用：旅の始まり ---
function startJourney() {
  const painValue = document.getElementById("pain_point").value;
  const catValue = document.getElementById("category").value;

  if (!painValue) {
    alert("あなたの「澱」を言葉にして置いていってください。");
    return;
  }

  localStorage.setItem("atora_latest_pain", painValue);
  localStorage.setItem("atora_latest_cat", catValue);

  // ボタンを押した瞬間に再生を試みる
  globalBgm
    .play()
    .then(() => {
      console.log("Audio started successfully");
    })
    .catch((e) => {
      console.warn("Autoplay blocked by browser", e);
    });

  setTimeout(() => {
    window.location.href = "read.html";
  }, 500);
}

// --- read.html 用：ページ初期化 ---
function initReadPage() {
  const savedPain = localStorage.getItem("atora_latest_pain") || "静かな問い";
  const savedCat = localStorage.getItem("atora_latest_cat") || "Existence";

  // read.htmlに入った直後、ユーザーがどこかをクリックしたら確実に鳴らす
  const forcePlay = () => {
    globalBgm.play();
    document.removeEventListener("click", forcePlay);
  };
  document.addEventListener("click", forcePlay);

  // テキスト表示
  const displayElement = document.getElementById("display_pain");
  if (displayElement) displayElement.innerText = `「${savedPain}」`;

  // 地図の初期化
  const mapContainer = document.getElementById("map");
  if (mapContainer) {
    const map = L.map("map", { zoomControl: false }).setView([36.5, 137.5], 5);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png").addTo(
      map
    );

    const listContainer = document.getElementById("route_list");
    const targetRoutes = routes.filter((route) => route.category === savedCat);
    const displayRoutes = targetRoutes.length > 0 ? targetRoutes : routes;

    displayRoutes.forEach((route) => {
      L.circleMarker([route.lat, route.lng], {
        radius: 8,
        color: "#1a1a1a",
        weight: 1,
        fillColor: "#000",
        fillOpacity: 0.8,
      })
        .addTo(map)
        .on("click", () => showDetail(route));

      if (listContainer) {
        const cardHtml = `
                    <div class="route-card fade-in">
                        <span class="route-tag">RECOMMENDED FOR YOUR THEME</span>
                        <span class="route-tag" style="color:#000;">${route.experience_type} / ${route.name}</span>
                        <h2 class="route-title">${route.location_name}</h2>
                        <p class="route-desc">${route.description}</p>
                    </div>`;
        listContainer.insertAdjacentHTML("beforeend", cardHtml);
      }
    });
  }
}

// モーダル表示
function showDetail(data) {
  closeModal();
  const modalHtml = `
        <div id="detail-modal" class="modal-overlay fade-in">
            <div class="modal-content">
                <span class="close-btn" onclick="closeModal()">×</span>
                <span class="modal-tag">${data.experience_type} / ${data.name}</span>
                <h2 style="font-weight:200; margin:20px 0; letter-spacing:0.2em;">${data.location_name}</h2>
                <div style="text-align:left;">
                    <p style="line-height:2.2; color:#333; margin-bottom:30px; font-size:0.95rem;">${data.description}</p>
                    <div style="background:#f9f7f2; padding:25px; border-left:2px solid #1a1a1a;">
                        <p style="font-family:'Montserrat'; font-size:0.6rem; color:#999; letter-spacing:0.3em; margin-bottom:10px;">RECOMMENDED ROUTE</p>
                        <p style="font-size:0.85rem; line-height:1.8; color:#1a1a1a;">${data.route_tips}</p>
                    </div>
                </div>
                <button class="btn-enter" style="margin-top:50px; width:100%; max-width:200px;" onclick="closeModal()">Close</button>
            </div>
        </div>`;
  document.body.insertAdjacentHTML("beforeend", modalHtml);
}

function closeModal() {
  const modal = document.getElementById("detail-modal");
  if (modal) modal.remove();
}
