import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000",
});

export interface ClassificationResponse {
  class: string;
  class_id: number;
  confidence: number;
}

export const classifyWaste = async (
  file: File
): Promise<ClassificationResponse> => {
  const formData = new FormData();
  formData.append("file", file);

  const response = await api.post<ClassificationResponse>(
    "/predict",
    formData
  );

  return response.data;
};

export default api;