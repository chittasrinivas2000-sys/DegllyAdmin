import {
  Box,
  Button,
  Card,
  CardBody,
  Divider,
  Flex,
  Grid,
  GridItem,
  Icon,
  IconButton,
  Text,
  useOutsideClick,
} from "@chakra-ui/react";
import { useEffect, useRef, useState } from "react";
import { DAYS, MONTHS, _getFirstDayOfMonth } from "./DatePickerFunction";
import { IoArrowBack, IoArrowForward } from "react-icons/io5";
import { BiChevronDown } from "react-icons/bi";

type Props = {
  placeholder: string;
  text: string;
  onDateChange: (start: any, end: any) => void;
  onToggleView: () => void;
  isOpen: boolean;
  isDisabled?: boolean;
};

const CalendarDayButton = {
  variant: "ghost",
  borderRadius: "full",
  fontWeight: "400",
  size: "sm",
  w: "30px",
  h: "30px",
  fontSize: "14px",
  p: 0,
  mx: "auto",
  display: "block",
  textAlign: "center" as const,
};

const DateRangePicker = ({
  placeholder,
  text,
  onDateChange,
  onToggleView,
  isOpen,
  isDisabled,
}: Props) => {
  const today = new Date();

  const [startDate, setStartDate] = useState<any>();
  const [endDate, setEndDate] = useState<any>();

  const ref = useRef<any>();
  useOutsideClick({
    ref: ref,
    handler: () => {
      if (isOpen) {
        onToggleView();
      }
    },
  });

  const [calendarData, setCalendarData] = useState({
    firstDayOfWeek: 0,
    daysInMonth: 0,
  });

  const [visibleMonth, setVisibleMonth] = useState({
    month: today.getMonth() + 1,
    year: today.getFullYear(),
  });

  useEffect(() => {
    setCalendarData(_getFirstDayOfMonth(visibleMonth.month, visibleMonth.year));
  }, [visibleMonth]);

  const prevMonth = () => {
    const tempData = {
      month: visibleMonth.month === 1 ? 12 : visibleMonth.month - 1,
      year:
        visibleMonth.month === 1 ? visibleMonth.year - 1 : visibleMonth.year,
    };
    setVisibleMonth(tempData);
  };

  const nextMonth = () => {
    const tempData = {
      month: visibleMonth.month === 12 ? 1 : visibleMonth.month + 1,
      year:
        visibleMonth.month === 12 ? visibleMonth.year + 1 : visibleMonth.year,
    };
    setVisibleMonth(tempData);
  };

  const dateClicked = (year: number, month: number, day: number) => {
    if (startDate && endDate) {
      setStartDate({ year, month, day });
      setEndDate(null);
    } else if (startDate) {
      if (
        new Date(year, month, day) >=
        new Date(startDate.year, startDate.month, startDate.day)
      ) {
        setEndDate({ year, month, day });
        onDateChange(startDate, { year, month, day });
        onToggleView();
      } else {
        setStartDate({ year, month, day });
        setEndDate(null);
      }
    } else {
      setStartDate({ year, month, day });
    }
  };

  return (
    <Box pos="relative">
      <Button
        justifyContent="flex-start"
        w="100%"
        px="30px"
        py="8px"
        border="1px solid #D9D9D9"
        borderRadius="10px"
        fontWeight="400"
        color="#777777"
        onClick={onToggleView}
        bg="white"
        size="medium"
        width="auto"
        isDisabled={isDisabled}
      >
        <Text>{text ? text : placeholder}</Text>
        <Icon as={BiChevronDown} boxSize="24px" />
      </Button>
      {isOpen && (
        <Box
          ref={ref}
          pos="absolute"
          maxW="95vw"
          w="400px"
          right="0"
          zIndex="100"
        >
          <Card mt="20px" borderRadius="32px">
            <CardBody>
              <Flex justify="space-between" align="center">
                <Text textAlign="center" fontWeight="600">
                  {MONTHS[visibleMonth.month - 1]} {visibleMonth.year}
                </Text>
                <Flex justify="end">
                  <IconButton
                    onClick={prevMonth}
                    variant="ghost"
                    aria-label="Previous month"
                    icon={<Icon as={IoArrowBack} />}
                  />
                  <IconButton
                    onClick={nextMonth}
                    variant="ghost"
                    aria-label="Next month"
                    icon={<Icon as={IoArrowForward} />}
                  />
                </Flex>
              </Flex>

              <Divider my="10px" />

              <Grid templateColumns="repeat(7, 1fr)" gap={2}>
                {DAYS.map((day, i) => (
                  <GridItem key={i}>
                    <Text fontSize="14px" textAlign="center" fontWeight="600">
                      {day}
                    </Text>
                  </GridItem>
                ))}

                {Array(calendarData.firstDayOfWeek)
                  .fill(0)
                  .map((_v, i) => (
                    <GridItem key={`${i}-e`}>&nbsp;</GridItem>
                  ))}

                {Array(calendarData.daysInMonth)
                  .fill(0)
                  .map((_v, i) => {
                    const dayNumber = i + 1;
                    const isSelected =
                      (startDate &&
                        startDate.year === visibleMonth.year &&
                        startDate.month === visibleMonth.month - 1 &&
                        startDate.day === dayNumber) ||
                      (endDate &&
                        endDate.year === visibleMonth.year &&
                        endDate.month === visibleMonth.month - 1 &&
                        endDate.day === dayNumber);
                    return (
                      <GridItem key={`${i}-v`}>
                        <Button
                          _hover={{
                            bg: "brand.secondary",
                          }}
                          bg={isSelected ? "blue.300" : ""}
                          onClick={() =>
                            dateClicked(
                              visibleMonth.year,
                              visibleMonth.month - 1,
                              dayNumber
                            )
                          }
                          isDisabled={
                            new Date(
                              visibleMonth.year,
                              visibleMonth.month - 1,
                              dayNumber
                            ) > today
                          }
                          {...CalendarDayButton}
                        >
                          {dayNumber}
                        </Button>
                      </GridItem>
                    );
                  })}
              </Grid>
            </CardBody>
          </Card>
        </Box>
      )}
    </Box>
  );
};

export default DateRangePicker;
