import { useState } from "react";
import SpinWheel from "./components/SpinWheel";
import FakeLogin from "./components/FakeLogin";
import Education from "./components/Education";

function App() {
  const [step, setStep] = useState(1);
  const [diamond, setDiamond] = useState(0);

  return (
    <>
      {step === 1 && (
        <SpinWheel
          setDiamond={setDiamond}
          setStep={setStep}
        />
      )}

      {step === 2 && (
        <FakeLogin
          diamond={diamond}
          setStep={setStep}
        />
      )}

      {step === 3 && <Education />}
    </>
  );
}

export default App;