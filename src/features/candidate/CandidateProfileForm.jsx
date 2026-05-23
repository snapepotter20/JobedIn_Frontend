import { useEffect, useState } from "react";
import { Editor } from "../../components/Editor";
import { Field, TextField } from "../../components/FormFields";

export function CandidateProfileForm({ api, saved, onSaved }) {
  const [form, setForm] = useState(saved || { phone: "", location: "", resumeUrl: "", skills: "", summary: "" });

  useEffect(() => {
    if (saved) {
      setForm(saved);
    }
  }, [saved]);

  return (
    <Editor title="Candidate profile" onSubmit={async () => onSaved(await api.post("/candidate/profile", form))}>
      <Field label="Phone" value={form.phone || ""} onChange={(phone) => setForm({ ...form, phone })} />
      <Field label="Location" value={form.location || ""} onChange={(location) => setForm({ ...form, location })} />
      <Field label="Resume URL" value={form.resumeUrl || ""} onChange={(resumeUrl) => setForm({ ...form, resumeUrl })} />
      <TextField label="Skills" value={form.skills || ""} onChange={(skills) => setForm({ ...form, skills })} />
      <TextField label="Summary" value={form.summary || ""} onChange={(summary) => setForm({ ...form, summary })} />
    </Editor>
  );
}
