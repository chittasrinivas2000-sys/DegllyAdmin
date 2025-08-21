import {
  Flex,
  Spinner,
  Image,
  Input,
  FormErrorMessage,
  Box,
} from "@chakra-ui/react";
import { ChangeEvent, useEffect, useRef, useState } from "react";
import ImageCropDialog from "./ImageCropDialog";
import { dataURLtoFile } from "../../utils/cropper";
import BText from "../typography/BodyText";
import { FieldError } from "react-hook-form";
import { useImageUploadMutation } from "../../store/dashboard/apiSlice";

interface FileUploadProps {
  onComplete?: (file: File) => void;
  imageUrl?: string;
  doNotCrop?: boolean;
  min?: number;
  max?: number;
  aspect?: number;
  height?: string | number;
  text?: string;
  error?: FieldError;
}

const imgBase = import.meta.env.VITE_IMAGE_BASE;

const ImageUpload = ({
  onComplete,
  imageUrl,
  doNotCrop = false,
  min,
  max = 5,
  aspect,
  height = "150px",
  text = "Upload Image",
  error,
}: FileUploadProps) => {
  const [file, setFile] = useState<File | null>(null);
  const [fileURL, setFileURL] = useState<string | undefined>(imageUrl);
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [cropperVisible, setCropperVisible] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (imageUrl) {
      setFileURL(imgBase + imageUrl);
    }
  }, [imageUrl]);

  const [imageUpload] = useImageUploadMutation();

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    setErrorMessage(null);
    if (!e.target.files) return;

    const selectedFile = e.target.files[0];
    const fileSizeMB = selectedFile.size / (1024 * 1024);

    if (fileSizeMB > max) {
      setErrorMessage(
        `File size exceeds ${max}MB. Please upload a smaller file.`
      );
      e.target.value = "";
      return;
    }

    if (!selectedFile.type.startsWith("image/")) {
      setErrorMessage("Invalid file type. Please upload an image.");
      e.target.value = "";
      return;
    }

    setFile(selectedFile);
    const reader = new FileReader();
    reader.onload = () => setFileURL(reader.result as string);
    reader.readAsDataURL(selectedFile);

    if (!doNotCrop) {
      setCropperVisible(true);
    } else {
      setIsUploading(true);
      uploadFile(selectedFile);
    }
  };

  const onCropComplete = async (canvas: any) => {
    try {
      const ext = file?.name.split(".").pop();
      const croppedFile = dataURLtoFile(canvas, `cropped.${ext}`);
      setIsUploading(true);
      setCropperVisible(false);
      uploadFile(croppedFile);
    } catch (error) {
      setErrorMessage("Failed to process the cropped image.");
    }
  };

  const uploadFile = async (fileToUpload: File) => {
    try {
      const formData = new FormData();
      formData.append("avatar", fileToUpload);

      const res = await imageUpload(formData).unwrap();
      if (res?.url) {
        setFileURL(imgBase + res?.url);
      }
      if (onComplete) {
        onComplete(res?.url);
      }
      setIsUploading(false);
    } catch (error) {
      setErrorMessage("Error uploading file. Please try again.");
      setIsUploading(false);
    }
  };

  return (
    <>
      <Flex
        direction="column"
        position="relative"
        borderColor="custom.blue"
        border="1px solid"
        borderRadius="20px"
        py="20px"
        justify="center"
        align="center"
        cursor="pointer"
        onClick={() => fileInputRef.current?.click()}
        style={{ height }}
        w="100%"
        _hover={{
          borderColor: "blue.400",
          boxShadow: "md",
        }}
      >
        {isUploading ? (
          <Spinner
            thickness="2px"
            speed="0.65s"
            emptyColor="white"
            color="custom.primary"
            boxSize="20px"
          />
        ) : (
          <Flex flexDir="column" gap="10px" alignItems="center" p="20px">
            {fileURL ? (
              <Image
                src={fileURL}
                alt="Uploaded Preview"
                boxSize={`${parseInt(height as string) - 20}px`}
                objectFit="cover"
                borderRadius="10px"
              />
            ) : (
              <>
                <Image
                  src="/upload.png"
                  alt="Upload"
                  boxSize="50px"
                  objectFit="contain"
                />
                <BText>{text}</BText>
              </>
            )}
          </Flex>
        )}
        <Input
          onChange={handleFileChange}
          type="file"
          accept="image/*"
          ref={fileInputRef}
          display="none"
        />
      </Flex>

      {cropperVisible && fileURL && (
        <ImageCropDialog
          onClose={() => setCropperVisible(false)}
          img={fileURL}
          onAccept={onCropComplete}
          min={min}
          max={max}
          aspect={aspect}
          show={cropperVisible}
          loading={isUploading}
        />
      )}

      {(error || errorMessage) && (
        <Box mt="5px" textAlign="left">
          <FormErrorMessage fontSize="14px">
            {error?.message || errorMessage}
          </FormErrorMessage>
        </Box>
      )}
    </>
  );
};

export default ImageUpload;
