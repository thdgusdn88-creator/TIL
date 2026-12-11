function App() {
  return (
    <div className="m-4">
      {/* Tailwind 클래스 표기법
      <p>속성-값 p-4</p>
      <p>속성-색상-진함정도 bg-blue-500</p>
      <p>
        조건: 클래스 button같은경우 hover(마우스커서가 올라가면):bg-blue-900
      </p> */}
      <div className="space-y-3">
        <p className="text-sm font-semibold text-indigo-500">KANT CAFE</p>
        <h1 className="text-3xl font-bold">오늘의 커피</h1>
        <p className="text-amber-600">최고급 블루마운틴 원두 사용</p>
      </div>

      {/* 박스 */}
      <div className="max-w-sm border border-slate-300 bg-white p-6 rounded-xl shadow-1xl">
        <h2 className="text-xl font-bold">오늘의 공지</h2>
        <p className="mt-2">오늘은 2차 역량 평가가 있습니다.</p>
      </div>

      {/* 버튼 처리 */}
      <div className="flex flex-wrap gap-7 mt-3">
        <button
          type="button"
          className="cursor-pointer bg-indigo-500 rounded-lg px-4 py-1 text-white hover:bg-indigo-700 active:scale-95 transition"
        >
          주문하기
        </button>
        <button
          type="button"
          disabled
          className="cursor-pointer rounded-lg bg-indigo-600 px-4 py-1 text-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          품절
        </button>
      </div>

      {/* 태그 or 뱃지 */}
      <div className="flex flex-wrap gap-2 mt-3">
        <span className="bg-emerald-300 px-3 py-1 rounded-full font-medium">
          판매중
        </span>
        <span className="bg-amber-300 px-3 py-1 rounded-full font-medium">
          인기메뉴
        </span>
        <span className="bg-slate-300 text-slate-700 px-3 py-1 rounded-full font-medium">
          품절메뉴
        </span>
      </div>

      {/* flex 양끝 정렬 */}
      <div className="flex items-center justify-between border-slate-300 border rounded-lg p-5 mt-5">
        <div>
          <span className="text-5xl">☕</span>
        </div>
        <span className="font-bold">4,500원</span>
      </div>

      {/* 카드 UI */}
      <article className="mt-5 max-w-sm overflow-hidden border border-slate-300 bg-white rounded-2xl shadow-2xl">
        <div className="grid aspect-video place-items-center bg-amber-100 text-6xl">
          ☕
        </div>
        <div className="space-y-3 p-5">
          <h2 className="text-xl font-bold">아메리카노</h2>
        </div>
      </article>
      <div className="max-w-sm space-y-4">
        <label className="block text-sm font-medium mt-10">
          이메일
          <input
            type="email"
            placeholder="name@exmple.com"
            className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 focus:ring-indigo-600"
          />
        </label>
        <label className="block text-sm fint-medium">
          카테고리
          <select className="mt-1 block w-full rounded-lg border border-slate-300 bg-white p-2">
            <option>전체</option>
            <option>커피</option>
            <option>티</option>
          </select>
        </label>
        <label className="flex items-conter gap-2 text-sm">
          <input type="checkbox" className="size-4 accent-indigo-600" />
          알림받기
        </label>
        <button
          type="button"
          className="w-full rounded-lg bg-indigo-600 py-2 text-white"
        >
          저장
        </button>
      </div>
      <div>
        <div
          role="status"
          className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-emerald-800"
        >
          <strong>✓ 주문 완료</strong>
          <p className="text-sm">주문이 정상적으로 접수되었습니다.</p>
        </div>
        <div></div>
        <div></div>
      </div>
    </div>
  );
}

export default App;
