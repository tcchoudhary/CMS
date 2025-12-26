import { useEffect, useState } from "react";
import Login from "./pages/Login";
import Home from "./pages/Home";
import { getSession } from "./utils/auth";

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    const token = getSession();
    if (token) {
      setLoggedIn(true);
    }
  }, []);

  if (!loggedIn) {
    return <Login onLoginSuccess={() => setLoggedIn(true)} />;
  }

  return <Home onLogout={() => setLoggedIn(false)} />;
}
