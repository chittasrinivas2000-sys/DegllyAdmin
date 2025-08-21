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
  useAddBlogMutation,
  useEditBlogMutation,
  useGetBlogByIdMutation,
} from "../../store/dashboard/apiSlice";
import { stripHtmlTags } from "../../config/commonHelper";

interface FormValues {
  title: string;
  category: string;
  image: any;
  coverImage: any;
  description: string;
}

const BlogForm = () => {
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
  const [coverImageUrl, setCoverImageUrl] = useState<any>();
  const [coverImgErr, setCoverImgErr] = useState(false);
  const toast = useToast();
  const navigate = useNavigate();

  const [getBlogById] = useGetBlogByIdMutation();
  const [addBlog] = useAddBlogMutation();
  const [editBlog] = useEditBlogMutation();

  const handleUploadComplete = (file: File, isCoverImage = false) => {
    if (isCoverImage) {
      setCoverImageUrl(file);
      setValue("coverImage", file);
    } else {
      setImageUrl(file);
      setValue("image", file);
    }
  };

  const fetchTestimonialById = async (id: string) => {
    try {
      const res = await getBlogById(id);
      const editor = stripHtmlTags(res?.data?.description);
      const data = { ...res?.data, description: editor };
      reset(data);
      // reset(res?.data);
      setCoverImageUrl(res?.data?.coverImage);
      setImageUrl(res?.data.image);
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
    setCoverImgErr(false);
    const payload = {
      title: data?.title,
      category: data?.category,
      image: data?.image,
      coverImage: data?.coverImage,
      description: data?.description,
    };
    try {
      if (id) {
        try {
          await editBlog({ blogId: id, item: payload });
          toast({
            title: "Your data has been updated successfully!",
            ...TOAST_SUCCESS,
          });
          navigate("/blogs");
        } catch (error) {
          toast({
            title: "An error occurred while updating the data.",
            ...TOAST_ERROR,
          });
        }
      } else {
        await addBlog(data);
        toast({
          title: "Your form was submitted successfully!",
          ...TOAST_SUCCESS,
        });
        navigate("/blogs");
      }
    } catch (error) {
      toast({
        title: "An error occurred while submitting the form.",
        ...TOAST_ERROR,
      });
    }
    setImgErr(false);
  };

  return (
    <Box as="form" w="100%" p="20px" onSubmit={handleSubmit(onSubmit)}>
      <DText>{id ? "Edit Blog" : "Add Blog"}</DText>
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
                maxChar={6000}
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
          <Flex
            flexDir={{ base: "row", lg: "column" }}
            w={{ base: "100%", lg: "35%" }}
            gap="20px"
          >
            <Box w="100%">
              <BText>Image</BText>
              <ImageUpload
                onComplete={(file) => handleUploadComplete(file, false)}
                imageUrl={imageUrl}
                min={412}
                max={412}
                height="240px"
              />
              {imgErr && (
                <Box color="red.500" fontSize="14px">
                  Image is required
                </Box>
              )}
            </Box>
            <Box w="100%">
              <BText>Cover Image</BText>
              <ImageUpload
                onComplete={(file) => handleUploadComplete(file, true)}
                imageUrl={coverImageUrl}
                min={1123}
                max={443}
                aspect={1123 / 443}
                height="240px"
              />
              {coverImgErr && (
                <Box color="red.500" fontSize="14px">
                  Cover image is required
                </Box>
              )}
            </Box>
          </Flex>
        </Flex>
      </Flex>

      <Flex justifyContent="end" mt="25px">
        <PrimaryButton type="submit">Submit</PrimaryButton>
      </Flex>
    </Box>
  );
};

export default BlogForm;
