import { Box, Flex, Stack, useToast } from "@chakra-ui/react";
import { useForm, SubmitHandler } from "react-hook-form";
import PrimaryButton from "../../components/buttons/PrimaryButton";
import InputField from "../../components/form/InputField";
import DText from "../../components/typography/DisplayText";
import { useForgotPasswordMutation } from "../../store/auth/apiSlice";
import { TOAST_ERROR, TOAST_SUCCESS } from "../../config/toastSettings";
import LText from "../../components/typography/LabelText";

interface EmailFormInputs {
  email: string;
}

const ForgotPasswordForm = ({ setStep, setEmail }: any) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EmailFormInputs>();
  const [forgotPassword] = useForgotPasswordMutation();
  const toast = useToast();

  const onSubmit: SubmitHandler<EmailFormInputs> = async (data) => {
    try {
      await forgotPassword(data);
      setEmail(data?.email);
      toast({
        ...TOAST_SUCCESS,
        title: "OTP Sent!",
        description: "Check your email for the verification code.",
      });
      setStep(2);
    } catch (error: any) {
      toast({
        ...TOAST_ERROR,
        title: error?.data?.message || "Failed to send OTP.",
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
          Forgot Password
        </DText>
        <Stack spacing="22px" mt="30px" pb="10px">
          <Box textAlign="left">
            <LText mb="10px">Email</LText>
            <InputField
              name="email"
              placeholder="Email"
              register={register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Please enter a valid email address",
                },
              })}
              error={errors.email}
            />
          </Box>
          <PrimaryButton type="submit" fontWeight={500} mt="20px">
            Send OTP
          </PrimaryButton>
        </Stack>
      </Box>
    </Flex>
  );
};

export default ForgotPasswordForm;
