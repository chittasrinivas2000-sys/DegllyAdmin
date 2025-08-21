import {
  Button,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Text,
} from "@chakra-ui/react";

interface DeleteConfirmationProps {
  title: string;
  message: string;
  handleDelete: () => void;
  onClose: () => void;
  open: boolean;
}

const DeleteConfirmation = ({
  handleDelete,
  title,
  message,
  open,
  onClose,
}: DeleteConfirmationProps) => {
  return (
    <Modal
      closeOnOverlayClick={false}
      isOpen={open}
      onClose={onClose}
      isCentered
    >
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>{title}</ModalHeader>
        <ModalCloseButton />
        <ModalBody pb={6}>
          <Text>{message}</Text>
        </ModalBody>

        <ModalFooter>
          <Button mr={3} onClick={onClose}>
            No
          </Button>
          <Button onClick={handleDelete} colorScheme="red">
            Yes
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default DeleteConfirmation;
