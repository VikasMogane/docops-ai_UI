import axios from "axios";

const BASE = "http://localhost:8083";

export const createWorkflow = (documentId) =>
  axios.post(`${BASE}/workflows/${documentId}`);

export const getWorkflow = (documentId) =>
  axios.get(`${BASE}/workflows/${documentId}`);

export const completeStep = (documentId) =>
  axios.post(`${BASE}/workflows/${documentId}/complete`);

export const advanceWorkflow = (documentId, event) =>
  axios.post(`${BASE}/workflows/${documentId}/advance`, { event });
