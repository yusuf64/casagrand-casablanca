const PROJECT_ROUTE = "/api/projects/casagrand-casablanca/leads/salesforce";

export function getLeadApiUrl() {
  const configured = process.env.NEXT_PUBLIC_LEAD_API_URL || "";

  if (!configured) {
    return PROJECT_ROUTE;
  }

  const normalized = configured.replace(/\/+$/, "");

  if (normalized.endsWith(PROJECT_ROUTE)) {
    return normalized;
  }

  return `${normalized}${PROJECT_ROUTE}`;
}
