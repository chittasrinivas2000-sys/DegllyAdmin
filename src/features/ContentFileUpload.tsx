import {
  Box,
  Button,
  Flex,
  Image,
  Icon,
  Spinner,
  Input,
} from "@chakra-ui/react";
import { ChangeEvent, useEffect, useRef, useState } from "react";
import { MdDeleteOutline } from "react-icons/md";
import { dataURLtoFile } from "../utils/cropper";
import ImageCropDialog from "../components/shared/ImageCropDialog";
import { useImageUploadMutation } from "../store/dashboard/apiSlice";
import BText from "../components/typography/BodyText";

interface FileUploadProps {
  onComplete?: any;
  imageUrl?: any;
  doNotCrop?: boolean;
  min?: number;
  max?: number;
  aspect?: number;
  text?: string;
  borderRadious?: any;
}

const imgBase = import.meta.env.VITE_IMAGE_BASE;

const ContentFileUpload = ({
  onComplete,
  imageUrl,
  doNotCrop,
  min,
  max = 5,
  aspect,
  text = "Upload Image",
  borderRadious,
}: FileUploadProps) => {
  const [file, setFile] = useState<File | null>(null);
  const [fileURL, setFileURL] = useState<string | undefined>(imageUrl);
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [cropperVisible, setCropperVisible] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (imageUrl) {
      setFileURL(imgBase + imageUrl);
    }
  }, [imageUrl]);

  const [imageUpload] = useImageUploadMutation();

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;

    const selectedFile = e.target.files[0];
    const fileSizeMB = selectedFile.size / (1024 * 1024);

    if (fileSizeMB > max) {
      e.target.value = "";
      return;
    }

    if (!selectedFile.type.startsWith("image/")) {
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
    } catch (error) { }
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
      setIsUploading(false);
    }
  };

  const onImageDelete = () => {
    onComplete({ status: false });
  };

  return (
    <>
      {!imageUrl && (
        <Flex
          direction="column"
          position="relative"
          borderColor="custom.blue"
          border="1px solid"
          borderRadius={borderRadious || "20px"}
          py="20px"
          justify="center"
          w="200px"
          align="center"
          cursor="pointer"
          onClick={() => fileInputRef.current?.click()}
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
              <Image
                src="/upload.png"
                alt="Upload"
                boxSize="50px"
                objectFit="contain"
              />
              <BText>{text}</BText>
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
      )}

      {imageUrl && (
        <Box position="relative">
          <Image
            src={imageUrl}
            boxSize="100%"
            objectFit="cover"
            borderRadius="md"
          ></Image>
          <Button
            onClick={onImageDelete}
            position="absolute"
            top="1"
            right="1"
            size="sm"
            colorScheme="red"
            px="0px"
          >
            <Icon as={MdDeleteOutline} />
          </Button>
        </Box>
      )}

      <ImageCropDialog
        onClose={() => {
          setCropperVisible(false);
        }}
        img={fileURL}
        onAccept={onCropComplete}
        min={min}
        max={max}
        aspect={aspect}
        show={cropperVisible}
        loading={isUploading}
      ></ImageCropDialog>
    </>
  );
};

export default ContentFileUpload;
