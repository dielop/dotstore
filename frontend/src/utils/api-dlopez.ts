const API_URL = "http://127.0.0.1:8000/api/";

const getAccessToken = () => localStorage.getItem("accessToken");

const refreshAccessToken = async (): Promise<string | null> => {
  try {
    const res = await fetch(`${API_URL}refresh/`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
    });

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.detail || "Error en la petición");
    }

    const data = await res.json();
    localStorage.setItem("accessToken", data.access);
    return data.access;
  } catch (error) {
    console.error("Error refrescando token:", error);
    return null;
  }
};

const request = async (method: string, path: string, data: any = {}) => {
  let token = getAccessToken();

  const options: RequestInit = {
    method,
    headers: { "Content-Type": "application/json" },
    credentials: "include",
  };

  if (token) {
    options.headers = { ...options.headers, Authorization: `Bearer ${token}` };
  }

  if (data && !["GET", "HEAD"].includes(method.toUpperCase())) {
    options.body = JSON.stringify(data);
  }

  let res = await fetch(`${API_URL}${path}`, options);

  if (res.status === 401) {
    const newToken = await refreshAccessToken();
    if (newToken) {
      options.headers = {
        ...options.headers,
        Authorization: `Bearer ${newToken}`,
      };
      res = await fetch(`${API_URL}${path}`, options);
    }
  }

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.detail || "Error en la solicitud");
  }

  return res.status !== 204 ? await res.json() : null;
};

export default request;

// const request = async (method, path, data = {}) => {
//   const options = {
//     method: method,
//     headers: {
//       "Content-Type": "application/json",
//     },
//   };

//   if (data && !["GET", "HEAD"].includes(method.toUpperCase())) {
//     options.body = JSON.stringify(data);
//     options.headers["X-CSRFToken"] = getCookie("csrftoken");
//   }

//   const res = await fetch(`${API_URL}${path}`, options);
//   const response = res.status !== 204 ? await res.json() : null;

//   if (res.ok) {
//     return response;
//   }
// };
