import { useState, useRef } from "react";
import "./Battery.css";

function Battery() {
  // State 및 Ref 선언
  const [level, setLevel] = useState(40);
  const [record, setRecord] = useState(null);
  const [power, setPower] = useState(false);

  const chargeCount = useRef(0);
  const lastCharge = useRef(null);
  const history = useRef([]);
  const timerId = useRef(null);
  const currentLevel = useRef(40);

  const cells = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
  // 이벤트 핸들러 작성

  // 배터리 잔량 변경
  function changeLevel(nextLevel) {
    currentLevel.current = nextLevel;
    setLevel(nextLevel);
    setRecord(null);

    if (nextLevel === 0) {
      stopPower();
    }
  }

  //사용하기
  function handleUse() {
    const before = currentLevel.current;

    if (before > 0) {
      history.current.push(`사용 ${before}%에서 ${before - 10}%로 감소`);
      changeLevel(before - 10);
    }
  }

  //충전
  function handleCharge() {
    const before = currentLevel.current;

    if (before < 100) {
      lastCharge.current = before;
      history.current.push(`충전 ${before}%에서 ${before + 10}%로 증가`);
      changeLevel(before + 10);
      chargeCount.current += 1;
    }
  }

  // 충전 기록
  function handleHistory() {
    setRecord({
      count: chargeCount.current,
      last: lastCharge.current,
      list: [...history.current],
    });
  }

  // 초기화
  function handleReset() {
    changeLevel(40);
    chargeCount.current = 0;
    lastCharge.current = null;
    history.current = [];

    stopPower();
  }

  // 배터리 색상
  function getColor() {
    if (level <= 20) {
      return "red";
    } else if (level <= 50) {
      return "yellow";
    } else {
      return "green";
    }
  }

  // 안내 문구 반환
  function getMessage() {
    if (level === 0) {
      return "배터리가 방전되었습니다.";
    } else if (level <= 20) {
      return "배터리가 부족합니다.";
    } else if (level <= 50) {
      return "배터리 충전이 필요합니다.";
    } else if (level === 100) {
      return "충전이 완료되었습니다!";
    } else {
      return "배터리 사용 가능";
    }
  }

  // 전원 끄기
  function stopPower() {
    clearInterval(timerId.current);
    timerId.current = null;
    setPower(false);
  }

  // 전원 켜기, 끄기
  function handlePower() {
    if (timerId.current !== null) {
      stopPower();
    } else if (currentLevel.current > 0) {
      setPower(true);

      timerId.current = setInterval(function () {
        handleUse();
      }, 10000);
    }
  }

  return (
    <main className="battery-app">
      <div className="battery-card">
        <header className="battery-header">
          <h1>Battery Simulator</h1>
          <span className="battery-version">V.01</span>
        </header>
        <section className="battery-display">
          <p className="battery-label">BATTERY LEVEL</p>
          <p className="battery-percent">
            <strong>{level}</strong>
            <span>%</span>
          </p>
          <div className="battery-gauge">
            <div className="battery-body">
              <div className={`battery-cells ${getColor()}`}>
                {cells.map(function (cell) {
                  return (
                    <span
                      key={cell}
                      className={`cell ${level >= cell ? "active" : ""}`}
                    ></span>
                  );
                })}
              </div>
            </div>
            <div className="battery-terminal"></div>
          </div>
          <div className="battery-scale">
            <span>0%</span>
            <span>50%</span>
            <span>100%</span>
          </div>
          <p className={`battery-message ${getColor()}`} aria-live="polite">
            {getMessage()}
          </p>
        </section>
        <div className="battery-actions">
          <button
            type="button"
            className="btn-use"
            onClick={handleUse}
            disabled={level === 0}
          >
            <svg
              className="bi bi-dash"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M4 8a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7A.5.5 0 0 1 4 8" />
            </svg>
            사용하기
          </button>
          <button
            type="button"
            className="btn-charge"
            onClick={handleCharge}
            disabled={level === 100}
          >
            <svg
              className="bi bi-plus"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4" />
            </svg>
            충전하기
          </button>
        </div>
        <div className="battery-footer">
          <button type="button" className="btn-history" onClick={handleHistory}>
            충전 기록 확인
          </button>
          <button type="button" className="btn-reset" onClick={handleReset}>
            <svg
              className="bi bi-arrow-clockwise"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M8 3a5 5 0 1 0 4.546 2.914.5.5 0 0 1 .908-.417A6 6 0 1 1 8 2z"
              />
              <path d="M8 4.466V.534a.25.25 0 0 1 .41-.192l2.36 1.966c.12.1.12.284 0 .384L8.41 4.658A.25.25 0 0 1 8 4.466" />
            </svg>
            초기화
          </button>
        </div>

        {/* 추가 미션 3. 전원 버튼 */}
        <button
          type="button"
          className="power"
          aria-pressed={power}
          onClick={handlePower}
          disabled={level === 0}
        >
          {power ? "전원 끄기" : "전원 켜기"}
        </button>

        {/* 추가 미션 1, 2. 충전 기록 확인 */}
        {record && (
          <section className="record">
            <strong>누적 충전 {record.count}회</strong>

            <p>
              {record.last === null
                ? "충전 기록이 없습니다."
                : `마지막 충전 직전 ${record.last}%`}
            </p>

            <ol>
              {record.list.map(function (item, index) {
                return <li key={index}>{item}</li>;
              })}
            </ol>
          </section>
        )}
      </div>
    </main>
  );
}

export default Battery;
