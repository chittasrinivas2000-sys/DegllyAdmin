import { useEffect, useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { Box, Flex, useToast } from "@chakra-ui/react";
import ImageUpload from "../../components/shared/ImageUpload";
import InputField from "../../components/form/InputField";
import PrimaryButton from "../../components/buttons/PrimaryButton";
import BText from "../../components/typography/BodyText";
import DText from "../../components/typography/DisplayText";
import { useNavigate, useParams } from "react-router-dom";
import {
  useAddTeamsMutation,
  useEditTeamsMutation,
  useGetTeamsByIdMutation,
} from "../../store/dashboard/apiSlice";
import { TOAST_ERROR, TOAST_SUCCESS } from "../../config/toastSettings";

interface FormValues {
  name: string;
  role: string;
  image: any;
}

const TeamsForm = () => {
  const { id } = useParams<{ id: string }>();
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<FormValues>();
  const [imageUrl, setImageUrl] = useState<any>();
  const [imgErr, setImgErr] = useState(false);
  const toast = useToast();
  const navigate = useNavigate();

  const [getTeamsById] = useGetTeamsByIdMutation();
  const [addTeams] = useAddTeamsMutation();
  const [editTeams] = useEditTeamsMutation();

  const handleUploadComplete = (file: File) => {
    setImageUrl(file);
    setValue("image", file);
  };

  const fetchTestimonialById = async (id: string) => {
    try {
      const res = await getTeamsById(id);
      setImageUrl(res?.data?.image);
      reset(res?.data);
    } catch (error) {}
  };

  useEffect(() => {
    if (id) {
      fetchTestimonialById(id);
    }
  }, [id]);

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    if (!imageUrl) {
      setImgErr(true);
      console.log("Image is required");
      return;
    }
    setImgErr(false);
    const payload = {
      name: data?.name,
      image: data?.image,
      role: data?.role,
    };
    try {
      if (id) {
        const teamId = id;
        await editTeams({ teamId, item: payload });
        toast({
          title: "Your data has been updated successfully!",
          ...TOAST_SUCCESS,
        });
        navigate("/teams");
      } else {
        await addTeams(payload);
        toast({
          title: "Your form was submitted successfully!",
          ...TOAST_SUCCESS,
        });
        navigate("/teams");
      }
    } catch (error) {
      toast({
        title: "An error occurred while submitting the form.",
        ...TOAST_ERROR,
      });
    }
    console.log("data", data);
  };

  return (
    <Box as="form" w="100%" p="20px" onSubmit={handleSubmit(onSubmit)}>
      <DText>{id ? "Edit Team" : "Add Team"}</DText>
      <Flex flexDir="column" w="100%" gap="20px" mt="20px">
        <Flex gap="20px" flexDir={{ base: "column", lg: "row" }}>
          <Flex flexDir="column" gap="20px" w="100%">
            <InputField
              name="name"
              label="Name"
              placeholder="Enter Name"
              register={register("name", { required: "Name is required" })}
              error={errors.name}
              borderColor="custom.black"
              borderRadius="10px"
              color="custom.black"
            />
            <InputField
              name="role"
              label="Role"
              placeholder="Enter Role"
              register={register("role", { required: "Role is required" })}
              error={errors.role}
              borderColor="custom.black"
              borderRadius="10px"
              color="custom.black"
            />
          </Flex>
          <Box w="100%">
            <BText>Image</BText>
            <ImageUpload
              onComplete={handleUploadComplete}
              imageUrl={imageUrl}
              min={412}
              max={412}
              height="260px"
            />
            {imgErr && (
              <Box color="red.500" fontSize="14px">
                Image is required
              </Box>
            )}
          </Box>
        </Flex>
      </Flex>

      <Flex justifyContent="end" mt="25px">
        <PrimaryButton type="submit">Submit</PrimaryButton>
      </Flex>
    </Box>
  );
};

export default TeamsForm;
