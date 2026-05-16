import { getLeadApiUrl } from "@/lib/leadApi";

function getFrontendProjectConfig() {
  return {
    salesforceProjectName:
      process.env.NEXT_PUBLIC_SALESFORCE_PROJECT_NAME ||
      "CG Casablanca",
    tertiarySource:
      process.env.NEXT_PUBLIC_SALESFORCE_TERTIARY_SOURCE ||
      "PLACEHOLDER_CASABLANCA_TERTIARY_SOURCE",
    websiteId:
      process.env.NEXT_PUBLIC_SALESFORCE_WEBSITE_ID || "2",
    leadSource: "Digital",
    unitType: "Residential",
  };
}

export function buildCasablancaLeadPayload(values, utmContext = {}) {
  return {
    fullName: String(values.name || "").trim(),
    email: String(values.email || "").trim(),
    phone: String(values.mobile || "").trim(),
    projectConfig: getFrontendProjectConfig(),
    ...utmContext,
  };
}

export async function submitSalesforceLead(body) {
  const response = await fetch(getLeadApiUrl(), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  let result;

  try {
    result = await response.json();
  } catch {
    throw new Error("Invalid response from lead API");
  }

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Lead submission failed");
  }

  return result;
}
