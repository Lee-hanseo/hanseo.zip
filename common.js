// 11주차: 찾기 → 클릭 → 클래스 붙였다 떼기
const hamburger = document.querySelector("#hamburger");
const menu = document.querySelector(".menu");
hamburger.addEventListener("click", () => {
  menu.classList.toggle("open");
});
const darkBtn = document.querySelector("#darkBtn");
darkBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});
