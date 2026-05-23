import { useEffect, useState } from "react";
import { Card } from "../../components/Card";
import { List } from "../../components/List";
import { CandidateProfileForm } from "./CandidateProfileForm";

export function CandidatePanel({ api, view }) {
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    api.get("/jobs").then(setJobs);
    api.get("/candidate/applications").then(setApplications);
    api.get("/candidate/profile").then(setProfile).catch(() => setProfile(null));
  }, [api]);

  async function apply(job) {
    await api.post(`/jobs/${job.id}/apply`, { coverLetter: `I am interested in the ${job.title} role.` });
    setApplications(await api.get("/candidate/applications"));
  }

  if (view === "profile") {
    return <CandidateProfileForm api={api} saved={profile} onSaved={setProfile} />;
  }

  if (view === "applications") {
    return (
      <List title="My applications" items={applications} empty="No applications yet.">
        {(application) => (
          <Card
            key={application.id}
            title={application.jobTitle}
            meta={`${application.companyName} • Applied ${new Date(application.appliedAt).toLocaleDateString()}`}
            status={application.status}
          />
        )}
      </List>
    );
  }

  return (
    <List title="Approved jobs" items={jobs} empty="No open jobs right now.">
      {(job) => (
        <Card
          key={job.id}
          title={job.title}
          meta={`${job.companyName} • ${job.location} • ${job.salaryRange}`}
          status={job.employmentType}
          body={job.description}
          actions={
            <button onClick={() => apply(job)} disabled={applications.some((application) => application.jobId === job.id)}>
              Apply
            </button>
          }
        />
      )}
    </List>
  );
}
