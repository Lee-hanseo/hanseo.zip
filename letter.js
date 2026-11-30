// 11주차: 입력값과 미리보기
const guestName = document.querySelector("#guestName");
const guestText = document.querySelector("#guestText");
const preview = document.querySelector("#preview");
const previewName = document.querySelector("#previewName");
const textCount = document.querySelector("#textCount");
guestName.addEventListener("input", () => {
  previewName.textContent = "From. " + guestName.value;
});
guestText.addEventListener("input", () => {
  preview.textContent = guestText.value;
  textCount.textContent = guestText.value.length + " / 100";
});
const sendBtn = document.querySelector("#sendBtn");
const notes = document.querySelector("#notes");
sendBtn.addEventListener("click", () => {
  if (guestText.value === "") {
    preview.textContent = "메시지를 입력해 주세요.";
  } else {
    // 추가 문법: 기존 메시지 뒤에 새 문단을 추가합니다.
    const note = document.createElement("p");
    let name = guestName.value;
    if (name === "") { name = "익명"; }
    note.textContent = guestText.value + " — From. " + name;
    notes.appendChild(note);
    guestText.value = "";
    guestName.value = "";
    preview.textContent = "메시지를 입력해 주세요.";
    previewName.textContent = "From. 익명";
    textCount.textContent = "0 / 100";
  }
});
