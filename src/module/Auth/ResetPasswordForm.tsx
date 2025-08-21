import { Box, Flex, Stack, useToast } from "@chakra-ui/react";
import { useForm, SubmitHandler } from "react-hook-form";
import PrimaryButton from "../../components/buttons/PrimaryButton";
import InputField from "../../components/form/InputField";
import DText from "../../components/typography/DisplayText";
import { useResetPasswordMutation } from "../../store/auth/apiSlice";
import { TOAST_ERROR, TOAST_SUCCESS } from "../../config/toastSettings";
import LText from "../../components/typography/LabelText";

interface ResetPasswordInputs {
  password: string;
}

const ResetPasswordForm = ({ email }: any) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ResetPasswordInputs>();
  const [resetPassword] = useResetPasswordMutation();
  const toast = useToast();

  const onSubmit: SubmitHandler<ResetPasswordInputs> = async (data) => {
    try {
      await resetPassword({ password: data?.password, email }).unwrap();
      toast({
        ...TOAST_SUCCESS,
        title: "Password Reset Successfully!",
      });
      reset();
    } catch (error: any) {
      toast({
        ...TOAST_ERROR,
        title: error?.data?.message || "Failed to reset password.",
      });
    }
  };

  return (
    <Flex alignItems="center" h="80vh" justifyContent="center" bg="muted">
      <Box
        as="form"
        onSubmit={handleSubmit(onSubmit)}
        maxW="457px"
        w={{ base: "100%" }}
        mx={{ base: "16px" }}
        bg="custom.black"
        p="20px"
        borderRadius="20px"
        textAlign="center"
      >
        <DText fontSize="42px" color="custom.primary">
          Reset Password
        </DText>
        <Stack spacing="22px" mt="30px" pb="10px">
          <Box textAlign="left">
            <LText mb="10px">Password</LText>
            <InputField
              name="password"
              type="password"
              placeholder="New Password"
              register={register("password", {
                required: "Password is required",
                pattern: {
                  value:
                    /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                  message:
                    "Password must be at least 8 characters, with 1 uppercase, 1 number, and 1 special character",
                },
              })}
              error={errors.password}
            />
          </Box>
          <PrimaryButton type="submit" fontWeight={500} mt="20px">
            Reset Password
          </PrimaryButton>
        </Stack>
      </Box>
    </Flex>
  );
};

export default ResetPasswordForm;
