import { useEffect, useState } from "react";
import { Editor } from "../../components/Editor";
import { Field, TextField } from "../../components/FormFields";

export function CompanyProfileForm({ api, saved, onSaved }) {
  const [form, setForm] = useState(saved || { companyName: "", website: "", location: "", description: "" });

  useEffect(() => {
    if (saved) {
      setForm(saved);
    }
  }, [saved]);

  return (
    <Editor title="Company profile" onSubmit={async () => onSaved(await api.post("/company/profile", form))}>
      <Field label="Company name" value={form.companyName || ""} onChange={(companyName) => setForm({ ...form, companyName })} />
      <Field label="Website" value={form.website || ""} onChange={(website) => setForm({ ...form, website })} />
      <Field label="Location" value={form.location || ""} onChange={(location) => setForm({ ...form, location })} />
      <TextField label="Description" value={form.description || ""} onChange={(description) => setForm({ ...form, description })} />
    </Editor>
  );
}
