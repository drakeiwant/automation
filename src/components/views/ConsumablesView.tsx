export default function ConsumablesView() {
  return (
    <div className="card">
      <h2 className="h1">S&amp;I 소모품</h2>
      <p className="p">
        소모품 검색/재고/발주 요청 같은 내부 도구를 모아두는 탭입니다.
        지금은 자리만 만들어둔 상태예요.
      </p>

      <div className="grid">
        <div className="tile">
          <div className="tileTitle">자주 쓰는 링크</div>
          <div className="small">- 구매 요청 폼 / - 단가표 / - 공급사 연락처</div>
        </div>
        <div className="tile">
          <div className="tileTitle">AI 도구</div>
          <div className="small">- 자동 견적 요약 / - 문서 정리 / - 체크리스트 생성</div>
        </div>
        <div className="tile">
          <div className="tileTitle">메모</div>
          <div className="small">원하는 기능/요청사항을 계속 쌓아두면 됩니다.</div>
        </div>
      </div>
    </div>
  );
}
