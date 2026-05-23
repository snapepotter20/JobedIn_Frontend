import { useEffect, useState } from "react";
import { Card } from "../../components/Card";
import { Dashboard } from "../../components/Dashboard";
import { List } from "../../components/List";

export function AdminPanel({ api, view }) {
  const [dashboard, setDashboard] = useState(null);
  const [companies, setCompanies] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [candidates, setCandidates] = useState([]);

  useEffect(() => {
    api.get("/admin/dashboard").then(setDashboard);
    api.get("/admin/companies/pending").then(setCompanies);
    api.get("/admin/jobs/pending").then(setJobs);
    api.get("/admin/candidates").then(setCandidates);
  }, [api]);

  async function action(path, refresh) {
    await api.put(path, {});
    refresh();
  }

  if (view === "companies") {
    return (
      <List title="Pending companies" items={companies} empty="No companies waiting.">
        {(company) => (
          <Card
            key={company.id}
            title={company.companyName}
            meta={`${company.recruiterName} • ${company.location || "No location"}`}
            status={company.status}
            actions={
              <>
                <button onClick={() => action(`/admin/companies/${company.id}/verify`, () => api.get("/admin/companies/pending").then(setCompanies))}>
                  Verify
                </button>
                <button onClick={() => action(`/admin/companies/${company.id}/reject`, () => api.get("/admin/companies/pending").then(setCompanies))}>
                  Reject
                </button>
              </>
            }
          />
        )}
      </List>
    );
  }

  if (view === "jobs") {
    return (
      <List title="Pending jobs" items={jobs} empty="No jobs waiting.">
        {(job) => (
          <Card
            key={job.id}
            title={job.title}
            meta={`${job.companyName} • ${job.location}`}
            status={job.status}
            actions={
              <>
                <button onClick={() => action(`/admin/jobs/${job.id}/approve`, () => api.get("/admin/jobs/pending").then(setJobs))}>
                  Approve
                </button>
                <button onClick={() => action(`/admin/jobs/${job.id}/reject`, () => api.get("/admin/jobs/pending").then(setJobs))}>
                  Reject
                </button>
              </>
            }
          />
        )}
      </List>
    );
  }

  if (view === "candidates") {
    return (
      <List title="Candidates" items={candidates} empty="No candidate profiles yet.">
        {(candidate) => (
          <Card
            key={candidate.id}
            title={candidate.candidateName}
            meta={`${candidate.email} • ${candidate.location || "No location"}`}
            status={candidate.skills || "Profile"}
          />
        )}
      </List>
    );
  }

  return (
    <Dashboard
      title="Admin dashboard"
      stats={[
        ["Total jobs", dashboard?.totalJobs],
        ["Companies", dashboard?.companies],
        ["Candidates", dashboard?.candidates],
        ["Pending companies", dashboard?.pendingCompanies],
        ["Pending jobs", dashboard?.pendingJobs],
        ["Applications", dashboard?.applications]
      ]}
    />
  );
}
