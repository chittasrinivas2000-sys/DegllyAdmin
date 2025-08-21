export type DataTableAction =
  | "edit"
  | "delete"
  | "view"
  | "approve"
  | "block"
  | "unblock"
  | "deleteabout"
  | "deleteservices"
  | "deleteblog"
  | "deleteportfolio"
  | "deletefaq"
  | "deleteteams"
  | "deletewehelp"
  | "deleteTornament";

export type DatatableProps = {
  thead: THeadProps[];
  data: any;
  tbody: TBodyProps[];
};

export type THeadProps = {
  name: string;
  isNumeric?: boolean;
};

export type TBodyProps = {
  key: string;
  type?: TBodyTypes;
  actions?: DataTableAction[];
  isNumeric?: boolean;
  name: string;
  secondarykey?: string;
  subscriptionKey?: any;
};

export type TBodyTypes =
  | "default"
  | "actions"
  | "image"
  | "email"
  | "foreign"
  | "currency"
  | "tag"
  | "date"
  | "boolean"
  | "talent"
  | "course"
  | "trim"
  | "subscription"
  | "subs"
  | "terms"
  | "description"
  | "decimal";

export type QueryResponse = {
  page: number;
  limit: number;
  totalPages: number;
  results: any;
  totalResults: number;
};

export type QueryRequest = {
  page: number;
  limit: number;
  totalPages: number;
  totalResults: number;
};

export type IdRequest = {
  id: string;
};

export type FileUploadResponse = {
  status: boolean;
  url?: string;
};
