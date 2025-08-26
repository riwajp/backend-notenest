export type Note = {
  id: string;
  title: string;
  content: string;
  sharedReadOnly?: boolean;
};

export interface AuthState {
  token: string | null;
  refreshToken: string | null;
  login: (token: string, refreshToken: string) => void;
  logout: () => void;
}
