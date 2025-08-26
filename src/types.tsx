export type Note = {
  id: string;
  title: string;
  content: string;
  sharedReadOnly?: boolean;
};

export type AuthState = {
  token: string | null;
  login: (token: string) => void;
  logout: () => void;
};
