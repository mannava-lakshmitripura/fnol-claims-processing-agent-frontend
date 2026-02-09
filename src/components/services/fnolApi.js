const API_BASE = import.meta.env.VITE_API_BASE_URL;

export const processFnolFiles = async (files) => {
  const formData = new FormData();
  files.forEach((file) => formData.append("files", file));

  const res = await fetch(`${API_BASE}/process-fnol`, {
    method: "POST",
    body: formData
  });

  if (!res.ok) throw new Error("API error");

  return res.json();
};
