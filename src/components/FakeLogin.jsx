import { useState } from "react";

function FakeLogin({ diamond, setStep }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const log = {
      email,
      passwordLength: password.length,
      userAgent: navigator.userAgent,
      timestamp: new Date().toISOString(),
    };

    console.log("Simulasi Log:", log);

    setStep(3);
  };

  return (
    <div className="container">
      <h1>🎉 Selamat!</h1>

      <h2>
        Anda mendapatkan {diamond} Diamond
      </h2>

      <p>
        Masukkan akun untuk pengiriman hadiah.
      </p>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Masukkan Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button type="submit">
          Kirim Hadiah
        </button>
      </form>
    </div>
  );
}

export default FakeLogin;