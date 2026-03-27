export const fetchUserProfile = async (userId: number) => {
  const res = await fetch(`http://localhost:8080/api/user/profile/${userId}`, {
    method: "GET",
    headers: {
      Authorization: "Basic " + btoa("abhitest@gmail.com:Test@123"), // temp for testing without JWT
    },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch profile");
  }

  return res.json();
};
