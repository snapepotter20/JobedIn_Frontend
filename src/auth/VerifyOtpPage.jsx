// import { useLocation } from "react-router-dom";
// import { useState } from "react";
// import { request } from "../api/client";

// export function VerifyOtpPage({ onAuth }) {

//   const location = useLocation();

//   const email = location.state?.email;

//   const [otp, setOtp] = useState("");

//   const [error, setError] = useState("");

//   const [loading, setLoading] = useState(false);

//   async function verifyOtp(event) {

//     event.preventDefault();

//     setError("");

//     setLoading(true);

//     try {

//       const response = await request(
//         "/auth/verify",
//         "POST",
//         {
//           email,
//           otp
//         }
//       );

//       onAuth(response);

//     } catch (err) {

//       setError(err.message);

//     } finally {

//       setLoading(false);
//     }
//   }

//   return (

//     <main className="otp-page">

//       <form
//         className="otp-card"
//         onSubmit={verifyOtp}
//       >

//         <h1>
//           Verify OTP
//         </h1>

//         <p>
//           Enter the verification code sent to:
//         </p>

//         <strong>
//           {email}
//         </strong>

//         <input
//           type="text"
//           placeholder="Enter OTP"
//           value={otp}
//           onChange={(event) =>
//             setOtp(event.target.value)
//           }
//         />

//         {error && (
//           <p className="error">
//             {error}
//           </p>
//         )}

//         <button
//           className="primary"
//           disabled={loading}
//         >
//           {
//             loading
//               ? "Verifying..."
//               : "Verify OTP"
//           }
//         </button>

//       </form>

//     </main>
//   );
// }


import { useLocation, useNavigate } from "react-router-dom";

import { useEffect, useState } from "react";

import { request } from "../api/client";

export function VerifyOtpPage({ onAuth }) {

  const location = useLocation();

  const navigate = useNavigate();

  const email = location.state?.email;

  const [otp, setOtp] = useState("");

  const [error, setError] = useState("");

  const [loading, setLoading] = useState(false);

  const [resendLoading, setResendLoading] =
    useState(false);

  // Prevent direct URL access
  useEffect(() => {

    if (!email) {
      navigate("/");
    }

  }, [email, navigate]);

  async function verifyOtp(event) {

    event.preventDefault();

    setError("");

    setLoading(true);

    try {

      const response = await request(
        "/auth/verify",
        "POST",
        {
          email,
          otp
        }
      );

      onAuth(response);

      navigate("/app");

    } catch (err) {

      setError(err.message);

    } finally {

      setLoading(false);
    }
  }

  async function resendOtp() {

    setError("");

    setResendLoading(true);

    try {

      await request(
        "/auth/resend-otp",
        "POST",
        {
          email
        }
      );

      alert("OTP sent again!");

    } catch (err) {

      setError(err.message);

    } finally {

      setResendLoading(false);
    }
  }

  return (

    <main className="otp-page">

      <form
        className="otp-card"
        onSubmit={verifyOtp}
      >

        <h1>
          Verify OTP
        </h1>

        <p>
          Enter the verification code sent to:
        </p>

        <strong className="otp-email">
          {email}
        </strong>

        <input
          type="text"
          placeholder="Enter 6 digit OTP"
          value={otp}
          maxLength={6}
          onChange={(event) =>
            setOtp(event.target.value)
          }
        />

        {error && (
          <p className="error">
            {error}
          </p>
        )}

        <button
          className="primary"
          disabled={loading}
        >

          {
            loading
              ? "Verifying..."
              : "Verify OTP"
          }

        </button>

        <button
          type="button"
          className="resend-btn"
          disabled={resendLoading}
          onClick={resendOtp}
        >

          {
            resendLoading
              ? "Sending..."
              : "Resend OTP"
          }

        </button>

      </form>

    </main>
  );
}