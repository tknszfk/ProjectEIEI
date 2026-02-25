// 🌙 โหมดกลางวัน / กลางคืน
document.addEventListener("DOMContentLoaded", () => {
    const toggleBtn = document.getElementById("toggleMode");
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "light") {
        document.body.classList.add("light-mode");
        toggleBtn.textContent = "🌙 โหมดกลางคืน";
    } else {
        toggleBtn.textContent = "☀️ โหมดกลางวัน";
    }

    toggleBtn.addEventListener("click", () => {
        const isLight = document.body.classList.toggle("light-mode");
        if (isLight) {
            localStorage.setItem("theme", "light");
            toggleBtn.textContent = "🌙 โหมดกลางคืน";
        } else {
            localStorage.setItem("theme", "dark");
            toggleBtn.textContent = "☀️ โหมดกลางวัน";
        }
    });

    // 🧾 รายการมังงะทั้งหมด
    const comics = [{
            id: "TheDivineDemonsGrandAscension",
            name: "The Divine Demon’s Grand Ascension",
            cover: "https://www.sing-manga.com/wp-content/uploads/2025/10/The-Divine-Demons-Grand-Ascension.webp",
            latestChapter: 2,
            isPopular: true
        },
        {
            id: "TheMadDogoftheDukesEstate",
            name: "The Mad Dog of the Duke’s Estate",
            cover: "https://www.sing-manga.com/wp-content/uploads/2025/09/The-Mad-Dog-of-the-Dukes-Estate.webp",
            latestChapter: 2,
            isPopular: true
        },
        {
            id: "Reality Quest",
            name: "Reality Quest",
            cover: "https://manga-lc.net/wp-content/uploads/2023/01/Reality-Quest-193x278.jpg",
            latestChapter: 1,
            isPopular: false
        },
        {
            id: "EternallyRegressingKnight",
            name: "Eternally Regressing Knight",
            cover: "https://manga-lc.net/wp-content/uploads/2025/09/Eternally-Regressing-Knight.jpg-copy-193x278.webp",
            latestChapter: 0,
            isPopular: false
        }
    ];

    // 🔥 ตอนอัปเดตล่าสุด
    const latestContainer = document.getElementById("latestComics");
    comics.forEach(comic => {
        const card = document.createElement("a");
        card.href = `detail.html?title=${comic.id}`;
        card.className = "card-link";
        card.innerHTML = `
      <div class="card">
        <img src="${comic.cover}" alt="${comic.name}">
        <div class="card-info">
          <h3>${comic.name}</h3>
          <p>ตอนที่ ${comic.latestChapter}</p>
        </div>
      </div>
    `;
        latestContainer.appendChild(card);
    });

    // ⭐ ยอดนิยม
    const popularContainer = document.getElementById("popularComics");
    comics
        .filter(c => c.isPopular)
        .forEach(comic => {
            const card = document.createElement("a");
            card.href = `detail.html?title=${comic.id}`;
            card.className = "card-link";
            card.innerHTML = `
        <div class="card">
          <img src="${comic.cover}" alt="${comic.name}">
          <div class="card-info">
            <h3>${comic.name}</h3>
            <p>กำลังมาแรง</p>
          </div>
        </div>
      `;
            popularContainer.appendChild(card);
        });

    // 🔍 ระบบค้นหา
    const searchInput = document.querySelector(".search-box input");
    const suggestionBox = document.getElementById("search-suggestions");

    searchInput.addEventListener("input", () => {
        const query = searchInput.value.toLowerCase().trim();
        suggestionBox.innerHTML = "";

        if (query.length === 0) {
            suggestionBox.style.display = "none";
            return;
        }

        const matches = comics.filter(c => c.name.toLowerCase().includes(query));

        if (matches.length === 0) {
            suggestionBox.style.display = "none";
            return;
        }

        matches.forEach(c => {
            const item = document.createElement("div");
            item.className = "suggestion-item";
            item.innerHTML = `
        <img src="${c.cover}" alt="${c.name}">
        <span>${c.name}</span>
      `;
            item.addEventListener("click", () => {
                window.location.href = `detail.html?title=${c.id}`;
            });
            suggestionBox.appendChild(item);
        });

        suggestionBox.style.display = "block";
    });
});