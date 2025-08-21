import { Card, CardBody, CardFooter } from "@chakra-ui/react";

interface DatacardProps {
  body: any;
  footer?: any;
}

const Datacard = ({ body, footer }: DatacardProps) => {
  return (
    <Card>
      <CardBody py="0px" px="20px">
        {body}
      </CardBody>
      <CardFooter display="flex" justifyContent="center">
        {footer}
      </CardFooter>
    </Card>
  );
};

export default Datacard;
