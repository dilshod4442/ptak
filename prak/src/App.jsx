import { useState, useEffect } from "react";
import { data } from "./app";
import Praktikom from "./praktikom";

const App = () => {
  const [login, setLogin] = useState("");
  const [parol, setParol] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const savedLogin = localStorage.getItem("isLoggedIn");
    if (savedLogin === "true") {
      setIsLoggedIn(true);
    }
  }, []);

  const handleLogin = () => {
    const correctLogin = "admin";
    const correctParol = "12345";

    if (login === correctLogin && parol === correctParol) {
      setIsLoggedIn(true);
      localStorage.setItem("isLoggedIn", "true");
    } else {
      alert("Login yoki Parol noto‘g‘ri!");
    }
  };

  if (isLoggedIn) {
    return (
      <>
        <Praktikom />
      </>
    );
  }

  return (
    <>
      {data.header.map((header, index) => (
        <div key={index}>
          <div className="imgg"></div>
          <div className="blue"></div>
          <main>
            <div className="div">
              <div>
                <h2>{header.name}</h2>
              </div>
              <div className="login">
                <p>{header.login}</p>
                <input
                  type="text"
                  value={login}
                  onChange={(e) => setLogin(e.target.value)}
                />
              </div>
              <div className="div2">
                <p>{header.parol}</p>
                <input
                  type="password"
                  value={parol}
                  onChange={(e) => setParol(e.target.value)}
                />
              </div>
              <button className="btn" onClick={handleLogin}>
                {header.button}
              </button>
            </div>
          </main>
        </div>
      ))}
    </>
  );
};

export default App;
