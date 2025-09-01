export type AuthModalType =
  | 'login'
  | 'signup'
  | 'email-sent'
  | 'verification-success'
  | 'verification-expired'
  | 'verification-failed'
  | 'forgot-password'
  | 'reset-password'
  | 'password-recover-email'
  | 'password-reset-success'
  | 'password-reset-failed'
  | 'reset-password-expired'
  | 'account-exists'
  | null;

export type SignUpInputs = {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
};

export type LogInInputs = {
  email: string;
  password: string;
  remember: boolean;
};

export type ProfileInputs = {
  name?: string;
  password?: string;
  password_confirmation?: string;
  avatar?: FileList;
};

export type AddMovieInputs = {
  name_eng: string;
  name_geo: string;
  genres: string[];
  release_year: string;
  director_eng: string;
  director_geo: string;
  description_eng: string;
  description_geo: string;
};

export type AddQuoteInputs = {
  quote_eng: string;
  quote_geo: string;
};

export type CommentType = { text: string };
