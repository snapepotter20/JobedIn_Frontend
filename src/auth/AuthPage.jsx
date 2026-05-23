// import { useState } from "react";
// import { request } from "../api/client";
// import { Field } from "../components/FormFields";

// const demoEmails = ["admin@jobapp.com", "recruiter@jobapp.com", "candidate@jobapp.com"];
// const roles = ["ADMIN", "RECRUITER", "CANDIDATE"];

// export function AuthPage({ onAuth }) {
//   const [mode, setMode] = useState("login");
//   const [form, setForm] = useState({
//     name: "",
//     email: "candidate@jobapp.com",
//     password: "password",
//     role: "CANDIDATE"
//   });
//   const [error, setError] = useState("");

//   async function submit(event) {
//     event.preventDefault();
//     setError("");

//     try {
//       const path = mode === "login" ? "/auth/login" : "/auth/register";
//       const body = mode === "login" ? { email: form.email, password: form.password } : form;
//       onAuth(await request(path, "POST", body));
//     } catch (err) {
//       setError(err.message);
//     }
//   }

//   return (
//     <main className="auth-page">
//       <section className="auth-hero">
//         <p className="eyebrow">Interview ready</p>
//         <h1 style={{color:'#0d9488'}}>JobedIn</h1>
//         <h1>Job portal for recruiters, and candidates.</h1>
//         <p>JWT login, role based screens, approvals, applications, and clean dashboards in one simple project.</p>
//         <div className="demo-grid">
//           {roles.map((role) => (
//             <button key={role} onClick={() => setForm({ ...form, role, password: "password" })}>
//               {role}
//             </button>
//           ))}
//         </div>
//       </section>

//       <form className="auth-card" onSubmit={submit}>
//         <div className="segmented">
//           <button type="button" className={mode === "login" ? "selected" : ""} onClick={() => setMode("login")}>
//             Login
//           </button>
//           <button type="button" className={mode === "register" ? "selected" : ""} onClick={() => setMode("register")}>
//             Register
//           </button>
//         </div>

//         {mode === "register" && (
//           <Field label="Name" value={form.name} onChange={(name) => setForm({ ...form, name })} />
//         )}
//         <Field label="Email" value={form.email} onChange={(email) => setForm({ ...form, email })} />
//         <Field
//           label="Password"
//           type="password"
//           value={form.password}
//           onChange={(password) => setForm({ ...form, password })}
//         />

//         {mode === "register" && (
//           <label>
//             Role
//             <select value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value })}>
//               <option value="CANDIDATE">Candidate</option>
//               <option value="RECRUITER">Recruiter</option>
//               <option value="ADMIN">Admin</option>
//             </select>
//           </label>
//         )}

//         {error && <p className="error">{error}</p>}
//         <button className="primary">Continue</button>
//       </form>
//     </main>
//   );
// }

import { useState } from "react";
import { request } from "../api/client";
import { Field } from "../components/FormFields";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const roles = ["ADMIN", "RECRUITER", "CANDIDATE"];

export function AuthPage({ onAuth }) {
  const navigate = useNavigate();
  const [mode, setMode] = useState("login");

  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "CANDIDATE",
  });

  const [error, setError] = useState("");

  // async function submit(event) {

  //   event.preventDefault();

  //   setError("");

  //   try {

  //     const path =
  //       mode === "login"
  //         ? "/auth/login"
  //         : "/auth/register";

  //     const body =
  //       mode === "login"
  //         ? {
  //             email: form.email,
  //             password: form.password
  //           }
  //         : form;

  //     const response = await request(path, "POST", body);
  //     onAuth(response);

  //   } catch (err) {
  //     setError(err.message);
  //   }
  // }

  async function submit(event) {
    event.preventDefault();

    setError("");

    try {
      const path = mode === "login" ? "/auth/login" : "/auth/register";

      const body =
        mode === "login"
          ? {
              email: form.email,
              password: form.password,
            }
          : form;

      const response = await request(path, "POST", body);

      // LOGIN FLOW
      if (mode === "login") {
        onAuth(response);

        return;
      }

      // REGISTER FLOW
      navigate("/verify-otp", {
        state: {
          email: form.email,
        },
      });
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-hero">
        <p className="eyebrow">Interview ready</p>

        <h1 className="brand-name">JobedIn</h1>

        <h1>Job portal for recruiters and candidates.</h1>

        <p>
          JWT login, role based screens, approvals, applications, and clean
          dashboards in one simple project.
        </p>

        <div className="demo-grid">
          {roles.map((role) => (
            <button
              key={role}
              type="button"
              className={
                form.role === role ? "role-btn active-role" : "role-btn"
              }
              onClick={() =>
                setForm({
                  ...form,
                  role,
                })
              }
            >
              {role}
            </button>
          ))}
        </div>

        <p className="selected-role">
          Selected Role:
          <span>{form.role}</span>
        </p>
      </section>

      <form className="auth-card" onSubmit={submit}>
        <div className="segmented">
          <button
            type="button"
            className={mode === "login" ? "selected" : ""}
            onClick={() => setMode("login")}
          >
            Login
          </button>

          <button
            type="button"
            className={mode === "register" ? "selected" : ""}
            onClick={() => setMode("register")}
          >
            Register
          </button>
        </div>

        {mode === "register" && (
          <Field
            label="Name"
            placeholder="Enter your name"
            value={form.name}
            onChange={(name) =>
              setForm({
                ...form,
                name,
              })
            }
          />
        )}

        <Field
          label="Email"
          placeholder="Enter your email"
          value={form.email}
          onChange={(email) =>
            setForm({
              ...form,
              email,
            })
          }
        />

        <div className="password-field">
          <Field
            label="Password"
            placeholder="Enter your password"
            type={showPassword ? "text" : "password"}
            value={form.password}
            onChange={(password) =>
              setForm({
                ...form,
                password,
              })
            }
          />

          <button
            type="button"
            className="eye-btn"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>

        {mode === "register" && (
          <label>
            Role
            <select
              value={form.role}
              onChange={(event) =>
                setForm({
                  ...form,
                  role: event.target.value,
                })
              }
            >
              <option value="CANDIDATE">Candidate</option>

              <option value="RECRUITER">Recruiter</option>

              <option value="ADMIN">Admin</option>
            </select>
          </label>
        )}

        {error && <p className="error">{error}</p>}

        <button className="primary">Continue</button>
      </form>
    </main>
  );
}
