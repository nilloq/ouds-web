export interface TextAreaProps {
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorText?: string;
  helperLink?: string;
  helperLinkHref?: string;
  /** Hidden text between the helper link and field label. Defaults to "on". */
  helperLinkAria?: string;
  value?: string;
  outlined?: boolean;
  disabled?: boolean;
  readonly?: boolean;
  required?: boolean;
  invalid?: boolean;
  maxWidth?: boolean;
}

export type TextAreaElement = HTMLElement & {
  id: string;
  label: string;
  placeholder: string;
  helperText: string;
  errorText: string;
  helperLink: string;
  helperLinkHref: string;
  helperLinkAria: string;
  value: string;
  outlined: boolean;
  disabled: boolean;
  readonly: boolean;
  required: boolean;
  invalid: boolean;
  maxWidth: boolean;
};

export type TextAreaConstructor = CustomElementConstructor & {
  new (initialProps?: Partial<TextAreaElement>): TextAreaElement;
};
