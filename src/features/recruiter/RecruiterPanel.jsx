import { useEffect, useState } from "react";
import { Card } from "../../components/Card";
import { Dashboard } from "../../components/Dashboard";
import { List } from "../../components/List";
import { CompanyProfileForm } from "./CompanyProfileForm";
import { JobForm } from "./JobForm";

export function RecruiterPanel({ api, view }) {
  const [profile, setProfile] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    api.get("/company/profile").then(setProfile).catch(() => setProfile(null));
    api.get("/company/jobs").then(setJobs).catch(() => setJobs([]));
  }, [api]);

  async function loadApplications(job) {
    setSelectedJob(job);
    setApplications(await api.get(`/company/jobs/${job.id}/applications`));
  }

  async function updateApplication(applicationId, status) {
    await api.put(`/company/applications/${applicationId}/status`, { status });
    await loadApplications(selectedJob);
  }

  if (view === "profile") {
    return <CompanyProfileForm api={api} saved={profile} onSaved={setProfile} />;
  }

  if (view === "post") {
    return <JobForm api={api} onSaved={(job) => setJobs([job, ...jobs])} />;
  }

  if (view === "jobs") {
    return (
      <section>
        <List title="Company jobs" items={jobs} empty="No jobs posted yet.">
          {(job) => (
            <Card
              key={job.id}
              title={job.title}
              meta={`${job.location} • ${job.employmentType}`}
              status={job.status}
              actions={<button onClick={() => loadApplications(job)}>View applicants</button>}
            />
          )}
        </List>

        {selectedJob && (
          <List title={`Applicants for ${selectedJob.title}`} items={applications} empty="No applications yet.">
            {(application) => (
              <Card
                key={application.id}
                title={application.candidateName}
                meta={application.candidateEmail}
                status={application.status}
                actions={
                  <>
                    <button onClick={() => updateApplication(application.id, "SHORTLISTED")}>Shortlist</button>
                    <button onClick={() => updateApplication(application.id, "REJECTED")}>Reject</button>
                  </>
                }
              />
            )}
          </List>
        )}
      </section>
    );
  }

  return (
    <Dashboard
      title="Recruiter dashboard"
      stats={[
        ["Company status", profile?.status || "Create profile"],
        ["Jobs posted", jobs.length],
        ["Approved jobs", jobs.filter((job) => job.status === "APPROVED").length],
        ["Pending jobs", jobs.filter((job) => job.status === "PENDING").length]
      ]}
    />
  );
}
