export interface TextInputProps {
  prefix?: string;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorText?: string;
  helperLink?: string;
  helperLinkHref?: string;
  /** Hidden screen-reader text between the helper link and field label. Defaults to "on". */
  helperLinkAria?: string;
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
  /** Screen-reader loading announcement. Defaults to "Loading". */
  loadingText?: string;
}

export type TextInputElement = HTMLElement & {
  id: string;
  label: string;
  placeholder: string;
  helperText: string;
  errorText: string;
  helperLink: string;
  helperLinkHref: string;
  helperLinkAria: string;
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
  loadingText: string;
};

export type TextInputConstructor = CustomElementConstructor & {
  new (initialProps?: Partial<TextInputElement>): TextInputElement;
};
