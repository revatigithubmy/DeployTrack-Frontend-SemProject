import API from "./axiosConfig";

export const createDeployment = (data) =>
  API.post("/deployments", data);

export const getDeploymentsByProject = (id) =>
  API.get(`/deployments/project/${id}`);