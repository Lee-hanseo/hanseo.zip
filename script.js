// 추가 문법: 일정 시간마다 압축 해제 진행률을 변경합니다.
const loading = document.querySelector("#loading");
const bar = document.querySelector("#bar");
const percent = document.querySelector("#percent");
let progress = 0;
const timer = setInterval(() => {
  progress = progress + 10;
  bar.style.width = progress + "%";
  percent.textContent = progress + "%";
  if (progress >= 100) {
    clearInterval(timer);
    loading.style.display = "none";
  }
}, 180);

// 10~11주차: 클릭하면 글자 바꾸기
const tmiBtn = document.querySelector("#tmiBtn");
const tmi = document.querySelector("#tmi");
tmiBtn.addEventListener("click", () => {
  tmi.textContent = "비밀폴더를 열어주세요 ~";
});
const likeBtn = document.querySelector("#likeBtn");
const likeCount = document.querySelector("#likeCount");
let likes = 0;
likeBtn.addEventListener("click", () => {
  likes = likes + 1;
  likeCount.textContent = likes;
  if (likes >= 10) {
    likeCount.textContent = "친밀도 MAX!";
  }
});
