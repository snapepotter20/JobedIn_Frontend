import { tabsFor } from "./tabs";
import { AdminPanel } from "../features/admin/AdminPanel";
import { RecruiterPanel } from "../features/recruiter/RecruiterPanel";
import { CandidatePanel } from "../features/candidate/CandidatePanel";

export function AppShell({ user, api, view, onViewChange, onLogout }) {
  return (
    <div className="shell">
      <aside className="sidebar">
        <div>
          <p className="eyebrow">JobApp</p>
          <h1>{user.role.toLowerCase()} portal</h1>
        </div>

        <nav>
          {tabsFor(user.role).map((tab) => (
            <button className={view === tab.id ? "active" : ""} key={tab.id} onClick={() => onViewChange(tab.id)}>
              <span>{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="profile">
          <strong>{user.name}</strong>
          <span>{user.email}</span>
          <button onClick={onLogout}>Logout</button>
        </div>
      </aside>

      <main className="content">
        {user.role === "ADMIN" && <AdminPanel api={api} view={view} />}
        {user.role === "RECRUITER" && <RecruiterPanel api={api} view={view} />}
        {user.role === "CANDIDATE" && <CandidatePanel api={api} view={view} />}
      </main>
    </div>
  );
}
