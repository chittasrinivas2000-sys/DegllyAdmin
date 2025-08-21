import { useEffect } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { Box, Flex, useToast } from "@chakra-ui/react";
import InputField from "../../components/form/InputField";
import PrimaryButton from "../../components/buttons/PrimaryButton";
import DText from "../../components/typography/DisplayText";
import { useNavigate, useParams } from "react-router-dom";
import {
  useAddWhyChooseUsMutation,
  useGetWhyChooseUsListQuery,
} from "../../store/dashboard/apiSlice";
import { TOAST_ERROR, TOAST_SUCCESS } from "../../config/toastSettings";

interface FormValues {
  work: number;
  projects: number;
  clients: number;
  experience: number;
}

const WhyChooseUsForm = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>();

  const toast = useToast();

  const [addWhyChooseUs] = useAddWhyChooseUsMutation();

  const { data: response } = useGetWhyChooseUsListQuery({
    page: 1,
    limit: 10,
  });

  useEffect(() => {
    if (id && response) {
      reset(response);
    }
  }, [response]);

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    const payload = {
      work: data?.work,
      projects: data?.projects,
      clients: data?.clients,
      experience: data?.experience,
    };
    try {
      if (id) {
        await addWhyChooseUs(payload);
        toast({
          title: "Data Updated",
          description: "Your data has been updated successfully!",
          ...TOAST_SUCCESS,
        });
        navigate("/why-choose-us");
      } else {
        await addWhyChooseUs(payload);
        toast({
          title: "Your form was submitted successfully!",
          ...TOAST_SUCCESS,
        });
        navigate("/why-choose-us");
      }
    } catch (error) {
      toast({
        title: "An error occurred while submitting the form.",
        ...TOAST_ERROR,
      });
    }
  };

  return (
    <Box as="form" w="100%" p="20px" onSubmit={handleSubmit(onSubmit)}>
      <DText>{id ? "Edit WhyChoseUs" : "Add WhyChoseUs"}</DText>
      <Flex flexDir="column" w="100%" gap="20px" mt="20px">
        <Flex gap="20px" flexDir={{ base: "column", lg: "row" }}>
          <Flex flexDir="column" gap="20px" w="100%">
            <InputField
              name="work"
              label="Work"
              type="number"
              placeholder="Enter Work"
              register={register("work", { required: "Work is required" })}
              error={errors.work}
              borderColor="custom.black"
              borderRadius="10px"
              color="custom.black"
            />
            <InputField
              name="clients"
              type="number"
              label="Clients"
              placeholder="Enter Clients"
              register={register("clients", {
                required: "Clients is required",
              })}
              error={errors.clients}
              borderColor="custom.black"
              borderRadius="10px"
              color="custom.black"
            />
          </Flex>
          <Flex flexDir="column" gap="20px" w="100%">
            <InputField
              name="projects"
              label="Projects"
              type="number"
              placeholder="Enter Projects"
              register={register("projects", {
                required: "Projects is required",
              })}
              error={errors.projects}
              borderColor="custom.black"
              borderRadius="10px"
              color="custom.black"
            />
            <InputField
              name="experience"
              label="Experience"
              type="number"
              placeholder="Enter Experience"
              register={register("experience", {
                required: "Experience is required",
              })}
              error={errors.experience}
              borderColor="custom.black"
              borderRadius="10px"
              color="custom.black"
            />
          </Flex>
        </Flex>
      </Flex>

      <Flex justifyContent="end" mt="25px">
        <PrimaryButton type="submit">Submit</PrimaryButton>
      </Flex>
    </Box>
  );
};

export default WhyChooseUsForm;
