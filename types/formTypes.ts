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
