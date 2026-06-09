import type { Auto } from "../types/Auto";

const API_URL = "http://localhost:8100/api/v1/autos";

export const getAutos = async (): Promise<Auto[]> => {
  const response = await fetch(API_URL);
  return response.json();
};

export const createAuto = async (auto: Auto): Promise<Auto> => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(auto),
  });
  return response.json();
};

export const deleteAuto = async (id: number): Promise<void> => {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
};

export const updatePrecioAuto = async (
  id: number,
  nuevoPrecio: number,
): Promise<Auto> => {
  const response = await fetch(`${API_URL}/${id}/nuevoprecio/${nuevoPrecio}`, {
    method: "PUT",
  });
  return response.json();
};
