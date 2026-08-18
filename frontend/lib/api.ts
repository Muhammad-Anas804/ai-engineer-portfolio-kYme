const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export async function getProjects() {
  const res = await fetch(API_URL + "/api/v1/projects", { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch projects");
  return res.json();
}

export async function getProject(slug: string) {
  const res = await fetch(API_URL + "/api/v1/projects/" + slug, { cache: "no-store" });
  if (!res.ok) return null;
  return res.json();
}

export async function submitContact(data: {
  name: string;
  email: string;
  company?: string;
  project_type?: string;
  budget?: string;
  message: string;
}) {
  const res = await fetch(API_URL + "/api/v1/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const body = await res.json();
  if (!res.ok) throw new Error(body.detail || "Failed to send message");
  return body;
}
