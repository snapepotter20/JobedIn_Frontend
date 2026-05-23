import { useState } from "react";

export function Editor({ title, onSubmit, children }) {
  const [message, setMessage] = useState("");

  async function submit(event) {
    event.preventDefault();
    setMessage("");

    try {
      await onSubmit();
      setMessage("Saved successfully");
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <form className="editor" onSubmit={submit}>
      <h2>{title}</h2>
      {children}
      <button className="primary">Save</button>
      {message && <p className="notice">{message}</p>}
    </form>
  );
}
