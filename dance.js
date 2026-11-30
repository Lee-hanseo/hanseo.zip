// 11주차 자료실 갤러리와 같은 구조
const bigPhoto = document.querySelector("#bigPhoto");
const thumbs = document.querySelectorAll(".thumb");
thumbs.forEach(thumb => {
  thumb.addEventListener("click", () => {
    bigPhoto.src = thumb.src;
  });
});
