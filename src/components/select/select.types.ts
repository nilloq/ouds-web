export interface SelectProps {
  label?: string;
  options?: { label: string; value: string }[];
  helperText?: string;
  errorText?: string;
  helperLink?: string;
  helperLinkHref?: string;
  /** Hidden text between the helper link and field label. Defaults to "on". */
  helperLinkAria?: string;
  value?: string;
  outlined?: boolean;
  disabled?: boolean;
  required?: boolean;
  invalid?: boolean;
  maxWidth?: boolean;
  loading?: boolean;
  /** Localized screen-reader loading announcement. Defaults to "Loading". */
  loadingText?: string;
}

export type SelectElement = HTMLElement & {
  id: string;
  label: string;
  helperText: string;
  errorText: string;
  helperLink: string;
  helperLinkHref: string;
  helperLinkAria: string;
  options: { label: string; value: string }[];
  value: string;
  outlined: boolean;
  disabled: boolean;
  required: boolean;
  invalid: boolean;
  maxWidth: boolean;
  loading: boolean;
  loadingText: string;
};

export type SelectConstructor = CustomElementConstructor & {
  new (initialProps?: Partial<SelectElement>): SelectElement;
};
