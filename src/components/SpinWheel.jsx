import { useState } from "react";
import "./SpinWheel.css";


function SpinWheel({ setDiamond, setStep }) {
  const hadiah = [
    "86",
    "172",
    "257",
    "514",
    "706",
    "2195",
    "5000",
    "Tidak Beruntung",
  ];

  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);

  const spin = () => {
    if (spinning) return;

    setSpinning(true);

    const index = Math.floor(
      Math.random() * hadiah.length
    );

    const segment = 360 / hadiah.length;

    const stopAngle =
      360 - index * segment;

    const newRotation =
      rotation +
      360 * 6 +
      stopAngle;

    setRotation(newRotation);

    setTimeout(() => {
      setDiamond(hadiah[index]);
      setStep(2);
      setSpinning(false);
    }, 5000);
  };

  return (
    <div className="container">
      <h1>🎁 Diamond MLBB Gratis</h1>

      <div className="wheel-container">
        <div className="pointer"></div>

        <div
          className="wheel"
          style={{
            transform: `rotate(${rotation}deg)`,
          }}
        >
          {hadiah.map((item, index) => (
            <div
              key={index}
              className="segment"
              style={{
                transform: `rotate(${
                  index *
                  (360 / hadiah.length)
                }deg)`,
              }}
            >
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={spin}
        disabled={spinning}
      >
        {spinning
          ? "SPINNING..."
          : "SPIN SEKARANG"}
      </button>
    </div>
  );
}

export default SpinWheel;