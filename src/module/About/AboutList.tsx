import { TBodyProps } from "../../types/datatable";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Flex } from "@chakra-ui/react";
import Datacard from "../../components/table/DataCard";
import Datatable from "../../components/table/DataTable";
import DText from "../../components/typography/DisplayText";
import PrimaryButton from "../../components/buttons/PrimaryButton";
import Pagination from "../../components/table/Pagination";
import { useGetAboutQuery } from "../../store/dashboard/apiSlice";

const AboutList = () => {
  const tbody: TBodyProps[] = [
    {
      key: "image",
      name: "Image",
      type: "image",
    },
    {
      key: "title",
      name: "Title",
      type: "default",
    },
    {
      key: "subTitle",
      name: "SubTitle",
      type: "default",
    },
    {
      key: "description",
      name: "Description",
      type: "description",
    },
    {
      key: "actions",
      name: "Actions",
      type: "actions",
      actions: ["edit", "deleteabout"],
      isNumeric: true,
    },
  ];

  const [currentOffset, setCurrentOffset] = useState(0);
  const navigate = useNavigate();

  const { data: response } = useGetAboutQuery({
    page: currentOffset + 1,
  });



  const transformedResults =
    response?.results?.map((item: any) => ({
      ...item,
      image: item?.image,
    })) || [];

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
          About List
        </DText>
        {data?.results?.length === 0 && (
          <PrimaryButton onClick={() => navigate("/about/add")} w="150px">
            Add About
          </PrimaryButton>
        )}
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
export default AboutList;
