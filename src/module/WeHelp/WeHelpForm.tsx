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
  useAddWeHelpMutation,
  useEditWeHelpMutation,
  useGetServicesCategoriesQuery,
  useGetWeHelpByIdMutation,
} from "../../store/dashboard/apiSlice";
import { TOAST_ERROR, TOAST_SUCCESS } from "../../config/toastSettings";
import SelectField from "../../components/form/SelectField";

interface FormValues {
  name: string;
  image: any;
  serviceCategory: string;
}

const WeHelpForm = () => {
  const { id } = useParams<{ id: string }>();
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    watch,
    formState: { errors },
  } = useForm<FormValues>();
  const [imageUrl, setImageUrl] = useState<any>();
  const [imgErr, setImgErr] = useState(false);

  const navigate = useNavigate();
  const toast = useToast();

  const [addWeHelp] = useAddWeHelpMutation();
  const [getWeHelpById] = useGetWeHelpByIdMutation();
  const [editWeHelp] = useEditWeHelpMutation();

  const handleUploadComplete = (file: File) => {
    setImageUrl(file);
    setValue("image", file);
  };

  const { data: category } = useGetServicesCategoriesQuery();

  const fetchTestimonialById = async (id: string) => {
    try {
      const res = await getWeHelpById(id).unwrap();
      reset(res);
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
      return;
    }
    setImgErr(false);
    const payload = {
      name: data?.name,
      image: data?.image,
      serviceCategory: data?.serviceCategory,
    };
    try {
      if (id) {
        await editWeHelp({ partnerId: id, item: payload });
        toast({
          title: "Data Updated",
          description: "Your data has been updated successfully!",
          ...TOAST_SUCCESS,
        });
        navigate("/we-help");
      } else {
        await addWeHelp(data);
        toast({
          title: "Your form was submitted successfully!",
          ...TOAST_SUCCESS,
        });
        navigate("/we-help");
      }
    } catch (error) {
      toast({
        title: "An error occurred while submitting the form.",
        ...TOAST_ERROR,
      });
    }
  };

  const options = category?.map((op: any) => ({
    value: op,
    label: op,
  }));

  const serviceCategory = watch("serviceCategory");

  return (
    <Box as="form" w="100%" p="20px" onSubmit={handleSubmit(onSubmit)}>
      <DText>{id ? "Edit WeHelp" : "Add WeHelp"}</DText>
      <Flex flexDir="column" w="100%" gap="20px" mt="20px">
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
        <SelectField
          placeholder="Select category"
          label="Category"
          options={options}
          value={serviceCategory || ""}
          onChange={(value) =>
            setValue("serviceCategory", value, { shouldValidate: true })
          }
          error={errors.serviceCategory?.message}
          register={register("serviceCategory", {
            required: "Category is required",
          })}
        />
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

      <Flex justifyContent="end" mt="25px">
        <PrimaryButton type="submit">Submit</PrimaryButton>
      </Flex>
    </Box>
  );
};

export default WeHelpForm;
