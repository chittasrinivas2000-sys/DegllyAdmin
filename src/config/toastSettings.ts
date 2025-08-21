import { UseToastOptions } from "@chakra-ui/react";

export const TOAST_BASE: UseToastOptions = {
  duration: 1500,
  position: "top-right",
  isClosable: true,
};

export const TOAST_SUCCESS: UseToastOptions = {
  status: "success",
  ...TOAST_BASE,
};

export const TOAST_ERROR: UseToastOptions = {
  status: "error",
  ...TOAST_BASE,
};
