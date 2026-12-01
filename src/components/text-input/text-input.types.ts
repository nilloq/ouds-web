export interface TextInputProps {
  prefix?: string;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorText?: string;
  helperLink?: string;
  helperLinkHref?: string;
  suffix?: string;
  value?: string;
  type?: string;
  outlined?: boolean;
  disabled?: boolean;
  readonly?: boolean;
  required?: boolean;
  invalid?: boolean;
  maxWidth?: boolean;
  loading?: boolean;
}

export type TextInputElement = HTMLElement & {
  id: string;
  label: string;
  placeholder: string;
  helperText: string;
  errorText: string;
  helperLink: string;
  helperLinkHref: string;
  prefix: string;
  suffix: string;
  value: string;
  type: string;
  outlined: boolean;
  disabled: boolean;
  readonly: boolean;
  required: boolean;
  invalid: boolean;
  maxWidth: boolean;
  loading: boolean;
};

export type TextInputConstructor = CustomElementConstructor & {
  new (initialProps?: Partial<TextInputElement>): TextInputElement;
};
