import {
  Box,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalOverlay,
} from "@chakra-ui/react";
import { useState } from "react";
import Cropper from "react-cropper";
import "cropperjs/dist/cropper.css";
import PrimaryButton from "../buttons/PrimaryButton";

interface ImageCropDialogProps {
  show: boolean;
  img: any;
  onClose: any;
  onAccept: any;
  min?: number;
  max?: number;
  aspect?: number;
  loading?: boolean;
}

const ImageCropDialog = ({
  show,
  img,
  onClose,
  onAccept,
  min,
  max,
  aspect,
  loading,
}: ImageCropDialogProps) => {
  const [cropper, setCropper] = useState<any>();

  const getCropData = () => {
    if (typeof cropper !== "undefined") {
      onAccept(cropper.getCroppedCanvas().toDataURL());
    }
  };
  const conditionalProps = () => {
    let props: any = {};
    if (min) props.minCropBoxHeight = min;
    if (max) props.minCropBoxWidth = max;
    if (aspect) props.aspectRatio = aspect;
    return props;
  };
  return (
    <Modal closeOnOverlayClick={false} isOpen={show} onClose={onClose}>
      <ModalOverlay />
      <ModalContent>
        <ModalBody pb={6}>
          <Cropper
            style={{ height: 400, width: "100%" }}
            initialAspectRatio={aspect ? aspect : 1 / 1}
            preview=".img-preview"
            src={img}
            viewMode={1}
            background={false}
            responsive={true}
            autoCropArea={1}
            checkOrientation={false}
            onInitialized={(instance) => {
              setCropper(instance);
            }}
            guides={true}
            {...conditionalProps()}
          />
        </ModalBody>

        <ModalFooter pt={0}>
          <PrimaryButton onClick={onClose} loading={loading}>
            Cancel
          </PrimaryButton>
          <Box w="10px"></Box>
          <PrimaryButton onClick={getCropData} loading={loading}>
            Done
          </PrimaryButton>
          <Box w="10px"></Box>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default ImageCropDialog;
