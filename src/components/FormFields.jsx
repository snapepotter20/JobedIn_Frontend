// export function Field({ label, value, onChange, type = "text" }) {
//   return (
//     <label>
//       {label}
//       <input type={type} value={value} onChange={(event) => onChange(event.target.value)} />
//     </label>
//   );
// }

export function Field({
  label,
  value,
  onChange,
  type = "text",
  placeholder = ""
}) {

  return (
    <label className="field">

      {label}

      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(event) =>
          onChange(event.target.value)
        }
      />

    </label>
  );
}

export function TextField({ label, value, onChange }) {
  return (
    <label>
      {label}
      <textarea value={value} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}
