export type Profile = {
  id: string;
  displayName: string;
  email: string;
  bio: string | null;
}

export type ProfileFormValues = {
  displayName: string;
  bio: string;
}