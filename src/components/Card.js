import { Heading, HStack, Image, Text, VStack } from "@chakra-ui/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import React from "react";

const Card = ({ title, description, imageSrc }) => {
  return (
    <HStack>
      <VStack w="full" h="full" bg="white" borderRadius="lg">
        <Image src={imageSrc} borderRadius="lg" boxSize="100%" alt={title} />
        <VStack p={5} spacing={4} align="start">
          <Heading size="md" color="black" zindex={1}>{title}</Heading>
          <Text color="gray" zindex={1}>{description}</Text>
          <Text color="black" zindex={1}>
            See more
            <FontAwesomeIcon icon={faArrowRight} size="1x" zindex={1} />
          </Text>
        </VStack>
      </VStack>
    </HStack>
  );
};

export default Card;
