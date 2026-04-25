const themeToggle = document.querySelector("#themeToggle");

themeToggle?.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  themeToggle.textContent = isDark ? "라이트 모드" : "다크 모드";
});
