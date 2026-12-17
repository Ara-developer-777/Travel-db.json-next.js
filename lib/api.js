import db from "@/db.json";

function request(url) {
  const [key, query = ""] = url.split("?");
  const params = new URLSearchParams(query);
  let data = db[key];

  if (data === undefined) {
    data = [];
  }

  if (Array.isArray(data)) {
    for (const [param, value] of params) {
      if (data.some((item) => item && Object.prototype.hasOwnProperty.call(item, param))) {
        data = data.filter((item) => String(item[param]) === value);
      }
    }
  }

  return { data: structuredClone(data) };
}

const api = (url) => Promise.resolve(request(url));
api.get = (url) => Promise.resolve(request(url));

export default api;
