import { Box, Flex, Stack, useToast } from "@chakra-ui/react";
import { useForm, SubmitHandler } from "react-hook-form";
import PrimaryButton from "../../components/buttons/PrimaryButton";
import InputField from "../../components/form/InputField";
import DText from "../../components/typography/DisplayText";
import { useChangePasswordMutation } from "../../store/auth/apiSlice";
import { TOAST_ERROR, TOAST_SUCCESS } from "../../config/toastSettings";
import LText from "../../components/typography/LabelText";

interface ChangePasswordFormInputs {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
}

const ChangePasswordForm = () => {
  const toast = useToast();
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<ChangePasswordFormInputs>();

  const [changePassword] = useChangePasswordMutation();

  const onSubmit: SubmitHandler<ChangePasswordFormInputs> = async (data) => {
    try {
      const payload = {
        oldPassword: data.oldPassword,
        password: data.newPassword,
      };
      await changePassword(payload).unwrap();
      toast({
        ...TOAST_SUCCESS,
        title: "Password Changed Successfully!",
      });
      reset();
    } catch (error: any) {
      let msg = "Oops! Something went wrong. Try again.";
      if (error.data?.message) {
        msg = error.data.message;
      }
      toast({
        ...TOAST_ERROR,
        title: msg,
      });
    }
  };

  return (
    <Flex alignItems="center" h="85vh" justifyContent="center" bg="muted">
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
          Change Password
        </DText>
        <Stack spacing="22px" mt="30px" pb="10px">
          <Box textAlign="left">
            <LText mb="10px">Old Password</LText>
            <InputField
              name="oldPassword"
              type="password"
              placeholder="Old Password"
              register={register("oldPassword", {
                required: "Old password is required",
              })}
              error={errors.oldPassword}
            />
          </Box>
          <Box textAlign="left">
            <LText mb="10px">New Password</LText>
            <InputField
              name="newPassword"
              type="password"
              placeholder="New Password"
              register={register("newPassword", {
                required: "New password is required",
                pattern: {
                  value:
                    /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                  message:
                    "Password must be at least 8 characters, with 1 uppercase, 1 number, and 1 special character",
                },
              })}
              error={errors.newPassword}
            />
          </Box>
          <Box textAlign="left">
            <LText mb="10px">Confirm Password</LText>
            <InputField
              name="confirmPassword"
              type="password"
              placeholder="Confirm Password"
              register={register("confirmPassword", {
                required: "Please confirm your password",
                validate: (value) =>
                  value === watch("newPassword") || "Passwords do not match",
              })}
              error={errors.confirmPassword}
            />
          </Box>
          <PrimaryButton type="submit" fontWeight={500} mt="20px">
            Change Password
          </PrimaryButton>
        </Stack>
      </Box>
    </Flex>
  );
};

export default ChangePasswordForm;
