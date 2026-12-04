// 상태
const PRICE = 4500;
let qty = 0;

// 요소 가져오기
const qtyEl = document.querySelector("#qty");
const totalEl = document.querySelector("#total");
const plusBtn = document.querySelector("#plus");
const minusBtn = document.querySelector("#minus");

// 화면 자동 새로고침 방지
// TODO: #qty 의 textContent = qty
// TODO: #total 의 textContent = (PRICE * qty) 를 toLocaleString("ko-KR") + "원"
function render() {
  qtyEl.textContent = qty;
  totalEl.textContent = `${(PRICE * qty).toLocaleString("ko-KR")}원`;
}
// + 버튼
// TODO: plus.addEventListener("click", (event) => {
//   qty 1 증가
//   render()
//   event.target.id, qty 출력   → "plus 1"
// })
plusBtn.addEventListener("click", (event) => {
  qty += 1;
  render();
  console.log(event.target.id, qty);
});
// - 버튼
// TODO: minus.addEventListener("click", (event) => {
//   만약 qty 가 0 이면 → return (출력도 X)
//   qty 1 감소
//   render()
//   event.target.id, qty 출력   → "minus 2"
// })
minusBtn.addEventListener("click", (event) => {
  if (qty === 0) {
    return; // 아무것도 하지 않고 출력도 안 함
  }
  qty -= 1;
  render();
  console.log(event.target.id, qty);
});

// 요청사항 글자 수
// TODO: request.addEventListener("input", () => {
//   len = request 의 value 의 length
//   #req-len 의 textContent = `${len}/30`
//   #req-len 의 classList.toggle("warn", len 이 25 이상)
// })
const requestEl = document.querySelector("#request");
const reqLenEl = document.querySelector("#req-len");

requestEl.addEventListener("input", () => {
  const len = requestEl.value.length;
  reqLenEl.textContent = `${len}/30`;
  reqLenEl.classList.toggle("warn", len >= 25);
});
