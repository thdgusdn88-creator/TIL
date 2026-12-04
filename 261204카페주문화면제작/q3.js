let orders = [];

const form = document.querySelector("#order-form");
const msgEl = document.querySelector("#order-msg");
const listEl = document.querySelector("#order-list");

form.addEventListener("submit", (event) => {
  event.preventDefault(); // 새로고침 방지

  // 폼 입력값 → 객체
  const data = Object.fromEntries(new FormData(form));

  // 객체 스프레드: 주문번호 추가
  const order = { ...data, no: orders.length + 1 };

  // 배열 스프레드: push() 없이 새 배열로 교체
  orders = [...orders, order];

  msgEl.textContent = `${order.customer}님, ${order.menu} ${order.qty}잔 주문 완료! (주문번호 ${order.no})`;

  const li = document.createElement("li");
  li.textContent = `#${order.no} ${order.customer} - ${order.menu} x ${order.qty}`;
  listEl.append(li);

  console.log(orders.length, typeof order.qty);

  form.reset(); // 입력칸 비우기 (수량은 기본값 1로 복귀)
});
