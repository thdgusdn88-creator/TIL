// 1. 요소 가져오기
// TODO: #cafe-title → title (querySelector)
const title = document.querySelector("#cafe-title");
// TODO: .menu 전부 → menus (querySelectorAll)
const menus = document.querySelectorAll(".menu");
// 2. 제목 글자, 메뉴 개수 출력
// TODO: title 의 textContent 출력
console.log(title.textContent);
// TODO: menus 의 length 출력
console.log(menus.length);

// 3. "1. 아메리카노" 형식으로 출력
// TODO: menus.forEach((menu, index) => { ... })
//   → `${index + 1}. ${menu 의 textContent}` 출력
menus.forEach((menu, index) => {
  console.log(`${index + 1}. ${menu.textContent}`);
});

// 4. 제목 바꾸기
// TODO: title 의 textContent = "KANT 카페 메뉴판"
title.textContent = "KANT 카페 메뉴판";

// 5. 카페라떼(두 번째)에 best 추가
// TODO: menus[?].classList.add("best")
// 빨갛게 강조하는 거임
menus[1].classList.add("best");

// 6. 녹차라떼(네 번째) 품절
// TODO: menus[?].classList.toggle("soldout")
// TODO: "녹차라떼 품절 여부:" + classList.contains("soldout") 출력
menus[3].classList.toggle("soldout"); // ===========> 클래스를 추가해줘서 가능한거임
console.log(`녹차라떼 품절 여부: ${menus[3].classList.contains("soldout")}`);

// 7. 아이스티 추가
// TODO: li = document.createElement("li")
// TODO: li 에 "menu" 클래스 추가, textContent = "아이스티"
// TODO: .menu-list 선택 → 맨 뒤에 li 붙이기 (append)
const iceTea = document.createElement("li");
iceTea.className = "menu";
iceTea.textContent = "아이스티";
document.querySelector(".menu-list").append(iceTea);

// 8. 바닐라라떼(세 번째) 삭제
// TODO: menus[?].remove()
menus[2].remove();

// 9. 공지
// TODO: #notice 의 innerHTML = "<b>NEW</b> 아이스티 출시!"
document.querySelector("#notice").innerHTML = "<b>NEW</b> 아이스티 출시!";

// 10. 최종 메뉴 수
// TODO: .menu 를 "다시" querySelectorAll 해서 length 출력
//   → "최종 메뉴 수: 4"
console.log(`최종 메뉴 수: ${document.querySelectorAll(".menu").length}`);
