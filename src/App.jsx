// import { useMemo, useState } from "react";
// import { createApi } from "./api/client";
// import { AuthPage } from "./auth/AuthPage";
// import { clearAuth, getStoredAuth, storeAuth } from "./auth/authStorage";
// import { AppShell } from "./navigation/AppShell";

// export function App() {
//   const [auth, setAuth] = useState(getStoredAuth);
//   const [view, setView] = useState("dashboard");
//   const api = useMemo(() => createApi(auth.token), [auth.token]);

//   function saveAuth(nextAuth) {
//     storeAuth(nextAuth);
//     setAuth(nextAuth);
//     setView("dashboard");
//   }

//   function logout() {
//     clearAuth();
//     setAuth({ token: null, user: null });
//     setView("dashboard");
//   }

//   if (!auth.token) {
//     return <AuthPage onAuth={saveAuth} />;
//   }

//   return <AppShell user={auth.user} api={api} view={view} onViewChange={setView} onLogout={logout} />;
// }


import { useMemo, useState } from "react";

import {
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import { createApi } from "./api/client";

import { AuthPage }
from "./auth/AuthPage";

import { VerifyOtpPage }
from "./auth/VerifyOtpPage";

import {
  clearAuth,
  getStoredAuth,
  storeAuth
} from "./auth/authStorage";

import { AppShell }
from "./navigation/AppShell";

export function App() {

  const [auth, setAuth] =
    useState(getStoredAuth);

  const [view, setView] =
    useState("dashboard");

  const api = useMemo(
    () => createApi(auth.token),
    [auth.token]
  );

  function saveAuth(nextAuth) {

    storeAuth(nextAuth);

    setAuth(nextAuth);

    setView("dashboard");
  }

  function logout() {

    clearAuth();

    setAuth({
      token: null,
      user: null
    });

    setView("dashboard");
  }

  return (

    <Routes>

      {/* AUTH PAGE */}
      <Route
        path="/"
        element={
          auth.token
            ? (
              <Navigate to="/app" />
            )
            : (
              <AuthPage
                onAuth={saveAuth}
              />
            )
        }
      />

      {/* OTP PAGE */}
      <Route
        path="/verify-otp"
        element={
          <VerifyOtpPage
            onAuth={saveAuth}
          />
        }
      />

      {/* MAIN APP */}
      <Route
        path="/app"
        element={
          auth.token
            ? (
              <AppShell
                user={auth.user}
                api={api}
                view={view}
                onViewChange={setView}
                onLogout={logout}
              />
            )
            : (
              <Navigate to="/" />
            )
        }
      />

    </Routes>
  );
}