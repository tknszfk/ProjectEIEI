// อ่านค่าจาก URL เช่น ?title=TheDivineDemonsGrandAscension&chapter=2
const params = new URLSearchParams(window.location.search);
const title = params.get("title") || "TheDivineDemonsGrandAscension";
const chapter = parseInt(params.get("chapter")) || 1;

// 📚 ข้อมูลมังงะ
const comics = {
    TheDivineDemonsGrandAscension: {
        name: "The Divine Demon’s Grand Ascension",
        chapters: {
            1: [
                "https://images-delivery.com/a18927f6-05d6-4904-b211-19733dfdd3a1.webp",
                "https://images-delivery.com/3f694846-f5a9-45e6-b361-d673775e7dd7.webp",
                "https://images-delivery.com/6d23fd10-3194-46a2-bfaf-1dc711eede94.webp",
                "https://images-delivery.com/d71ffda4-9262-4ccc-ac1b-1d410cc52c23.webp",
                "https://images-delivery.com/9fdfd814-3e9e-48ad-a5e2-562aa0e18f51.webp",
                "https://images-delivery.com/aba6dec7-7cf0-48e5-90c6-b4d285f3bc7c.webp",
                "https://images-delivery.com/58c72a3a-9942-425a-a720-f18d02133c86.webp",
                "https://images-delivery.com/bb4b7bd9-d980-4be6-9a0c-d1e1dbbfa824.webp",
                "https://images-delivery.com/5a9644e0-3377-4a3e-97dc-da1afe147830.webp",
                "https://images-delivery.com/6a88b003-1e25-46f3-ae13-c2ed907f6472.webp",
                "https://images-delivery.com/af268d89-262a-4162-a45d-7eda16810804.webp",
                "https://images-delivery.com/e0918704-2914-45a7-8bf8-24d89ff9d091.webp",
                "https://images-delivery.com/7b2f562f-416f-4367-8b3f-2eb6cc9d7399.webp",
                "https://images-delivery.com/4ab8dbb7-1b51-4afe-ab52-3707b20289f1.webp",
                "https://images-delivery.com/4730c266-258f-4d97-bc97-5b4ad9917629.webp",
                "https://images-delivery.com/06a8136b-8a69-47fb-9b90-e1c673d19126.webp",
                "https://images-delivery.com/a7eaa362-ade5-49c5-b648-f1774b864cec.webp",
                "https://images-delivery.com/444975a3-2456-4793-a0db-f9c50ac4a8c0.webp",
            ],
            2: [
                "https://images-delivery.com/4c442d81-6f09-4f96-a13d-9ace0e6b86ea.webp",
                "https://images-delivery.com/4b7cb362-5d31-4233-8a75-0680c44dc144.webp",
                "https://images-delivery.com/3b166d39-8c8d-4e9c-9595-08dba4e76dda.webp",
                "https://images-delivery.com/7a146a88-b9c6-4711-ace8-eafb469024cc.webp",
                "https://images-delivery.com/59103974-51e6-4ae2-b936-8ff1040214ee.webp",
                "https://images-delivery.com/37014f75-0550-492a-9f07-1ae83b521d7f.webp",
                "https://images-delivery.com/cd6a071f-003d-4964-a843-0a848770c9f7.webp",
                "https://images-delivery.com/8c51b34e-e631-421a-b656-81a94fa93ef5.webp",
                "https://images-delivery.com/487ead76-a92f-4d4f-8451-2b799834cb53.webp",
                "https://images-delivery.com/88409045-4379-4c1e-8465-12fda92d113f.webp",
            ]
        }
    },
    TheMadDogoftheDukesEstate: {
        name: "The Mad Dog of the Duke’s Estate",
        chapters: {
            1: [
                "https://images-delivery.com/e50f4913-27a3-44a3-a714-94eb4f4465bf.webp",
                "https://images-delivery.com/fa6deb76-7be2-491e-9398-4251999b1eb1.webp  ",
                "https://images-delivery.com/d4e17c4c-6f43-4d62-b6c1-9bf3643b8990.webp",
                "https://images-delivery.com/6ae4126e-5df3-4af6-88f4-085fc7e9d2ae.webp",
                "https://images-delivery.com/a586a4b7-ed73-4170-afef-99b93e064b8e.webp",
                "https://images-delivery.com/218dcfd2-de0c-40fa-8afd-3899b65141f1.webp",
                "https://images-delivery.com/1abc9c1d-8ea7-4bc6-b7e3-186bbf9eef35.webp",
                "https://images-delivery.com/f51230ac-fc8a-498b-9e22-b5c55981da1d.webp",
                "https://images-delivery.com/cc992c08-cded-4b4a-8ab3-79b6f17de9c9.webp",
                "https://images-delivery.com/8be9053d-98c5-42d6-ba06-d8bea6016a0a.webp",
                "https://images-delivery.com/0fb8ec29-ae3d-4cae-82c6-ea14c6396c68.webp",
                "https://images-delivery.com/b5d03ac2-74fc-4e9f-b600-b5d7786469a5.webp",
                "https://images-delivery.com/5201d887-1ade-46ac-9106-fa87f5af4418.webp",
                "https://images-delivery.com/f7adbb52-8ff6-437f-93fb-75fa27bf9eb4.webp",
                "https://images-delivery.com/31cb08c1-6f5f-41cd-b4fb-56e57bb465ff.webp",
                "https://images-delivery.com/12072884-6337-4fa6-bb45-7be9fcbe74e3.webp",
                "https://images-delivery.com/314b03fc-9e6e-4b06-84bc-c82a1d7fe3c2.webp",
                "https://images-delivery.com/acc73e18-2ab7-49dc-9bd4-aac34da5628e.webp",
                "https://images-delivery.com/b0c775bb-3f51-4e28-9f99-ba9746834dfc.webp",
                "https://images-delivery.com/5778bfb4-7c3c-4d49-a0d4-c956b42730cb.webp",
                "https://images-delivery.com/12b7d4cb-59f1-4b86-9aa6-61c0763fb45b.webp",
                "https://images-delivery.com/e4aa706e-4d71-4e98-8dc1-38885c5564d9.webp",
                "https://images-delivery.com/1023a034-119a-49de-a4f0-2c409c6f2b88.webp",
                "https://images-delivery.com/1269c5f6-fce9-4ab5-9bc3-774cf235b9e3.webp",
            ],
            2: [
                "https://images-delivery.com/a39fae73-a2e3-4425-aeb3-cf04ee2dd2cf.jpg",
                "https://images-delivery.com/6bbe3323-90d4-425d-8a15-38306610b4e1.jpg",
                "https://images-delivery.com/6bbe3323-90d4-425d-8a15-38306610b4e1.jpg",
                "https://images-delivery.com/8bb7aeec-31a9-4ded-b3b1-7d4b0246ef30.jpg",
                "https://images-delivery.com/5c4aa6e4-8e71-4dc3-b5cd-17e28f923369.jpg",
                "https://images-delivery.com/6e4db0a9-3a9f-4387-ba75-fcac4d923c80.jpg",
                "https://images-delivery.com/d6152b49-beb4-4b9d-b677-02d5547fb3ea.jpg",
                "https://images-delivery.com/2d087965-3b2f-4b85-98d9-f11b27b86443.jpg",
            ]
        }
    },
    RealityQuest: {
        name: "Reality Quest",
        chapters: {
            1: [
                "https://mangaclaw.com/5353bRtXVhcImaPJznE/new_image-1.jpg",
                "https://mangaclaw.com/5353bRtXVhcImaPJznE/new_image-2.jpg",
                "https://mangaclaw.com/5353bRtXVhcImaPJznE/new_image-3.jpg",
                "https://mangaclaw.com/5353bRtXVhcImaPJznE/new_image-4.jpg",
                "https://mangaclaw.com/5353bRtXVhcImaPJznE/new_image-5.jpg",
                "https://mangaclaw.com/5353bRtXVhcImaPJznE/new_image-6.jpg",
                "https://mangaclaw.com/5353bRtXVhcImaPJznE/new_image-7.jpg",
                "https://mangaclaw.com/5353bRtXVhcImaPJznE/new_image-8.jpg",
                "https://mangaclaw.com/5353bRtXVhcImaPJznE/new_image-9.jpg ",
                "https://mangaclaw.com/5353bRtXVhcImaPJznE/new_image-10.jpg ",
                "https://mangaclaw.com/5353bRtXVhcImaPJznE/new_image-11.jpg",
                "https://mangaclaw.com/5353bRtXVhcImaPJznE/new_image-12.jpg ",
                "https://mangaclaw.com/5353bRtXVhcImaPJznE/new_image-13.jpg ",
                "https://mangaclaw.com/5353bRtXVhcImaPJznE/new_image-14.jpg",
                "https://mangaclaw.com/5353bRtXVhcImaPJznE/new_image-15.jpg",
                "https://mangaclaw.com/5353bRtXVhcImaPJznE/new_image-16.jpg ",
                "https://mangaclaw.com/5353bRtXVhcImaPJznE/new_image-17.jpg",
                "https://mangaclaw.com/5353bRtXVhcImaPJznE/new_image-18.jpg",
                "https://mangaclaw.com/5353bRtXVhcImaPJznE/new_image-19.jpg",
                "https://mangaclaw.com/5353bRtXVhcImaPJznE/new_image-20.jpg",
                "https://mangaclaw.com/5353bRtXVhcImaPJznE/new_image-21.jpg",
                "https://mangaclaw.com/5353bRtXVhcImaPJznE/new_image-22.jpg",
                "https://mangaclaw.com/5353bRtXVhcImaPJznE/new_image-23.jpg",
                "https://mangaclaw.com/5353bRtXVhcImaPJznE/new_image-24.jpg",
            ],
        }
    }
};

// อ้างอิง elements
const titleEl = document.getElementById("comicTitle");
const readerContainer = document.querySelector(".reader-container");
const chapterSelect = document.getElementById("chapterSelect");
const chapterSelectBottom = document.getElementById("chapterSelectBottom");
const prevBtn = document.getElementById("prevChapter");
const nextBtn = document.getElementById("nextChapter");
const prevBtnBottom = document.getElementById("prevChapterBottom");
const nextBtnBottom = document.getElementById("nextChapterBottom");

// โหลดตอน
function loadChapter() {
    const comic = comics[title];
    if (!comic) {
        titleEl.textContent = "❌ ไม่พบข้อมูลเรื่องนี้";
        return;
    }

    const totalChapters = Object.keys(comic.chapters).length;
    const pages = comic.chapters[chapter];
    titleEl.textContent = `${comic.name} - ตอนที่ ${chapter}`;

    readerContainer.innerHTML = "";
    if (pages) {
        pages.forEach(src => {
            const img = document.createElement("img");
            img.src = src;
            img.alt = `${comic.name} ตอน ${chapter}`;
            readerContainer.appendChild(img);
        });
    } else {
        readerContainer.innerHTML = "<p>❌ ยังไม่มีภาพในตอนนี้</p>";
    }

    // dropdown ทั้งบนและล่าง
    [chapterSelect, chapterSelectBottom].forEach(select => {
        select.innerHTML = "";
        for (let i = 1; i <= totalChapters; i++) {
            const option = document.createElement("option");
            option.value = i;
            option.textContent = `ตอนที่ ${i}`;
            if (i === chapter) option.selected = true;
            select.appendChild(option);
        }
    });

    // ปิดปุ่มขอบ
    prevBtn.disabled = prevBtnBottom.disabled = chapter <= 1;
    nextBtn.disabled = nextBtnBottom.disabled = chapter >= totalChapters;
}

loadChapter();

function goToChapter(num) {
    window.location.href = `reader1.html?title=${title}&chapter=${num}`;
}

// ✅ event listener
[chapterSelect, chapterSelectBottom].forEach(select => {
    select.addEventListener("change", e => goToChapter(e.target.value));
});
[prevBtn, prevBtnBottom].forEach(btn => {
    btn.addEventListener("click", () => goToChapter(chapter - 1));
});
[nextBtn, nextBtnBottom].forEach(btn => {
    btn.addEventListener("click", () => goToChapter(chapter + 1));
});

// ✅ ปุ่มกลับหน้าแรก
document.getElementById("logo").addEventListener("click", () => {
    window.location.href = "index.html";
});

// 🌙 โหมดกลางวัน/กลางคืน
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
        localStorage.setItem("theme", isLight ? "light" : "dark");
        toggleBtn.textContent = isLight ? "🌙 โหมดกลางคืน" : "☀️ โหมดกลางวัน";
    });
});

// ⬆ ปุ่มกลับขึ้นบนสุด
const scrollTopBtn = document.getElementById("scrollTopBtn");
window.addEventListener("scroll", () => {
    scrollTopBtn.style.display = window.scrollY > 300 ? "block" : "none";
});
scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});