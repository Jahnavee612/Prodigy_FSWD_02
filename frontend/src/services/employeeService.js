
const API_URL = "/api/employees";

export const getEmployees = async () => {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Failed to fetch employees");
    }

    const data = await response.json();

    return data.employees;

  } catch (error) {
    console.error("Employee API Error:", error);
    throw error;
  }
};
