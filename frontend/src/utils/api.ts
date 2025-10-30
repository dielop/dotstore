const API_URL = "/api/";

const request = async (method, path, data = {}) => {
  const options = {
    method: method,
    headers: {
      "Content-Type": "application/json",
    },
  };

  if (data && !["GET", "HEAD"].includes(method.toUpperCase())) {
    options.body = JSON.stringify(data);
    options.headers["X-CSRFToken"] = getCookie("csrftoken");
  }

  const res = await fetch(`${API_URL}${path}`, options);
  const response = res.status !== 204 ? await res.json() : null;

  if (res.ok) {
    return response;
  }
};

export default request;
