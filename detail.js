// อ่านค่า title จาก URL
const params = new URLSearchParams(window.location.search);
const title = params.get("title");

// 📚 ข้อมูลมังงะ
const comics = {
    TheDivineDemonsGrandAscension: {
        name: "The Divine Demon’s Grand Ascension",
        cover: "https://www.sing-manga.com/wp-content/uploads/2025/10/The-Divine-Demons-Grand-Ascension.webp",
        synopsis: "เมื่อพวกมันรวมกัน โลกจึงขนานนามว่า “ตำหนักมาร” และบัดนี้ ในสถานศักดิ์สิทธิ์แห่งเหล่ามารทั่วหล้า “เทวมาร” ผู้จะกลืนกินทุกสิ่งในยุทธภพก็ ได้ลืมตาตื่นขึ้นแล้ว!",
        genres: ["Action", "Fantasy", "Martial Arts"],
        rating: 9.1,
        status: "Ongoing",
        type: "Manhwa",
        chapters: 2
    },

    TheMadDogoftheDukesEstate: {
        name: "The Mad Dog of the Duke’s Estate",
        cover: "https://www.sing-manga.com/wp-content/uploads/2025/09/The-Mad-Dog-of-the-Dukes-Estate.webp",
        synopsis: "Synopsis The Mad Dog of the Duke’s Estate ในชาติก่อน ฉันเคยเป็นหมาใส่ปลอกคอที่ซื่อสัตย์… แต่ชาตินี้ จะเป็นหมาบ้าให้ดู !เขาเคยเป็นดาบให้ราชาผู้บ้าคลั่ง สุดท้ายกลับถูกหักหลังและสิ้นใจด้วยน้ำมือของเพื่อนสนิท… แล้วพอตื่นขึ้นมาอีกที… กลับพบว่าตัวเองมาเกิดใหม่ในร่างของหลานชายคนเล็กของเพื่อนคนนั้น ไม่เอาแล้วชีวิตแบบเดิม ไม่เอาทั้งปลอกคอ ความภักดี หรือชะตากรรมที่ถูกขีดไว้ ในชาตินี้… เขาจะใช้ชีวิตอย่างอิสระ ใช้ชีวิตแบบหมาบ้าที่ไม่มีใครควบคุมได้อีกต่อไปฉันชดใช้หมดแล้วในชาติก่อน… ชาตินี้ ขอเป็นหมาบ้าให้โลกจำ !",
        genres: ["Romance", "Drama", "Revenge"],
        rating: 8.7,
        status: "Ongoing",
        type: "Manhwa",
        chapters: 2
    },
    RealityQuest: {
        name: "Reality Quest",
        cover: "https://manga-lc.net/wp-content/uploads/2023/01/Reality-Quest-193x278.jpg",
        synopsis: "เรื่องย่อ : Reality Quest  เนื่องจากการขู่เข็ญของโรงเรียนที่จะเอาไอเทมเกมมาให้เขา ฮา โดวาน รถรับส่งเกมที่โชคร้าย เสียชีวิตหลังจากเล่นเกมทั้งคืนเป็นเวลาหนึ่งสัปดาห์ ทันทีที่เขาตาย เขาได้เกิดใหม่ในห้องเรียนหนึ่งสัปดาห์ก่อนที่เขาจะตาย… ทุกอย่างก็เหมือนเดิมในวันนั้น สิ่งเดียวที่เปลี่ยนไปคือลอยอยู่ต่อหน้าเขา! อะไร? ใช้ทักษะของเกมที่เล่นมาจนถึงตอนนี้เพื่อเอาชนะคนพาล…?!?!",
        genres: ["Action", "Comedy", "Drama", "Fantasy", "Manhwa", "School Life"],
        rating: 9.6,
        status: "Ongoing",
        type: "Manhwa",
        chapters: 1
    },
};

// อ้างอิง element
const cover = document.getElementById("comicCover");
const titleEl = document.getElementById("comicTitle");
const synopsis = document.getElementById("comicSynopsis");
const genres = document.getElementById("comicGenres");
const chapterList = document.getElementById("chapterList");
const readFirst = document.getElementById("readFirst");
const readLatest = document.getElementById("readLatest");

// เพิ่มข้อมูลเพิ่มเติม
const rating = document.getElementById("comicRating");
const status = document.getElementById("comicStatus");
const type = document.getElementById("comicType");

// กลับหน้าแรกเมื่อคลิกโลโก้
document.getElementById("logo").addEventListener("click", () => {
    window.location.href = "index.html";
});

// แสดงข้อมูลเรื่อง
if (!comics[title]) {
    titleEl.textContent = "❌ ไม่พบข้อมูลเรื่องนี้";
} else {
    const comic = comics[title];
    cover.src = comic.cover;
    titleEl.textContent = comic.name;
    synopsis.textContent = comic.synopsis;
    rating.textContent = comic.rating;
    status.textContent = comic.status;
    type.textContent = comic.type;

    // ประเภท
    genres.innerHTML = comic.genres.map(g => `<span class="genre-tag">${g}</span>`).join(" ");

    // ปุ่มเริ่มอ่าน
    readFirst.addEventListener("click", () => {
        window.location.href = `reader1.html?title=${title}&chapter=1`;
    });

    // ปุ่มอ่านตอนล่าสุด
    // ปุ่มอ่านตอนล่าสุด + แสดงเลขตอนล่าสุด
    readLatest.textContent = ` อ่านตอนที่ ${comic.chapters}`;
    readLatest.addEventListener("click", () => {
        window.location.href = `reader1.html?title=${title}&chapter=${comic.chapters}`;
    });

    // ตอนทั้งหมด
    for (let i = comic.chapters; i >= 1; i--) {
        const chap = document.createElement("div");
        chap.className = "chapter-item";
        chap.textContent = `ตอนที่ ${i}`;
        chap.addEventListener("click", () => {
            window.location.href = `reader1.html?title=${title}&chapter=${i}`;
        });
        chapterList.appendChild(chap);
    }
}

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
});
if (!comics[title]) {
    document.querySelector(".detail-container").innerHTML = `
        <h2 style="text-align:center; color:red; margin-top:50px;">
            ❌ ไม่พบข้อมูลเรื่องนี้<br><br>
            <a href="index.html" style="color:#ff3c3c; text-decoration:underline;">กลับหน้าหลัก</a>
        </h2>
    `;
}
document.getElementById("logo").addEventListener("click", () => {
    window.location.href = "index.html";
});