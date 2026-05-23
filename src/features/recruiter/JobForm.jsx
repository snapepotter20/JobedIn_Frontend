import { useState } from "react";
import { Editor } from "../../components/Editor";
import { Field, TextField } from "../../components/FormFields";

export function JobForm({ api, onSaved }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    location: "",
    salaryRange: "",
    employmentType: "Full-time"
  });

  return (
    <Editor title="Post a job" onSubmit={async () => onSaved(await api.post("/company/jobs", form))}>
      <Field label="Title" value={form.title} onChange={(title) => setForm({ ...form, title })} />
      <Field label="Location" value={form.location} onChange={(location) => setForm({ ...form, location })} />
      <Field label="Salary range" value={form.salaryRange} onChange={(salaryRange) => setForm({ ...form, salaryRange })} />
      <Field label="Employment type" value={form.employmentType} onChange={(employmentType) => setForm({ ...form, employmentType })} />
      <TextField label="Description" value={form.description} onChange={(description) => setForm({ ...form, description })} />
    </Editor>
  );
}
