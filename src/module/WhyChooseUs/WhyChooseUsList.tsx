import { TBodyProps } from "../../types/datatable";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Flex } from "@chakra-ui/react";
import Datacard from "../../components/table/DataCard";
import Datatable from "../../components/table/DataTable";
import DText from "../../components/typography/DisplayText";
import PrimaryButton from "../../components/buttons/PrimaryButton";
import Pagination from "../../components/table/Pagination";
import { useGetWhyChooseUsListQuery } from "../../store/dashboard/apiSlice";

const WhyChooseUsList = () => {
  const tbody: TBodyProps[] = [
    {
      key: "work",
      name: "Featured Work",
      type: "default",
    },
    {
      key: "projects",
      name: "Projects",
      type: "default",
    },
    {
      key: "clients",
      name: "Happy Clients",
      type: "default",
    },
    {
      key: "experience",
      name: "Experience",
      type: "default",
    },
    {
      key: "actions",
      name: "Edit",
      type: "actions",
      actions: ["edit"],
      isNumeric: true,
    },
  ];

  const [currentOffset, setCurrentOffset] = useState(0);
  const navigate = useNavigate();

  const { data: response } = useGetWhyChooseUsListQuery({
    page: currentOffset + 1,
    limit: 10,
  });

  const transformedResults = response
    ? [
        {
          work: response?.work,
          projects: response?.projects,
          clients: response?.clients,
          experience: response?.experience,
          id: response?.id,
        },
      ]
    : [];

  const data = {
    results: transformedResults,
    page: response?.page || 1,
    limit: response?.limit || 10,
    totalPages: response?.totalPages || 1,
    totalResults: response?.totalResults || 0,
  };

  useEffect(() => {
    const maxOffset = Math.floor((response?.totalResults - 1) / 10);
    if (currentOffset > maxOffset) {
      setCurrentOffset(maxOffset);
    }

    if (response?.totalResults <= currentOffset * 10) {
      setCurrentOffset(Math.max(currentOffset - 1, 0));
    }
  }, [response, currentOffset]);

  const handlePageChange = (page: number) => {
    setCurrentOffset(page - 1);
  };

  const cardBody = <Datatable tbody={tbody} data={data} thead={tbody} />;
  const cardFooter = (
    <Pagination
      totalPages={data?.totalPages}
      currentPage={currentOffset + 1}
      onPageChange={handlePageChange}
    />
  );
  return (
    <Box paddingX="24px" py="20px">
      <Flex align="center" justify="space-between" mb="30px">
        <DText color="custom.primary" fontSize="36px">
          WhyChooseUs List
        </DText>
        <PrimaryButton onClick={() => navigate("/why-choose-us/add")} w="170px">
          Add WhyChooseUs
        </PrimaryButton>
      </Flex>
      {/* <Flex mb="15px">
        <CustomSearch
          onChange={(e: any) => {
            setQuery(e.target.value);
            setCurrentOffset(0);
          }}
          value={query}
        />
      </Flex> */}
      <Datacard body={cardBody} footer={cardFooter}></Datacard>
    </Box>
  );
};
export default WhyChooseUsList;
