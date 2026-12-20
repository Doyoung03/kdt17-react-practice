import { useState } from "react";
import "./TrafficLight.css";

function TrafficLight() {
  //상태 및 이벤트 함수 작성
  const [light, setLight] = useState("red");

  //신호 변경하기 클릭시
  function handleChangeLight() {
    if (light === "red") {
      setLight("yellow");
    } else if (light === "yellow") {
      setLight("green");
    } else {
      setLight("red");
    }
  }

  //초기화
  function handleReset() {
    setLight("red");
  }

  //안내 문구 반환
  function getMessage() {
    if (light === "red") {
      return "멈추세요!";
    } else if (light === "yellow") {
      return "주의해요!";
    } else {
      return "지나가세요!";
    }
  }

  return (
    <main className={`traffic-app ${light}`}>
      <h1>TRAFFIC LIGHT</h1>

      <div className="traffic-light">
        <div className={`light red ${light === "red" ? "active" : ""}`}></div>
        <div
          className={`light yellow ${light === "yellow" ? "active" : ""}`}
        ></div>
        <div
          className={`light green ${light === "green" ? "active" : ""}`}
        ></div>
      </div>

      <p className="message">{getMessage()}</p>

      <div className="actions">
        <button type="button" onClick={handleChangeLight}>
          신호 변경하기
        </button>
        <button type="button" onClick={handleReset}>
          초기화
        </button>
      </div>
    </main>
  );
}

export default TrafficLight;
