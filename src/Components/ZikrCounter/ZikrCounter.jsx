import React, { useState, useEffect, useRef } from "react";
import "./ZikrCounter.css";
import soundEffect from "/public/sound.wav";

function ZikrCounter() {
  const [time, setTime] = useState("");
  const [tasbeh, setTasbeh] = useState(0);
  const [all, setAll] = useState(0);
  const [dua, setDua] = useState("SubhanAlloh");
  const [sound, setSound] = useState(false);
  const audioRef = useRef(null);

  const enableSound = () => {
    audioRef.current.play().then(() => {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setSound(true)
    });
  };

  // ⏰ Time
  useEffect(() => {
    const interval = setInterval(() => {
      const date = new Date();
      const hour = String(date.getHours()).padStart(2, "0");
      const minute = String(date.getMinutes()).padStart(2, "0");
      setTime(`${hour}:${minute}`);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // 🔢 Zikr o‘zgarishi
  useEffect(() => {
    if (tasbeh === 34) setDua("Alhamdulillah");
    else if (tasbeh === 67) setDua("Allohu Akbar");
    else if (tasbeh === 0) setDua("SubhanAlloh");
  }, [tasbeh]);

  // 🔁 99 dan keyin
  useEffect(() => {
    if (tasbeh === 99) setTasbeh(0);
  }, [tasbeh]);

  const counterTasbeh = () => {
    if (audioRef.current && sound) {
      audioRef.current.currentTime = 0;
      audioRef.current.play();
    }

    setTasbeh((prev) => prev + 1);
    setAll((prev) => prev + 1);
  };

  return (
    <div className="zikr-container">
      <header className="zikr-header">
        <span className="time">{time}</span>
        <span className="title">Zikrlar sanog'i</span>
        <div className="icons">
          <i
            onClick={() => setSound(!sound)}
            className={
              sound ? "fa-solid fa-volume-down" : "fa-solid fa-volume-xmark"
            }
          ></i>
          <p>99</p>
          <p>🔄️</p>
        </div>
      </header>
      <span class="tasbeh" className="icon">
        {tasbeh}/99
      </span>

      <main className="zikr-main">
        <div className="total">Jami: {all}</div>

        <button onClick={counterTasbeh} className="zikr-button">
          {tasbeh}
        </button>
        <audio
          preload="auto"
          ref={audioRef}
          style={{ display: "none" }}
          controls
          src={soundEffect}
        ></audio>
        <h1>{dua}</h1>
      </main>
    </div>
  );
}

export default ZikrCounter;
