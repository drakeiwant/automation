import { useMemo, useState } from "react";
import { TabButton } from "./components/TabButton";
import QuoteCompareView from "./components/views/QuoteCompareView";
import ConsumablesView from "./components/views/ConsumablesView";

type Tab = "quote" | "si";

const SPLINE_URL =
  "https://my.spline.design/chips-L9fj0sZuk9NbQc94XzJoABmQ/";

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>("quote");

  const view = useMemo(() => {
    switch (activeTab) {
      case "quote":
        return <QuoteCompareView />;
      case "si":
        return <ConsumablesView />;
    }
  }, [activeTab]);

  return (
    <>
      <div className="bg" aria-hidden="true">
        <iframe src={SPLINE_URL} title="Spline background" />
      </div>

      <div className="overlay">
        <header className="topbar">
          <div className="brand">Automation Portal</div>

          <nav className="tabs" aria-label="Top navigation">
            <a
              href="https://meeting-room-koidi5bb4usqlt7ifajsyf.streamlit.app/"
              target="_blank"
              rel="noreferrer"
              className="tabBtn"
              style={{ textDecoration: "none", display: "inline-block" }}
            >
              Reservation
            </a>
            <TabButton active={activeTab === "quote"} onClick={() => setActiveTab("quote")}>
              견적서 비교
            </TabButton>
            <TabButton active={activeTab === "si"} onClick={() => setActiveTab("si")}>
              S&amp;I 소모품
            </TabButton>
          </nav>
        </header>

        <main className="content">{view}</main>
      </div>
    </>
  );
}
