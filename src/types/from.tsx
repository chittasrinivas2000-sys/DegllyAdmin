export type FormItem = {
  colspan: "full" | "half";
  label?: string;
  placeholder: string;
  validation?: any;
  min?: number;
  isReadOnly?: boolean;
  type:
    | "text"
    | "date"
    | "password"
    | "email"
    | "number"
    | "select"
    | "image"
    | "rich"
    | "autocomplete"
    | "multiselect"
    | "subtitle"
    | "list"
    | "faq"
    | "textarea"
    | "module"
    | "switch"
    | "inputgroup"
    | "button";
  error?: string;
  options?: any[];
  optionKey?: string | string[];
  optionValue?: string;
  searchKeyword?: string;
  controlName: string;
  hidden?: boolean;
};
