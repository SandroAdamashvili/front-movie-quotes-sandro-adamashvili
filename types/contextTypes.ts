export type User = {
  id: number;
  name: string;
  email: string;
  avatar: string;
  google_id: string;
  email_verified_at: string | null;
  created_at: string;
  updated_at: string;
};

export type UserContextType = {
  user: User | null;
  isLoading: boolean;
  isVerified: boolean;
  refetchUser: () => void;
  // eslint-disable-next-line @/no-unused-vars
  logoutUser: (redirect?: boolean) => Promise<void>;
  isUserFetched: boolean;
};
