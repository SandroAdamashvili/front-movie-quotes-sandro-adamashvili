import {
  Dispatch,
  InputHTMLAttributes,
  ReactNode,
  RefObject,
  SetStateAction,
} from 'react';
import {
  Control,
  FieldError,
  FieldErrors,
  useForm,
  UseFormRegister,
  UseFormSetValue,
} from 'react-hook-form';
import { User } from './contextTypes';
import { AddMovieInputs, AuthModalType, ProfileInputs } from './formTypes';
import { Quote } from './dataTypes';

export type MovieSlideProps = {
  image: string;
  quote: string;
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

export type ProfilePasswordProps = {
  user: User | null;
  isEditingPassword: boolean;
  setIsEditingPassword: Dispatch<SetStateAction<boolean>>;
  register: UseFormRegister<ProfileInputs>;
  control: Control<ProfileInputs>;
  errors: FieldErrors<ProfileInputs>;
};

export type ProfileNameProps = {
  user: User | null;
  setIsEditingName: Dispatch<SetStateAction<boolean>>;
  isEditingName: boolean;
  register: ReturnType<typeof useForm>['register'];
  errors: {
    name?: {
      message?: string;
      type: string;
    };
  };
};

export type AvatarUploadProps = {
  inputRef: RefObject<HTMLInputElement | null>;
  avatarPreview: string | null;
  user: User | null;
  handleAvatarChange: () => void;
  avatarError: string;
};

export type TextInputProps = {
  placeholder: string;
  label: string;
  lang?: string;
  errorName?: FieldError;
  inputName:
    | 'name_eng'
    | 'name_geo'
    | 'genres'
    | 'release_year'
    | 'director_eng'
    | 'director_geo'
    | 'description_eng'
    | 'description_geo';
  control: Control<AddMovieInputs>;
  isTextarea?: boolean;
  value?: string;
};

export type GenresDropdownProps = {
  setValue: UseFormSetValue<any>;
  control: Control<any>;
  errorMessage?: string;
};

export type MovieSearchProps = {
  searchOpen: boolean;
  searchValue: string;
  setSearchOpen: Dispatch<SetStateAction<boolean>>;
  setSearchValue: Dispatch<SetStateAction<string>>;
};

export type ImageUploadProps = {
  imagePreview: string | null;
  // eslint-disable-next-line @/no-unused-vars
  handleImageChange: (file?: File) => void;
  imageInputRef: RefObject<HTMLInputElement | null>;
  imageError: string;
};

export type QuoteModal = {
  modal: 'view' | 'edit' | 'add' | null;
  id?: string | null;
};

export type QuoteTextInputProps = {
  placeholder: string;
  lang: string;
  errorName?: FieldError;
  value?: string;
};

export type ViewQuoteModalProps = {
  id: string;
  onClose: () => void;
  setQuoteModal: Dispatch<SetStateAction<QuoteModal>>;
};

export type QuoteCardProps = {
  quote: Quote;
  setQuoteModal: Dispatch<SetStateAction<QuoteModal>>;
  quoteMenuId: string | null;
  setQuoteMenuId: Dispatch<SetStateAction<string | null>>;
};

export type DashboardHeaderProps = {
  searchOpen: boolean;
  setSearchOpen: Dispatch<SetStateAction<boolean>>;
  searchValue: string;
  setSearchValue: Dispatch<SetStateAction<string>>;
  openAddQuoteModal: () => void;
};

export type PageLayoutProps = {
  children: ReactNode;
  searchOpen?: boolean;
  setSearchOpen?: Dispatch<SetStateAction<boolean>>;
  searchValue?: string;
  setSearchValue?: Dispatch<SetStateAction<string>>;
};

export type HeaderProps = {
  setAuthModal?: Dispatch<SetStateAction<AuthModalType>>;
  isLanding?: boolean;
  openMenu?: () => void;
  searchOpen?: boolean;
  setSearchOpen?: Dispatch<SetStateAction<boolean>>;
  searchValue?: string;
  setSearchValue?: Dispatch<SetStateAction<string>>;
};

export type DashboardSearchProps = {
  searchOpen: boolean;
  setSearchOpen: Dispatch<SetStateAction<boolean>>;
  searchValue: string;
  setSearchValue: Dispatch<SetStateAction<string>>;
};

export type ProfileInputProps = {
  label: string;
  placeholder: string;
  setIsEditing?: () => void;
  isEdited?: boolean;
} & InputHTMLAttributes<HTMLInputElement>;

export type QuoteCardMenuProps = {
  id: string;
  setQuoteModal: Dispatch<SetStateAction<QuoteModal>>;
  onClose: () => void;
};
