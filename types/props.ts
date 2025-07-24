import { InputHTMLAttributes, ReactNode } from 'react';
import { FieldError } from 'react-hook-form';

export type MovieSlideProps = {
  image: string;
  quote: ReactNode;
  movieName: string;
};

export type AuthModalProps = {
  title: string;
  paragraph: string;
  isForm: boolean;
  children: ReactNode;
  onClose: () => void;
  image?: ReactNode;
};

export type MainButtonProps = {
  isSmaller?: boolean;
  btnText: string;
  onClick?: () => void;
};

export type InputProps = {
  label: string;
  isRequired: boolean;
  type: string;
  placeholder: string;
  errorName?: FieldError;
} & InputHTMLAttributes<HTMLInputElement>;
