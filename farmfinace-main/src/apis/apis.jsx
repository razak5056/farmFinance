const API_URL = "https://hackathan-farmerloan-backend.onrender.com";

export async function postSignup(data) {
  const res = await fetch(`${API_URL}/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Signup failed");
  return await res.json();
}


export async function farmerLogin({ email, password }) {
  const res = await fetch(`${API_URL}/farmerLogin`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  if (!res.ok) {
    throw new Error("Login request failed");
  }

  const data = await res.json();
  return data.valid; // backend returns { valid: true/false }
}


export async function applyLoan(formData) {
  const res = await fetch(`${API_URL}/applyLoan`, {
    method: "POST",
    body: formData, // includes text + files
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(errorText || "Failed to apply loan");
  }

  return res.json();
}


export async function getPendingLoans() {
  const res = await fetch(`${API_URL}/pendingLoans`);
  if (!res.ok) throw new Error("Failed to fetch pending loans");
  return await res.json();
}


export async function updateLoanStatus({ loanId, status }) {
  const res = await fetch(`${API_URL}/updateLoanStatus`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ loanId, status }),
  });
  if (!res.ok) throw new Error("Failed to update loan status");
  return res.json();
}


export async function getMyLoans(email) {
  const res = await fetch(`${API_URL}/myLoans?email=${encodeURIComponent(email)}`);
  if (!res.ok) throw new Error("Failed to fetch your loan requests");
  return await res.json();
}


export async function applySubsidy(formData) {
  const res = await fetch(`${API_URL}/applySubsidy`, {
    method: "POST",
    body: formData, // includes text + files
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "Failed to apply subsidy");
  }
  return res.json();
}


export async function getPendingSubsidies() {
  const res = await fetch(`${API_URL}/pendingSubsidies`);
  if (!res.ok) throw new Error("Failed to fetch pending subsidies");
  return res.json();
}


export async function updateSubsidyStatus({ id, status }) {
  const res = await fetch(`${API_URL}/updateSubsidyStatus`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id, status }),
  });
  if (!res.ok) throw new Error("Failed to update subsidy status");
  return res.json();
}


export async function getMySubsidies(email) {
  const res = await fetch(`${API_URL}/mySubsidies?email=${encodeURIComponent(email)}`);
  if (!res.ok) throw new Error("Failed to fetch your subsidies");
  return res.json();
}
