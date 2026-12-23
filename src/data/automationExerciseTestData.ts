export type AutomationExerciseUser = {
  name: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  address: string;
  country: string;
  state: string;
  city: string;
  zipcode: string;
  mobileNumber: string;
};

export function createAutomationExerciseUser(): AutomationExerciseUser {
  const id = `${Date.now()}-${Math.floor(Math.random() * 100000)}`;
  const name = `User ${id}`;

  return {
    name,
    email: `user${id}@example.com`,
    password: "Password123!",
    firstName: name,
    lastName: "Tester",
    address: "1 Test Street",
    country: "United States",
    state: "Texas",
    city: "Austin",
    zipcode: "78701",
    mobileNumber: "5551234567"
  };
}

export function createSubscriptionEmail(): string {
  const id = `${Date.now()}-${Math.floor(Math.random() * 100000)}`;
  return `subscription-${id}@example.com`;
}
