export type ChipVariant = "filter" | "suggestion";
export type ChipInputType = "checkbox" | "radio";

export interface ChipProps {
  variant?: ChipVariant;
  inputType?: ChipInputType;
  label?: string;
  ariaLabel?: string;
  checked?: boolean;
  disabled?: boolean;
  name?: string;
  value?: string;
  iconOnly?: boolean;
}

export type ChipElement = HTMLElement & {
  variant: ChipVariant;
  inputType: ChipInputType;
  label: string;
  ariaLabel: string;
  checked: boolean;
  disabled: boolean;
  name: string;
  value: string;
  iconOnly: boolean;
};

export type ChipConstructor = CustomElementConstructor & {
  new (initialProps?: Partial<ChipElement>): ChipElement;
};
