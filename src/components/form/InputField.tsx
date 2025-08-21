import {
  FormControl,
  Input,
  FormErrorMessage,
  InputProps,
} from "@chakra-ui/react";
import { FieldError, UseFormRegisterReturn } from "react-hook-form";
import BText from "../typography/BodyText";

interface InputFieldProps extends InputProps {
  label?: string;
  name: string;
  register?: UseFormRegisterReturn;
  error?: FieldError;
}

const InputField = ({
  label,
  name,
  register,
  error,
  ...props
}: InputFieldProps) => {
  return (
    <FormControl isInvalid={!!error}>
      {label && <BText>{label}</BText>}
      <Input
        id={name}
        {...register}
        borderColor="white"
        color="white"
        borderRadius="24px"
        _placeholder={{
          color: "#A3A3A3",
        }}
        placeholder={props.placeholder}
        {...props}
      />
      {error && (
        <FormErrorMessage textAlign="left" color="red.500" fontSize="14px">
          {error.message}
        </FormErrorMessage>
      )}
    </FormControl>
  );
};

export default InputField;
