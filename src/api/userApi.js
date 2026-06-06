import API from "./axiosConfig";

export const getUsers = () =>
  API.get("/users");