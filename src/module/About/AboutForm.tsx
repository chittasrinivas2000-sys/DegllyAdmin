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
  useAddAboutMutation,
  useEditAboutMutation,
  useGetAboutByIdMutation,
} from "../../store/dashboard/apiSlice";
import { TOAST_ERROR, TOAST_SUCCESS } from "../../config/toastSettings";
import { stripHtmlTags } from "../../config/commonHelper";

interface FormValues {
  title: string;
  subTitle: string;
  image: any;
  description: string;
}

const AboutForm = () => {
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

  const [editAbout] = useEditAboutMutation();
  const [getAboutById] = useGetAboutByIdMutation();
  const [addAbout] = useAddAboutMutation();

  const toast = useToast();
  const navigate = useNavigate();

  const handleUploadComplete = (file: File) => {
    setImageUrl(file);
    setValue("image", file);
  };

  const fetchTestimonialById = async (id: string) => {
    try {
      const res = await getAboutById(id).unwrap();
      setImageUrl(res?.image);
      const editor = stripHtmlTags(res?.description);
      const data = { ...res, description: editor };
      reset(data);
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
      subTitle: data?.subTitle,
      image: data?.image,
      description: data?.description,
    };
    try {
      if (id) {
        await editAbout({ id, about: payload });
        toast({
          title: "Your data has been updated successfully!",
          ...TOAST_SUCCESS,
        });
        navigate("/about");
      } else {
        await addAbout(data);
        toast({
          title: "Your form was submitted successfully!",
          ...TOAST_SUCCESS,
        });
        navigate("/about");
      }
    } catch (error) {
      toast({
        title: "An error occurred while submitting the form.",
        ...TOAST_ERROR,
      });
    }
    setImgErr(false);
    console.log("Form Data:", data);
  };

  return (
    <Box as="form" w="100%" p="20px" onSubmit={handleSubmit(onSubmit)}>
      <DText>{id ? "Edit About" : "Add About"}</DText>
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
            <Box w="100%">
              <CustomCKEditor
                name="description"
                control={control}
                // maxChar={350}
                label="Description"
                rules={{ required: "Description is required" }}
              />
              {errors?.description && (
                <Box color="red.500" fontSize="sm">
                  {errors?.description?.message}
                </Box>
              )}
            </Box>
          </Flex>

          {/* <Box w="57%">
          <BText>Image</BText>
          <ImageUpload
            onComplete={handleUploadComplete}
            imageUrl={imageUrl}
            min={412}
            max={412}
          />
        </Box> */}

          <Box w="100%" maxW={{ base: "100%", xl: "35%" }}>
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

export default AboutForm;
