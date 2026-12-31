import type { Profile } from "@/types/profile";

const mockProfile: Profile = {
  id: "001",
  displayName: "test user",
  email: "example@example.com",
  bio: null,
};

export const getProfile = async (): Promise<Profile> => {
  return mockProfile;
};
