import axios from "axios";

const API = axios.create({
  baseURL: VILE_API_URL||"http://localhost:5000/api/documents"
});

// Upload PDF
export const uploadPDF = (file) => {

  const formData = new FormData();

  formData.append("pdf", file);

  return API.post("/upload", formData);

};

// Ask question
export const askQuestion = (question, documentId) => {

  return API.post("/ask", {
    question,
    documentId
  });

};
