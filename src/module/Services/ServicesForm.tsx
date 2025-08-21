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
import { TOAST_ERROR, TOAST_SUCCESS } from "../../config/toastSettings";
import {
  useAddServicesMutation,
  useEditServicesMutation,
  useGetServicesByIdMutation,
} from "../../store/dashboard/apiSlice";
import { stripHtmlTags } from "../../config/commonHelper";

interface FormValues {
  title: string;
  category: string;
  image: any;
  subTitle: string;
  description: string;
}

const ServiceForm = () => {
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

  const [addServices] = useAddServicesMutation();
  const [editServices] = useEditServicesMutation();
  const [getServicesById] = useGetServicesByIdMutation();

  const handleUploadComplete = (file: File) => {
    setImageUrl(file);
    setValue("image", file);
  };

  const fetchTestimonialById = async (id: string) => {
    try {
      const res = await getServicesById(id).unwrap();
      const editor = stripHtmlTags(res?.description);
      const data = { ...res, description: editor };
      reset(data);
      setImageUrl(res?.image);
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
      title: data?.title,
      category: data?.category,
      image: data?.image,
      description: data?.description,
      subTitle: data?.subTitle,
    };
    try {
      if (id) {
        await editServices({ serviceId: id, item: payload });
        toast({
          title: "Your data has been updated successfully!",
          ...TOAST_SUCCESS,
        });
        navigate("/services");
      } else {
        await addServices(data);
        toast({
          title: "Your form was submitted successfully!",
          ...TOAST_SUCCESS,
        });
        navigate("/services");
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
      <DText>{id ? "Edit Service" : "Add Service"}</DText>
      <Flex flexDir="column" w="100%" gap="20px" mt="20px">
        <Flex gap="20px" flexDir={{ base: "column", lg: "row" }}>
          <Flex flexDir="column" gap="12px" w={{ base: "100%", lg: "70%" }}>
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
              name="subTitle"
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
            <InputField
              name="category"
              label="Category"
              placeholder="Enter Category"
              register={register("category", {
                required: "Category is required",
              })}
              error={errors.category}
              borderColor="custom.black"
              borderRadius="10px"
              color="custom.black"
            />
            <Box w="100%">
              <CustomCKEditor
                name="description"
                control={control}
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

          {/* <Box w="100%">
              <BText>Image</BText>
              <ImageUpload
                onComplete={handleUploadComplete}
                imageUrl={imageUrl}
                min={412}
                max={412}
              />
              {imgErr && (
                <Box color="red.500" fontSize="14px">
                  Image is required
                </Box>
              )}
            </Box> */}

          <Box w="100%" maxW={{ base: "100%", xl: "35%" }}>
            <BText>Image</BText>
            <ImageUpload
              onComplete={handleUploadComplete}
              imageUrl={imageUrl}
              min={412}
              max={412}
              height="320px"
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

export default ServiceForm;
