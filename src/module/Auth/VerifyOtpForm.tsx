import { Box, Flex, Stack, useToast } from "@chakra-ui/react";
import { useForm, SubmitHandler } from "react-hook-form";
import PrimaryButton from "../../components/buttons/PrimaryButton";
import InputField from "../../components/form/InputField";
import DText from "../../components/typography/DisplayText";
import { useVerifyOtpMutation } from "../../store/auth/apiSlice";
import { TOAST_ERROR, TOAST_SUCCESS } from "../../config/toastSettings";
import LText from "../../components/typography/LabelText";

interface OtpFormInputs {
  otp: string;
}

const VerifyOtpForm = ({ setStep, email }: any) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<OtpFormInputs>();
  const [verifyOtp] = useVerifyOtpMutation();
  const toast = useToast();

  const onSubmit: SubmitHandler<OtpFormInputs> = async (data) => {
    try {
      await verifyOtp({ otp: data.otp, email }).unwrap();
      toast({
        ...TOAST_SUCCESS,
        title: "OTP Verified!",
        description: "You can now reset your password.",
      });
      setStep(3);
    } catch (error: any) {
      toast({
        ...TOAST_ERROR,
        title: error?.data?.message || "Invalid OTP.",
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
          Verify OTP
        </DText>
        <Stack spacing="22px" mt="30px" pb="10px">
          <Box textAlign="left">
            <LText mb="10px">Verify Otp</LText>
            <InputField
              name="otp"
              type="number"
              placeholder="Enter OTP"
              register={register("otp", {
                required: "OTP is required",
                minLength: { value: 4, message: "OTP must be 4 digits" },
                maxLength: { value: 4, message: "OTP must be 4 digits" },
              })}
              error={errors.otp}
            />
          </Box>
          <PrimaryButton type="submit" fontWeight={500} mt="20px">
            Verify OTP
          </PrimaryButton>
        </Stack>
      </Box>
    </Flex>
  );
};

export default VerifyOtpForm;
