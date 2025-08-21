import { useEffect } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { Box, Flex, Text, Textarea, useToast } from "@chakra-ui/react";
import InputField from "../../components/form/InputField";
import PrimaryButton from "../../components/buttons/PrimaryButton";
import DText from "../../components/typography/DisplayText";
import { useNavigate, useParams } from "react-router-dom";
import {
  useAddFaqsMutation,
  useEditFaqsMutation,
  useGetFaqsByIdMutation,
} from "../../store/dashboard/apiSlice";
import { TOAST_ERROR, TOAST_SUCCESS } from "../../config/toastSettings";

interface FormValues {
  title: string;
  description: string;
}

const FaqForm = () => {
  const { id } = useParams<{ id: string }>();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>();
  const toast = useToast();
  const navigate = useNavigate();

  const [getFaqsById] = useGetFaqsByIdMutation();
  const [addFaqs] = useAddFaqsMutation();
  const [editFaqs] = useEditFaqsMutation();

  const fetchTestimonialById = async (id: string) => {
    try {
      const res = await getFaqsById(id);
      reset(res?.data);
    } catch (error) {}
  };

  useEffect(() => {
    if (id) {
      fetchTestimonialById(id);
    }
  }, [id]);

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    const payload = {
      title: data?.title,
      description: data?.description,
    };
    const faqId = id;
    try {
      if (id) {
        await editFaqs({ faqId, item: payload });
        toast({
          title: "Your data has been updated successfully!",
          ...TOAST_SUCCESS,
        });
        navigate("/faq");
      } else {
        await addFaqs(payload);
        toast({
          title: "Your form was submitted successfully!",
          ...TOAST_SUCCESS,
        });
        navigate("/faq");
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
      <DText>{id ? "Edit Faq" : "Add Faq"}</DText>
      <Flex flexDir="column" w="100%" gap="20px" mt="20px">
        <Flex gap="20px" flexDir="column">
          <InputField
            name="title"
            label="Title"
            placeholder="Enter Title"
            register={register("title", { required: "Title is required" })}
            error={errors.title}
            borderColor="custom.black"
            borderRadius="10px"
            color="custom.black"
          />
          <Box>
            <Text>Description</Text>
            <Textarea
              placeholder="Enter Answer"
              borderColor="custom.black"
              borderRadius="10px"
              resize="none"
              {...register("description", {
                required: "Description is required",
              })}
              color="custom.black"
            />
            {errors?.description && (
              <Text color="red.500" fontSize="sm" mt="1">
                {errors?.description?.message}
              </Text>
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

export default FaqForm;
