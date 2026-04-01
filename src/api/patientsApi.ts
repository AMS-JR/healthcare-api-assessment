import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const api = axios.create({
  baseURL: process.env.BASE_URL,
  headers: {
    "x-api-key": process.env.API_KEY,
  },
});

const sleep = (ms: number) => new Promise(res => setTimeout(res, ms));

export async function fetchPatients(page: number, limit = 5): Promise<any> {
  let retries = 3;

  while (retries > 0) {
    try {
      const res = await api.get(`/patients?page=${page}&limit=${limit}`);
      return res.data;
    } catch (err: any) {
      const status = err.response?.status;

      console.warn(`Page ${page} failed with status: ${status}, no. of retries left: ${retries - 1}`);

      if ([429, 500, 503].includes(status)) {
        retries--;
        await sleep((4 - retries) * 1000);
      } else {
        console.error("Error:", err.message);
        return { data: [], pagination: { hasNext: true } };
      }
    }
  }

//   throw new Error("Failed after 3 retries!");
console.error(`Failed to fetch page ${page} after retries. Skipping page...`);

return {
  data: [],
  pagination: { hasNext: true }
};
}

export async function submitResults(data: any) {
  const res = await api.post("/submit-assessment", data);
  return res.data;
}