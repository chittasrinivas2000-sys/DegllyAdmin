import { Box, Select, FormControl, FormErrorMessage } from "@chakra-ui/react";
import BText from "../typography/BodyText";
import { UseFormRegisterReturn } from "react-hook-form";

interface SelectFieldProps {
  fontSize?: string;
  placeholder: string;
  label?: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  value: string;
  error?: string;
  register?: UseFormRegisterReturn;
}

const SelectField = ({
  fontSize = "16px",
  placeholder,
  label,
  onChange,
  options = [],
  value,
  error,
  register,
}: SelectFieldProps) => {
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange(e.target.value);
  };

  return (
    <FormControl isInvalid={!!error}>
      {label && <BText>{label}</BText>}
      <Box mt={2}>
        <Select
          {...register}
          value={value}
          onChange={handleChange}
          bg="white"
          fontSize={fontSize}
          rounded="10px"
          borderColor={error ? "red.500" : "custom.black"}
          iconColor={error ? "red.500" : "custom.black"}
        >
          <option value="" disabled hidden>
            {placeholder}
          </option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
      </Box>
      {error && (
        <FormErrorMessage color="red.500" fontSize="14px">
          {error}
        </FormErrorMessage>
      )}
    </FormControl>
  );
};

export default SelectField;
