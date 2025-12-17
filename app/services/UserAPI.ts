export async function addUserAPI(name: string, email: string) {
  return {
    name,
    id: Math.random(),
  };
}

export async function getUsersAPI() {
  return [];
}
