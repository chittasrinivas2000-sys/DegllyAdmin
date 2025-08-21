import { useEffect } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { Box, Flex, useToast } from "@chakra-ui/react";
import InputField from "../../components/form/InputField";
import PrimaryButton from "../../components/buttons/PrimaryButton";
import DText from "../../components/typography/DisplayText";
import { useNavigate, useParams } from "react-router-dom";
import {
  useAddHeroTextMutation,
  useGetHeroTextQuery,
} from "../../store/dashboard/apiSlice";
import { TOAST_ERROR, TOAST_SUCCESS } from "../../config/toastSettings";

interface FormValues {
  title: number;
  subTitle: number;
}

const HeroTextForm = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>();

  const toast = useToast();

  const [addHeroText] = useAddHeroTextMutation();

  const { data: response } = useGetHeroTextQuery({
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
      title: data?.title,
      subTitle: data?.subTitle,
    };
    try {
      if (id) {
        await addHeroText(payload);
        toast({
          title: "Data Updated",
          description: "Your data has been updated successfully!",
          ...TOAST_SUCCESS,
        });
        navigate("/hero-text");
      } else {
        await addHeroText(payload);
        toast({
          title: "Your form was submitted successfully!",
          ...TOAST_SUCCESS,
        });
        navigate("/hero-text");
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
      <DText>{id ? "Edit HeroText" : "Add HeroText"}</DText>
      <Flex flexDir="column" w="100%" gap="20px" mt="20px">
        <Flex gap="20px" flexDir={{ base: "column", lg: "row" }}>
          <Flex flexDir="column" gap="20px" w="100%">
            <InputField
              name="title"
              label="Title"
              type="text"
              placeholder="Enter Title"
              register={register("title", { required: "Title is required" })}
              error={errors.title}
              borderColor="custom.black"
              borderRadius="10px"
              color="custom.black"
            />
            <InputField
              name="subTitle"
              type="text"
              label="SubTitle"
              placeholder="Enter SubTitle"
              register={register("subTitle", {
                required: "SubTitle is required",
              })}
              error={errors.subTitle}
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

export default HeroTextForm;
