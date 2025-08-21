import { useEffect, useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { Box, Flex, useToast } from "@chakra-ui/react";
import CustomCKEditor from "../../components/form/CustomCKEditor";
import ImageUpload from "../../components/shared/ImageUpload";
import InputField from "../../components/form/InputField";
import PrimaryButton from "../../components/buttons/PrimaryButton";
import BText from "../../components/typography/BodyText";
import DText from "../../components/typography/DisplayText";
import { useNavigate, useParams } from "react-router-dom";
import {
  useAddTestimonialMutation,
  useEditTestimonialMutation,
  useGetTestimonialByIdMutation,
} from "../../store/dashboard/apiSlice";
import { TOAST_ERROR, TOAST_SUCCESS } from "../../config/toastSettings";
import { stripHtmlTags } from "../../config/commonHelper";

interface FormValues {
  title: string;
  category?: string;
  image: any;
  description: string;
  role: string;
}

const TestimonialForm = () => {
  const { id } = useParams<{ id: string }>();
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    control,
    formState: { errors },
  } = useForm<FormValues>();
  const [imageUrl, setImageUrl] = useState<any>();
  const [imgErr, setImgErr] = useState(false);

  const toast = useToast();
  const navigate = useNavigate();

  const [addTestimonial] = useAddTestimonialMutation();
  const [getTestimonialById] = useGetTestimonialByIdMutation();
  const [editTestimonial] = useEditTestimonialMutation();

  const handleUploadComplete = (file: File) => {
    setImageUrl(file);
    setValue("image", file);
  };

  const fetchTestimonialById = async (id: string) => {
    try {
      const res = await getTestimonialById(id).unwrap();
      const editor = stripHtmlTags(res?.description);
      const data = { ...res, description: editor };
      reset(data);
      setImageUrl(res?.image);
    } catch (error) {
      console.error("Error fetching testimonial", error);
    }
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
      title: data?.title,
      category: data?.category,
      image: data?.image,
      description: data?.description,
      role: data?.role,
    };
    try {
      if (id) {
        await editTestimonial({ id, Testimonial: payload });
        toast({
          title: "Data Updated",
          description: "Your data has been updated successfully!",
          ...TOAST_SUCCESS,
        });
        navigate("/testimonial");
      } else {
        await addTestimonial(data);
        toast({
          title: "Your form was submitted successfully!",
          ...TOAST_SUCCESS,
        });
        navigate("/testimonial");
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
      <DText>{id ? "Edit Testimonial" : "Add Testimonial"}</DText>
      <Flex flexDir="column" w="100%" gap="20px" mt="20px">
        <Flex gap="20px" flexDir={{ base: "column", lg: "row" }}>
          <Flex flexDir="column" gap="20px" w={{ base: "100%", lg: "70%" }}>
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
            <Box w="100%">
              <CustomCKEditor
                name="description"
                control={control}
                maxChar={240}
                label="Description"
                rules={{ required: "Description is required" }}
              />
              {errors?.description && (
                <Box color="red.500" fontSize="14px">
                  {errors?.description?.message}
                </Box>
              )}
            </Box>
          </Flex>

          <Box w="100%" maxW={{ base: "100%", lg: "35%" }}>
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

export default TestimonialForm;
