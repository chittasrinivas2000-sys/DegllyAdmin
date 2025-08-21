import { useState } from "react";
import {
  Box,
  FormControl,
  FormLabel,
  Heading,
  VStack,
  Flex,
  useToast,
} from "@chakra-ui/react";
import { useForm } from "react-hook-form";
import PrimaryButton from "../../components/buttons/PrimaryButton";
import ImageUpload from "../../components/shared/ImageUpload";
import InputField from "../../components/form/InputField";

const ProfileForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const [formData, setFormData] = useState({
    image: null,
    email: "example@mail.com",
    password: "password123",
  });
  const [isEditing, setIsEditing] = useState(false);
  const [imageUrl, _setImageUrl] = useState("");
  const toast = useToast();

  const handleChange = (e: {
    target: { name: any; value: any; files: any };
  }) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });
  };

  const onSubmit = (data: any) => {
    console.log("Updated Data:", data);
    setIsEditing(false);
    toast({
      title: "Data updated",
      status: "success",
      duration: 3000,
      isClosable: true,
    });
  };

  return (
    <Flex
      h="calc(100vh - 67px)"
      justifyContent="center"
      bg="muted"
      alignItems="center"
    >
      <Box
        w="50%"
        p="6"
        bg="custom.lightBlue"
        border="1px solid"
        borderRadius="md"
      >
        <Flex justifyContent="space-between" alignItems="center">
          <Heading as="h2" size="lg" mb="6">
            Profile Detail
          </Heading>
          <PrimaryButton
            onClick={() => setIsEditing(!isEditing)}
            colorScheme="teal"
          >
            {isEditing ? "Cancel" : "Edit"}
          </PrimaryButton>
        </Flex>

        <form onSubmit={handleSubmit(onSubmit)}>
          <VStack spacing="4">
            <ImageUpload imageUrl={imageUrl} min={412} max={412} />
            <FormControl>
              <FormLabel>Email</FormLabel>
              <InputField
                type="email"
                name="email"
                w="35vw"
                value={formData.email}
                isReadOnly={!isEditing}
                border="1px solid"
                color="custom.black"
                borderColor="custom.black"
                register={register("email", { required: "Email is required" })}
                onChange={handleChange}
              />
              {errors.email?.message && (
                <p style={{ color: "red" }}>{String(errors.email.message)}</p>
              )}
            </FormControl>

            <FormControl>
              <FormLabel>Password</FormLabel>
              <InputField
                type="password"
                name="password"
                w="35vw"
                border="1px solid"
                color="custom.black"
                borderColor="custom.black"
                value={formData.password}
                isReadOnly={!isEditing}
                register={register("password", {
                  required: "Password is required",
                })}
                onChange={handleChange}
              />
              {errors.password?.message && (
                <p style={{ color: "red" }}>
                  {String(errors.password.message)}
                </p>
              )}
            </FormControl>

            {isEditing && (
              <PrimaryButton type="submit" mt="20px" width="full">
                Submit
              </PrimaryButton>
            )}
          </VStack>
        </form>
      </Box>
    </Flex>
  );
};

export default ProfileForm;
