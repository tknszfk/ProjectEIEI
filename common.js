// 🌙 ระบบโหมดกลางวัน / กลางคืน
document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.getElementById("toggleMode");
  if (toggleBtn) {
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
  }

  // 🏠 โลโก้กลับหน้าแรก หรือรีเฟรชถ้าอยู่หน้า index
  const logo = document.querySelector(".logo");
  if (logo) {
    logo.addEventListener("click", () => {
      if (window.location.pathname.includes("index.html") || window.location.pathname === "/") {
        window.location.reload(); // ถ้าอยู่หน้าแรก ให้รีเฟรช
      } else {
        window.location.href = "index.html"; // ถ้าอยู่หน้าอื่น ให้กลับหน้าแรก
      }
    });
  }
});