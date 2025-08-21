import { Box, Button, Flex, Image, Icon } from "@chakra-ui/react";
import { ChangeEvent, useState } from "react";
import { MdDeleteOutline } from "react-icons/md";
import UploadIcon from "../../../assets/upload.svg";
import { mediaService } from "../../services/media.service";
import { dataURLtoFile } from "../../utils/cropper";
import ImageCropDialog from "./ImageCropDialog";

interface FileUploadProps {
  onComplete?: any;
  imageUrl?: any;
  doNotCrop?: boolean;
}

const FileUpload = ({
  onComplete,
  imageUrl,
  doNotCrop = true,
}: FileUploadProps) => {
  const [file, setFile] = useState<File>();
  const [fileURL, setFileURL] = useState<File>();
  const [cropperVisible, setCropperVisible] = useState<boolean>(false);
  const [img, _setImg] = useState<any>();

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    console.log(e.target.value);
    if (!e.target.files) {
      return;
    }
    setFile(e.target.files[0]);

    const reader = new FileReader();
    reader.onload = () => {
      setFileURL(reader.result as any);
    };
    reader.readAsDataURL(e.target.files[0]);
    if (doNotCrop) {
      try {
        const response = await mediaService.upload(e.target.files[0]);
        console.log("sr====res", response?.data?.url);
        onComplete({ status: true, url: response.data?.url });
      } catch (error) {
        onComplete({ status: false });
      }
    } else {
      setCropperVisible(true);
    }
  };

  const onCropComplete = async (canvas: any) => {
    const ext = file?.name.split(".").pop();
    let fileToUpload = dataURLtoFile(canvas, `cropped.${ext}`);

    try {
      const response = await mediaService.upload(fileToUpload);
      onComplete({ status: true, url: response.data?.image });
    } catch (error) {
      onComplete({ status: false });
    }

    setCropperVisible(false);
  };

  const onImageDelete = () => {
    onComplete({ status: false });
  };

  return (
    <>
      {!img && !imageUrl && (
        <Flex
          direction="column"
          position="relative"
          backgroundColor="gray.100"
          borderColor="blue.400"
          borderStyle="dashed"
          borderWidth="2px"
          borderRadius="md"
          paddingX="10px"
          paddingY="20px"
          justify="center"
          align="center"
        >
          <Image height="60px" width="60px" src={UploadIcon}></Image>
          <Button colorScheme="blue">Choose file to upload</Button>
          <input
            onChange={handleFileChange}
            className="file-selector"
            accept="image/*"
            type="file"
          />
        </Flex>
      )}

      {(img || imageUrl) && (
        <Box position="relative">
          <Image
            // src={
            //   img
            //     ? `${config.api.imageBase}${img}`
            //     : `${config.api.imageBase}${imageUrl}`
            // }
            src={imageUrl}
            boxSize="100%"
            objectFit="cover"
          ></Image>
          <Button
            onClick={onImageDelete}
            position="absolute"
            top="2"
            right="2"
            colorScheme="red"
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
        show={cropperVisible}
      ></ImageCropDialog>
    </>
  );
};

export default FileUpload;
