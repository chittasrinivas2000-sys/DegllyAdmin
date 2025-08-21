import { Box, Button, Flex, Icon, useToast } from "@chakra-ui/react";
import { RiDeleteBin5Line, RiEdit2Line } from "react-icons/ri";
import { DataTableAction } from "../../types/datatable";

import { useState } from "react";
import { TOAST_ERROR, TOAST_SUCCESS } from "../../config/toastSettings";
import { useNavigate } from "react-router-dom";
import DeleteConfirmation from "../dialog/DeleteConfirmation";
import {
  useDeleteAboutMutation,
  useDeleteBlogMutation,
  useDeleteFaqsMutation,
  useDeletePortfolioMutation,
  useDeleteServicesMutation,
  useDeleteTeamsMutation,
  useDeleteTestimonialMutation,
  useDeleteWeHelpMutation,
} from "../../store/dashboard/apiSlice";

interface TableActionsProp {
  actions?: DataTableAction[];
  value?: any;
  id?: string;
  currentPage?: number;
}

const TableActions = ({ actions, id }: TableActionsProp) => {
  const toast = useToast();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const [deleteAbout] = useDeleteAboutMutation();
  const [deleteTestimonial] = useDeleteTestimonialMutation();
  const [deletePortfolio] = useDeletePortfolioMutation();
  const [deleteBlog] = useDeleteBlogMutation();
  const [deleteServices] = useDeleteServicesMutation();
  const [deleteFaqs] = useDeleteFaqsMutation();
  const [deleteTeams] = useDeleteTeamsMutation();
  const [deleteWeHelp] = useDeleteWeHelpMutation();

  const onDelete = async () => {
    setOpen(true);
  };

  const handleDelete = async () => {
    try {
      await deleteTestimonial(id).unwrap();
      toast({
        ...TOAST_SUCCESS,
        title: "Testimonial deleted successfully!",
      });
      setOpen(false);
    } catch (error) {
      toast({
        ...TOAST_ERROR,
        title: "Testimonial delete failed",
        description: "Failed to delete the Testimonial, try again.",
      });
    }
  };

  const handleDelete1 = async () => {
    try {
      await deleteAbout(id).unwrap();
      toast({
        ...TOAST_SUCCESS,
        title: "About deleted",
      });
      setOpen(false);
    } catch (err) {
      toast({
        ...TOAST_ERROR,
        title: "About delete failed",
        description: "Failed to delete the About, try again.",
      });
    }
  };

  const handleDelete2 = async () => {
    try {
      await deletePortfolio(id).unwrap();
      toast({
        ...TOAST_SUCCESS,
        title: "Portfolio deleted",
      });
      setOpen(false);
    } catch (err) {
      toast({
        ...TOAST_ERROR,
        title: "Portfolio delete failed",
        description: "Failed to delete the Portfolio, try again.",
      });
    }
  };
  const handleDelete3 = async () => {
    try {
      await deleteBlog(id).unwrap();
      toast({
        ...TOAST_SUCCESS,
        title: "Blog deleted",
      });
      setOpen(false);
    } catch (err) {
      toast({
        ...TOAST_ERROR,
        title: "Blog delete failed",
        description: "Failed to delete the Blog, try again.",
      });
    }
  };
  const handleDelete4 = async () => {
    try {
      await deleteServices(id).unwrap();
      toast({
        ...TOAST_SUCCESS,
        title: "Services deleted",
      });
      setOpen(false);
    } catch (err) {
      toast({
        ...TOAST_ERROR,
        title: "Services deleted failed",
        description: "Failed to delete the Services, try again.",
      });
    }
  };

  const deleteFaq = async () => {
    try {
      await deleteFaqs(id).unwrap();
      toast({
        ...TOAST_SUCCESS,
        title: "Faq deleted",
      });
      setOpen(false);
    } catch (error) {
      toast({
        ...TOAST_ERROR,
        title: "Faq delete failed",
        description: "Failed to delete the Faq, try again.",
      });
    }
  };

  const deleteTeam = async () => {
    try {
      await deleteTeams(id).unwrap();
      toast({
        ...TOAST_SUCCESS,
        title: "Team deleted",
      });
      setOpen(false);
    } catch (error) {
      toast({
        ...TOAST_ERROR,
        title: "Team delete failed",
        description: "Failed to delete the Team, try again.",
      });
    }
  };

  const deleteWehelp = async () => {
    try {
      await deleteWeHelp(id).unwrap();
      toast({
        ...TOAST_SUCCESS,
        title: "WeHelp deleted",
      });
      setOpen(false);
    } catch (error) {
      toast({
        ...TOAST_ERROR,
        title: "WeHelp delete failed",
        description: "Failed to delete the WeHelp, try again.",
      });
    }
  };

  const onEdit = () => {
    navigate(`edit/${id}`);
  };
  return (
    <Flex justify="flex-end" gap="5px">
      {actions?.map((action, i) => (
        <Box key={i}>
          {action === "delete" && (
            <>
              <Button onClick={onDelete} colorScheme="red">
                <Icon as={RiDeleteBin5Line} />
              </Button>
              <DeleteConfirmation
                open={open}
                handleDelete={handleDelete}
                title="Are you sure?"
                message="Are you sure you want to delete this Testimonial?"
                onClose={() => setOpen(false)}
              />
            </>
          )}
          {action === "edit" && (
            <Button onClick={onEdit} key={i} colorScheme="green">
              <Icon as={RiEdit2Line} />
            </Button>
          )}
          {action === "deleteabout" && (
            <>
              <Button onClick={onDelete} colorScheme="red">
                <Icon as={RiDeleteBin5Line} />
              </Button>
              <DeleteConfirmation
                open={open}
                handleDelete={handleDelete1}
                title="Are you sure?"
                message="Are you sure you want to delete this About?"
                onClose={() => setOpen(false)}
              />
            </>
          )}
          {action === "deleteteams" && (
            <>
              <Button onClick={onDelete} colorScheme="red">
                <Icon as={RiDeleteBin5Line} />
              </Button>
              <DeleteConfirmation
                open={open}
                handleDelete={deleteTeam}
                title="Are you sure?"
                message="Are you sure you want to delete this Team?"
                onClose={() => setOpen(false)}
              />
            </>
          )}
          {action === "deleteportfolio" && (
            <>
              <Button onClick={onDelete} colorScheme="red">
                <Icon as={RiDeleteBin5Line} />
              </Button>
              <DeleteConfirmation
                open={open}
                handleDelete={handleDelete2}
                title="Are you sure?"
                message="Are you sure you want to delete this Portfolio?"
                onClose={() => setOpen(false)}
              />
            </>
          )}
          {action === "deletefaq" && (
            <>
              <Button onClick={onDelete} colorScheme="red">
                <Icon as={RiDeleteBin5Line} />
              </Button>
              <DeleteConfirmation
                open={open}
                handleDelete={deleteFaq}
                title="Are you sure?"
                message="Are you sure you want to delete this Faq?"
                onClose={() => setOpen(false)}
              />
            </>
          )}
          {action === "deletewehelp" && (
            <>
              <Button onClick={onDelete} colorScheme="red">
                <Icon as={RiDeleteBin5Line} />
              </Button>
              <DeleteConfirmation
                open={open}
                handleDelete={deleteWehelp}
                title="Are you sure?"
                message="Are you sure you want to delete this WeHelp?"
                onClose={() => setOpen(false)}
              />
            </>
          )}

          {action === "deleteblog" && (
            <>
              <Button onClick={onDelete} colorScheme="red">
                <Icon as={RiDeleteBin5Line} />
              </Button>
              <DeleteConfirmation
                open={open}
                handleDelete={handleDelete3}
                title="Are you sure?"
                message="Are you sure you want to delete this Blog?"
                onClose={() => setOpen(false)}
              />
            </>
          )}
          {action === "deleteservices" && (
            <>
              <Button onClick={onDelete} colorScheme="red">
                <Icon as={RiDeleteBin5Line} />
              </Button>
              <DeleteConfirmation
                open={open}
                handleDelete={handleDelete4}
                title="Are you sure?"
                message="Are you sure you want to delete this Service?"
                onClose={() => setOpen(false)}
              />
            </>
          )}
        </Box>
      ))}
    </Flex>
  );
};

export default TableActions;
