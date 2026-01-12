export default function QuoteCompareView() {
  return (
    <div className="card">
      <h2 className="h1">견적서 비교</h2>
      <p className="p">
        여기에 CSV 업로드/비교 결과 테이블을 붙일 수 있습니다.
        (Streamlit로 만들 계획이면, 이 탭은 링크로 빼도 돼요.)
      </p>

      <div className="grid">
        <div className="tile">
          <div className="tileTitle">기능 로드맵</div>
          <div className="small">
            1) 견적 CSV 업로드 → 2) 표준단가 CSV 업로드 → 3) 유사도 매칭 →
            4) 차이율/영향금액 표시 → 5) 결과 CSV 다운로드
          </div>
        </div>
        <div className="tile">
          <div className="tileTitle">팁</div>
          <div className="small">
            PDF 자동추출(AI)은 나중에 붙이고, 우선 CSV 비교 MVP부터 추천.
          </div>
        </div>
        <div className="tile">
          <div className="tileTitle">보안</div>
          <div className="small">
            API Key는 절대 프론트 코드에 하드코딩 금지(환경변수/서버에서 처리).
          </div>
        </div>
      </div>
    </div>
  );
}
