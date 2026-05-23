export function tabsFor(role) {
  if (role === "ADMIN") {
    return [
      { id: "dashboard", label: "Dashboard", icon: "▦" },
      { id: "companies", label: "Companies", icon: "✓" },
      { id: "jobs", label: "Jobs", icon: "●" },
      { id: "candidates", label: "Candidates", icon: "◎" }
    ];
  }

  if (role === "RECRUITER") {
    return [
      { id: "dashboard", label: "Dashboard", icon: "▦" },
      { id: "profile", label: "Company", icon: "◆" },
      { id: "post", label: "Post job", icon: "+" },
      { id: "jobs", label: "Applicants", icon: "◎" }
    ];
  }

  return [
    { id: "dashboard", label: "Jobs", icon: "▦" },
    { id: "profile", label: "Profile", icon: "◆" },
    { id: "applications", label: "Applications", icon: "◎" }
  ];
}
