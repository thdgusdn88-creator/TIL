// =====================================================
// JS 일일 미션 2일차 · KANT 체육센터 수강료 계산기 개선
// 실행: js-basics 폴더에서 `node mission2.js`
// ※ 뼈대(스캐폴드) 파일입니다. TODO 부분을 직접 채워 보세요.
// =====================================================

// ---------- 5번: 요금 규칙을 함수로 나누기 ----------

// [1] 선언보다 위에서 호출 → 함수 "선언문"은 호이스팅되므로 동작해야 합니다.
console.log(`호이스팅 확인: ${getBaseFee(17)}원`);

// 1. 함수 선언문
function getBaseFee(age) {
  if (Number.isNaN(age)) {
    //age가 NaN이면 null 반환 (Number.isNaN 사용)
    return null;
  }
  if (age <= 19) {
    return 40000;
  } else if (age <= 64) {
    return 60000;
  } else {
    return 30000;
  }
}
// TODO 1: age가 NaN이면 null 반환 (Number.isNaN 사용)
// TODO 2: 19세 이하 40000 / 20~64세 60000 / 65세 이상 30000
//   힌트: 조건을 "작은 나이부터" 차례로 확인하면 if 3개로 충분합니다.

// 2. 함수 표현식 (const 변수에 function을 담는 형태)
const getWeekendFee = function (day) {
  switch (day) {
    case "토":
    case "일":
      return 5000;
    default:
      return 0;
  }
};
// TODO: switch (day) 로 "토", "일"이면 5000, 그 외(default)는 0 반환
//   힌트: case "토": 와 case "일": 를 연달아 쓰면 같은 처리를 공유할 수 있어요.

// 3. 화살표 함수 (hasCoupon 기본값 false) => 값을 안넣으면 false 적용
const applyDiscount = (fee, isMember, hasCoupon = false) => {
  if (!isMember) {
    return fee;
  }
  // 회원이면 10% 할인 해주기 위한 수식 변수에 할당
  let discounted = Math.round(fee * 0.9);
  if (hasCoupon) {
    discounted -= 5000;
  }
  return discounted;
};
// TODO 1: 비회원이면 fee 그대로 반환
// TODO 2: 회원이면 Math.round(fee * 0.9)
// TODO 3: 쿠폰이 있으면 거기서 5000을 더 빼서 반환
//   요금 규칙 순서 1→2→3→4를 지켰는지 확인하세요.

// 함수 선언문: 위 세 함수를 차례로 호출
function calcFee(ageText, day, isMember, hasCoupon) {
  const age = Number(ageText); // ageText(문자열)를 숫자로 바꾸기 → "abc"는 NaN
  const baseFee = getBaseFee(age); //getBaseFee 결과가 null이면 null 반환
  if (baseFee === null) {
    return null;
  }
  const fee = baseFee + getWeekendFee(day);
  return applyDiscount(fee, isMember, hasCoupon); // hasCoupon 안넘기면 기본값 false적용
}
// TODO 1: ageText(문자열)를 숫자로 바꾸기 → "abc"는 NaN이 되어야 합니다.
// TODO 2: getBaseFee 결과가 null이면 null 반환
// TODO 3: 기본 요금 + 주말 요금 → applyDiscount에 넘겨 결과 반환
//   질문: hasCoupon을 안 넘기면(undefined) applyDiscount의 기본값이 적용될까요?

// [2] 이수영 ("17", "토", 회원, 쿠폰 있음)
console.log(`이수영: ${calcFee("17", "토", true, true)}원`);

// [3] 김칸트 ("30", "화", 회원) → 네 번째 인수 생략!
console.log(`김칸트: ${calcFee("30", "화", true)}원`);

// [4] 정우주 ("abc", "월", 비회원, 쿠폰 없음) → ?? "나이를 확인해 주세요"
console.log(
  `정우주: ${calcFee("abc", "월", false, false) ?? "나이를 확인해 주세요"}`,
);

// ---------- 6번: 객체 배열과 콜백으로 명단 처리 ----------
console.log("=== 수강생 명단 ===");

// TODO 1: 1일차 네 명을 객체로 만들어 members 배열에 담기
const members = [
  { name: "이수영", ageText: "17", day: "토", isMember: true, hasCoupon: true },
  {
    name: "김칸트",
    ageText: "30",
    day: "화",
    isMember: true,
    hasCoupon: false,
  },
  {
    name: "박건강",
    ageText: "70",
    day: "일",
    isMember: false,
    hasCoupon: true,
  },
  {
    name: "최하늘",
    ageText: "45",
    day: "수",
    isMember: false,
    hasCoupon: false,
  },
];

// TODO 2: push()로 정우주를 맨 뒤에, unshift()로 한바다를 맨 앞에
members.push({
  name: "정우주",
  ageText: "abc",
  day: "월",
  isMember: false,
  hasCoupon: false,
});
members.unshift({
  name: "한바다",
  ageText: "8",
  day: "일",
  isMember: true,
  hasCoupon: false,
});

// TODO 3: length, [0], at(-1) 로 출력
console.log(
  `수강생${members.length}명 / 첫 번째: ${members[0].name} / 마지막: ${members.at(-1).name}`,
);
//   예) 수강생 6명 / 첫 번째: 한바다 / 마지막: 정우주

// TODO 4: 배열과 콜백을 받아 for...of로 요소를 하나씩 action에 넘기는 함수
function forEachMember(list, action) {
  for (const member of list) {
    action(member);
  }
}

const names = [];
const fees = [];

forEachMember(members, (m) => {
  names.push(m.name);

  const fee = calcFee(m.ageText, m.day, m.isMember, m.hasCoupon);
  if (fee === null) {
    console.log(`${m.name}: 나이를 확인해 주세요`);
    return;
  }

  fees.push(fee);
  console.log(`${m.name}: ${fee}원`);
});
//   - names에 이름 push
//   - calcFee로 수강료 계산 (m의 속성 4개를 넘기기)
//   - null이면 "이름: 나이를 확인해 주세요" 출력 후 return
//   - 아니면 fees에 push 하고 출력

// TODO 6: 합계와 반올림 평균을 toLocaleString("ko-KR")로 출력 (인원은 fees.length)
let totalFee = 0;
for (const fee of fees) {
  totalFee += fee;
}
const averageFee = Math.round(totalFee / fees.length);

console.log(
  `계산 완료 ${fees.length}명 · 합계 ${totalFee.toLocaleString("ko-KR")}원 · 평균 ${averageFee.toLocaleString("ko-KR")}원`,
);
//   힌트: 합계는 for...of로 더해도 되고, 아직 안 배웠다면 reduce는 쓰지 않아도 됩니다.

// TODO 7: includes()로 박건강, indexOf()로 최하늘·강하늘 위치 출력
console.log(
  `박건강 등록 여부: ${names.includes("박건강")} / 최하늘 위치: ${names.indexOf("최하늘")} / 강하늘 위치: ${names.indexOf("강하늘")}`,
);

// TODO 8: slice(1, 5)로 기존 4명만 잘라 템플릿 리터럴로 출력
console.log(`기존 수강생: ${names.slice(1, 5)}`);
//   질문: 배열을 ${}에 넣으면 왜 쉼표로 이어진 문자열이 될까요?

// ---------- 7번: 센터 정보 객체 & JSON ----------
console.log("=== 센터 정보 JSON ===");

const center = {
  name: "KANT 체육센터",
  phone: "02-123-4567",
  courses: ["수영기초", "아쿠아로빅"],
  memo: "임시 메모",
};

center.phone = "02-765-4321"; // 1. 수정
delete center.memo; // 2. 삭제
center.openTime = "06:00"; // 3. 추가
center.courses.push("필라테스"); // 4. 배열 속성에 추가
center.monthlyTotal = totalFee; // 5. 6번의 합계
//   (6번에서 합계를 변수에 담아 두었는지 확인하세요!)

// TODO 6: JSON.stringify → json 출력
const json = JSON.stringify(center);
console.log(json);

// TODO 7: JSON.parse → saved, typeof json / typeof saved 출력
const saved = JSON.parse(json);
console.log(typeof json, typeof saved);
// TODO 8: saved에서 이름, 강좌 수, 마지막 강좌, 쉼표 넣은 수강료를 한 줄로 출력
console.log(
  `${saved.name} · 강좌 ${saved.courses.length}개 (최근 추가: ${saved.courses.at(-1)}) · 이번 달 수강료 ${saved.monthlyTotal.toLocaleString("ko-KR")}원`,
);

// 생각해 보기: center를 const로 선언했는데 왜 속성은 바꿀 수 있을까요?
