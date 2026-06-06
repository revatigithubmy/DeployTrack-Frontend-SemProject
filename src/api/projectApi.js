import API from "./axiosConfig";

export const getProjects = () =>
  API.get("/projects");

export const createProject = (project) =>
  API.post("/projects", project);

export const updateStatus = (id, status) =>
  API.put(`/projects/${id}/status?status=${status}`);

export const addUserToProject = (id, data) =>
  API.post(`/projects/${id}/add-user`, data);

export const addDeploymentLink = (id, link) =>
  API.put(`/projects/${id}/deploy?link=${link}`);