import { toast } from "react-toastify";

const RAW_API_BASE = (
  process.env.NEXT_PUBLIC_API_BASE ??
  process.env.NEXT_PUBLIC_MAIN_API ??
  ""
).trim();

export const API_BASE_URL = RAW_API_BASE.replace(/\/+$/, "");

export function getApiBaseUrl() {
  if (!API_BASE_URL) {
    console.error("NEXT_PUBLIC_API_BASE (or NEXT_PUBLIC_MAIN_API) is not configured.");
    throw new Error("NEXT_PUBLIC_API_BASE (or NEXT_PUBLIC_MAIN_API) is not configured.");
  }
  return API_BASE_URL;
}

export async function getBlogs() {
  const baseUrl = getApiBaseUrl();
  const response = await fetch(baseUrl + "/getBlogList");
  let data = await response.json();
  data = data.filter((item) => item.status === 1);
  return data;
}

export const getAudits = async () => {
  const baseUrl = getApiBaseUrl();
  return await fetch(baseUrl + "/getAudits", {
    method: "POST",
    headers: {
      "Content-type": "application/json",
    },
  })
    .then(async (res) => {
      var data = await res.json();
      return data;
    })
    .catch((error) => {
      toast.error("Error fetching audits");
    });
};

