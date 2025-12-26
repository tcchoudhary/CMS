import axios from "axios";

export const loginApi = async (email: string, password: string) => {
  // 🔹 REAL API (future)
  // return axios.post("https://api.example.com/login", {
  //   email,
  //   password,
  // });

  // 🔹 MOCK API (current)
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (email === "admin@example.com" && password === "admin123") {
        resolve({
          data: {
            token: "fake-jwt-token",
            user: { email, role: "admin" },
          },
        });
      } else {
        reject(new Error("Invalid credentials"));
      }
    }, 1000);
  });
};
