export default function ReservationView() {
  return (
    <div className="card">
      <h2 className="h1">Reservation (회의실 예약률)</h2>
      <p className="p">
        여기에 회의실 예약률 대시보드(표/그래프)를 붙이면 됩니다. 
        지금은 자리만 만들어둔 상태예요.
      </p>

      <div className="grid">
        <div className="tile">
          <div className="tileTitle">오늘 예약률</div>
          <div className="small">예: 68% (연동 전에는 더미)</div>
        </div>
        <div className="tile">
          <div className="tileTitle">이번 주 피크</div>
          <div className="small">예: 수요일 14:00–16:00</div>
        </div>
        <div className="tile">
          <div className="tileTitle">주의 구간</div>
          <div className="small">예: 10% 미만 빈 시간대 추천</div>
        </div>
      </div>
    </div>
  );
}
