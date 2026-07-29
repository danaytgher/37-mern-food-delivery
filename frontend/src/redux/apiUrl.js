const Use_Local = false;

const BASE_DOMAIN = Use_Local
  ? "http://localhost:5004"
  : "https://foodify2.onrender.com";

export const API_BASE_URL = `${BASE_DOMAIN}/api`;