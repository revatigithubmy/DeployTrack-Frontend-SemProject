import axios from "axios";

const BASE_URL = "Add Your";

export const getDashboardData = () => {

  return axios.get(
    `${BASE_URL}/dashboard`,
    {
      headers: {
        Authorization:
          `Bearer ${localStorage.getItem("token")}`
      }
    }
  );
};