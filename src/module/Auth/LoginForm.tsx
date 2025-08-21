import { Box, Flex, Stack, useToast } from "@chakra-ui/react";
import { useForm, SubmitHandler } from "react-hook-form";
import PrimaryButton from "../../components/buttons/PrimaryButton";
import InputField from "../../components/form/InputField";
import DText from "../../components/typography/DisplayText";
import { useNavigate } from "react-router-dom";
import { setCredentials } from "../../store/auth/slice";
import { useDispatch } from "react-redux";
import { useLoginMutation } from "../../store/auth/apiSlice";
import { TOAST_ERROR, TOAST_SUCCESS } from "../../config/toastSettings";

interface ContactFormInputs {
  password: string;
  email: string;
}

const LoginForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const toast = useToast();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormInputs>();

  const [login] = useLoginMutation();

  const onSubmit: SubmitHandler<ContactFormInputs> = async (data) => {
    console.log(data);
    try {
      const loginResponse = await login(data).unwrap();
      dispatch(setCredentials(loginResponse));
      navigate("/about");
      toast({
        ...TOAST_SUCCESS,
        title: "Login Successfully.",
      });
    } catch (error: any) {
      let msg = "Oops! Something went wrong try again.";
      if (error.data?.message) {
        msg = error.data?.message;
      }
      toast({
        ...TOAST_ERROR,
        title: msg,
      });
    }
  };

  return (
    <Flex alignItems="center" h="100vh" justifyContent="center" bg="muted">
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
          Login
        </DText>
        <Stack spacing="22px" mt="30px" pb="10px">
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
          <InputField
            name="password"
            type="password"
            placeholder="Password"
            register={register("password", {
              required: "Password is required",
              minLength: {
                value: 6,
                message: "Password must be at least 6 characters long",
              },
            })}
            error={errors.password}
          />
          <PrimaryButton type="submit" fontWeight={500} mt="20px">
            Login
          </PrimaryButton>
        </Stack>
      </Box>
    </Flex>
  );
};

export default LoginForm;
