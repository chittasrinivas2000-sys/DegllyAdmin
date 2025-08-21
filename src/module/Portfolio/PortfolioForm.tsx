import { useEffect, useState } from "react";
import { useForm, SubmitHandler, FieldError } from "react-hook-form";
import { Box, Flex, Icon, Text, useToast } from "@chakra-ui/react";
import CustomCKEditor from "../../components/form/CustomCKEditor";
import ImageUpload from "../../components/shared/ImageUpload";
import InputField from "../../components/form/InputField";
import PrimaryButton from "../../components/buttons/PrimaryButton";
import BText from "../../components/typography/BodyText";
import DText from "../../components/typography/DisplayText";
import { useNavigate, useParams } from "react-router-dom";
import {
  useAddPortfolioMutation,
  useEditPortfolioMutation,
  useGetPortfolioByIdMutation,
} from "../../store/dashboard/apiSlice";
import { TOAST_ERROR, TOAST_SUCCESS } from "../../config/toastSettings";
import ContentFileUpload from "../../features/ContentFileUpload";
import { IoImagesOutline } from "react-icons/io5";
import { getFileNameFromUrl, stripHtmlTags } from "../../config/commonHelper";
import { IoMdClose } from "react-icons/io";

interface FormValues {
  title: string;
  category: string;
  image: any;
  coverImage: any;
  description: string;
  techImages: string[];
  tech: string[];
}

const PortfolioForm = () => {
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
  const [selectedItems, setSelectedItems] = useState<any>([]);
  // const [selectedItems, setSelectedItems] = useState<any>(
  //   content?.length == "0" ? [] : initialContentData()
  // );
  const [technologies, setTechnologies] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState("");

  const toast = useToast();
  const navigate = useNavigate();
  const [getPortfolioById] = useGetPortfolioByIdMutation();
  const [addPortfolio] = useAddPortfolioMutation();
  const [editPortfolio] = useEditPortfolioMutation();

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
      const res = await getPortfolioById(id);
      setImageUrl(res?.data?.image);
      setCoverImageUrl(res?.data?.coverImage);
      setSelectedItems(res?.data?.techImages);
      setTechnologies(res?.data?.tech);
      const editor = stripHtmlTags(res?.data?.description);
      const data = { ...res?.data, description: editor };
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
    if (!coverImageUrl) {
      setCoverImgErr(true);
      console.log("Cover image is required");
      return;
    }
    setValue("techImages", selectedItems);
    setImgErr(false);
    setCoverImgErr(false);
    const payload = {
      title: data?.title,
      category: data?.category,
      image: data?.image,
      coverImage: data?.coverImage,
      description: data?.description,
      techImages: data?.techImages,
      tech: data?.tech,
    };
    try {
      if (id) {
        await editPortfolio({ portfolioId: id, item: payload });
        toast({
          title: "Your data has been updated successfully!",
          ...TOAST_SUCCESS,
        });
        navigate("/portfolio");
      } else {
        await addPortfolio(payload);
        toast({
          title: "Your form was submitted successfully!",
          ...TOAST_SUCCESS,
        });
        navigate("/portfolio");
      }
    } catch (error) {
      toast({
        title: "An error occurred while submitting the form.",
        ...TOAST_ERROR,
      });
    }
  };
  const onSelection = async (file: any) => {
    const newItems = [file];
    setSelectedItems((prevItems: any) => [...prevItems, ...newItems]);

    // if (type === "text" || type === "text_updated") {
    //   if (event.type === "blur") {
    //     const newItems = [
    //       {
    //         fieldType: "text",
    //         value: event.target.value,
    //         contentData: event.target.value,
    //       },
    //     ];

    //     if (index !== undefined) {
    //       setSelectedItems((prevItems: any) => {
    //         const updatedItems = [...prevItems];
    //         updatedItems[index] = newItems[0];
    //         return updatedItems;
    //       });
    //     } else {
    //       setSelectedItems((prevItems: any) => [...prevItems, ...newItems]);
    //     }
    //   }
    // }
  };

  const onRemoveItem = (index: number) => {
    setSelectedItems((prevItems: any) => {
      const newItems = [...prevItems];
      newItems?.splice(index, 1);
      return newItems;
    });
  };

  useEffect(() => {
    setValue("techImages", selectedItems);
  }, [selectedItems]);

  const handleAddTechnology = () => {
    if (inputValue?.trim() === "") return;

    const updatedTechnologies = [...technologies, inputValue.trim()];
    setTechnologies(updatedTechnologies);
    setValue("tech", updatedTechnologies, { shouldValidate: true });
    setInputValue("");
  };

  const handleRemoveTech = (index: number) => {
    const updatedTechnologies = technologies?.filter((_, i) => i !== index);
    setTechnologies(updatedTechnologies);
    setValue("tech", updatedTechnologies);
  };

  useEffect(() => {
    register("tech", {
      validate: (value) => {
        if (value.length === 0) return "At least one technology is required.";
        return true;
      },
    });
  }, [register]);

  return (
    <Box as="form" w="100%" p="20px" onSubmit={handleSubmit(onSubmit)}>
      <DText>{id ? "Edit Portfolio" : "Add Portfolio"}</DText>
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
                maxChar={4500}
                rules={{ required: "Description is required" }}
              />
              {errors?.description && (
                <Box color="red.500" fontSize="14px">
                  {errors?.description?.message}
                </Box>
              )}
            </Box>
            <Box w="100%">
              <Flex gap="10px" alignItems="end">
                <Box>
                  <InputField
                    name="Technology"
                    label="Use Technology"
                    placeholder="Enter Technology"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    error={errors.tech as FieldError}
                    borderColor="custom.black"
                    borderRadius="10px"
                    color="custom.black"
                  />
                </Box>
                <PrimaryButton
                  onClick={handleAddTechnology}
                  px="16px"
                  borderRadius="10px"
                  bg="custom.primary"
                  color="white"
                  _hover={{ bg: "custom.primary" }}
                >
                  Add
                </PrimaryButton>
              </Flex>

              <Box mt="10px">
                <Flex flexWrap="wrap" gap="8px">
                  {technologies?.map((tech, index) => (
                    <Flex
                      key={index}
                      bg="#5B5B5B"
                      w={"auto"}
                      p="8px"
                      gap={2}
                      borderRadius="8px"
                      color="white"
                      alignItems="center"
                      justifyContent="space-between"
                    >
                      <Box>{tech}</Box>
                      <Box
                        onClick={() => handleRemoveTech(index)}
                        cursor="pointer"
                      >
                        <IoMdClose />
                      </Box>
                    </Flex>
                  ))}
                </Flex>
              </Box>
            </Box>
            <Flex alignItems="start" gap="20px">
              <Box>
                <BText>Tech Images</BText>
                <ContentFileUpload
                  onComplete={(file: any) => onSelection(file)}
                  max={512}
                  min={512}
                  aspect={40 / 30}
                />
              </Box>
              <Flex flexDir="column">
                {selectedItems?.length > 0 &&
                  selectedItems?.map((item: any, index: any) => (
                    <Flex
                      key={index}
                      width="fit-content"
                      bg="#5B5B5B"
                      p="6px"
                      px="10px"
                      justifyContent="space-between"
                      borderRadius="12px"
                      my="5px"
                      gap="10px"
                      color="white"
                      align="center"
                      h="fit-content"
                    >
                      <Flex gap="15px" align="center">
                        <Icon as={IoImagesOutline} />
                        <Text key={index}>
                          {getFileNameFromUrl(item)}
                          {/* {initialContentData
                        ? getFileNameFromUrl(item?.contentData)
                        : item?.value?.name} */}
                        </Text>
                      </Flex>
                      <Icon
                        cursor="pointer"
                        as={IoMdClose}
                        onClick={() => onRemoveItem(index)}
                      />
                    </Flex>
                  ))}
              </Flex>
            </Flex>
          </Flex>
          <Flex
            flexDir={{ base: "row", lg: "column" }}
            w={{ base: "100%", lg: "40%" }}
            gap="20px"
          >
            <Box w="100%">
              <BText>Image</BText>
              <ImageUpload
                onComplete={(file) => handleUploadComplete(file, false)}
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
            <Box w="100%">
              <BText>Cover Image</BText>
              <ImageUpload
                onComplete={(file) => handleUploadComplete(file, true)}
                imageUrl={coverImageUrl}
                min={1123}
                max={443}
                aspect={1123 / 443}
                height="260px"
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

export default PortfolioForm;
