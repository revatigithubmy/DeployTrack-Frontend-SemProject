export const getUserRole = () => {

  const token = localStorage.getItem("token");

  if (!token) return null;

  const payload = JSON.parse(
    atob(token.split(".")[1])
  );

  return payload.role;
};

export const getUserEmail = () => {

  const token = localStorage.getItem("token");

  if (!token) return null;

  const payload = JSON.parse(
    atob(token.split(".")[1])
  );

  return payload.sub;
};

export const decodeToken = () => {

  const token = localStorage.getItem("token");

  if (!token) return null;

  try {

    const payload = JSON.parse(
      atob(token.split(".")[1])
    );

    return payload;

  } catch {
    return null;
  }
};

