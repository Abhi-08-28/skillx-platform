"use client";

import {
  Avatar,
  Box,
  Button,
  Container,
  Flex,
  Heading,
  Stack,
  Text,
  Tag,
  Icon,
  Divider,
  SimpleGrid,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  useBreakpointValue,
  useToast,
} from "@chakra-ui/react";
import { FaRupeeSign, FaGem, FaStar } from "react-icons/fa";
import { motion } from "framer-motion";
import { useState } from "react";

// Motion wrapper
const MotionBox = motion(Box);
const SectionWrapper = ({ children }: { children: React.ReactNode }) => (
  <MotionBox
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    mb={8}
  >
    {children}
  </MotionBox>
);

export default function ProfilePage() {
  const toast = useToast();
  const isMobile = useBreakpointValue({ base: true, md: false });

  const [user, setUser] = useState({
    name: "Abhishek Garje",
    username: "abhi_garje",
    email: "abhi@gmail.com",
    phone: "9483833333",
    bio: "Fullstack Developer | Love building platforms | Always Learning 🚀",
    photoUrl: "https://i.pravatar.cc/150?img=7",
    skillsHave: ["Java", "React", "Spring Boot"],
    skillsWant: ["DevOps", "UI/UX", "AI/ML"],
    rating: 4.7,
    reviews: [
      {
        name: "Ravi Singh",
        comment: "Great mentor, very helpful!",
        rating: 5,
      },
      {
        name: "Priya Deshmukh",
        comment: "Explains clearly, would recommend.",
        rating: 4.5,
      },
    ],
    credits: 120,
    earnings: 450,
  });

  const handleRedeem = () => {
    toast({
      title: "Credits Redeemed",
      description: "You've redeemed your credits successfully.",
      status: "success",
      duration: 3000,
      isClosable: true,
    });
  };

  const handleWithdraw = () => {
    toast({
      title: "Withdrawal Initiated",
      description: "Earnings are being processed.",
      status: "info",
      duration: 3000,
      isClosable: true,
    });
  };

  return (
    <Container maxW="container.lg" py={6}>
      {/* Banner with profile inside */}
     {/* Pink Profile Banner */}
<Box
  bg="gray.500"
  borderRadius="xl"
  py={10}
  px={{ base: 4, md: 10 }}
  color="white"
  shadow="lg"
>
  <Flex
    direction={{ base: "column", md: "row" }}
    align={{ base: "center", md: "flex-start" }}
    gap={6}
  >
    <Avatar
      size={{ base: "xl", md: "2xl" }}
      name={user.name}
      src={user.photoUrl}
      border="4px solid white"
      shadow="md"
    />

    <Box textAlign={{ base: "center", md: "left" }}>
      <Heading size="lg">{user.name}</Heading>
      <Text fontSize="sm">@{user.username}</Text>

      <Flex align="center" gap={2} mt={1} justify={{ base: "center", md: "flex-start" }}>
        <Icon as={FaStar} color="yellow.300" />
        <Text>{user.rating.toFixed(1)} / 5</Text>
      </Flex>

      <Text fontSize="sm" mt={2}>
        {user.bio}
      </Text>

      <Text fontSize="sm" mt={1}>
        📞 {user.phone} | 📧 {user.email}
      </Text>
    </Box>
  </Flex>
</Box>


      {/* Action Buttons */}
      <Flex justify="center" gap={4} mt={4}>
        <Button colorScheme="pink" size="sm">
          Edit Profile
        </Button>
        <Button variant="outline" size="sm" colorScheme="pink">
          Add Skill
        </Button>
      </Flex>

      {/* Sections */}
      {isMobile ? (
        <Tabs variant="enclosed" colorScheme="pink" mt={6}>
          <TabList>
            <Tab>Skills</Tab>
            <Tab>Reviews</Tab>
            <Tab>Wallet</Tab>
          </TabList>
          <TabPanels>
            <TabPanel>
              <SkillsSection user={user} />
            </TabPanel>
            <TabPanel>
              <ReviewsSection user={user} />
            </TabPanel>
            <TabPanel>
              <WalletSection user={user} onRedeem={handleRedeem} onWithdraw={handleWithdraw} />
            </TabPanel>
          </TabPanels>
        </Tabs>
      ) : (
        <>
          <SkillsSection user={user} />
          <ReviewsSection user={user} />
          <WalletSection user={user} onRedeem={handleRedeem} onWithdraw={handleWithdraw} />
        </>
      )}
    </Container>
  );
}

// Skills Section
const SkillsSection = ({ user }: any) => (
  <SectionWrapper>
    <Heading size="md" mb={3}>
      Skills You Have
    </Heading>
    <Stack direction="row" wrap="wrap" mb={4}>
      {user.skillsHave.map((skill: string, i: number) => (
        <Tag key={i} colorScheme="green" m={1} px={3} py={1}>
          {skill}
        </Tag>
      ))}
    </Stack>

    <Heading size="md" mb={3}>
      Skills You Want to Learn
    </Heading>
    <Stack direction="row" wrap="wrap">
      {user.skillsWant.map((skill: string, i: number) => (
        <Tag key={i} colorScheme="yellow" m={1} px={3} py={1}>
          {skill}
        </Tag>
      ))}
    </Stack>
    <Divider mt={6} />
  </SectionWrapper>
);

// Reviews Section
const ReviewsSection = ({ user }: any) => (
  <SectionWrapper>
    <Heading size="md" mb={4}>
      Reviews
    </Heading>
    <Stack spacing={4}>
      {user.reviews.map((review: any, index: number) => (
        <Box
          key={index}
          p={4}
          borderRadius="lg"
          bg="whiteAlpha.100"
          _hover={{ bg: "whiteAlpha.200" }}
          transition="all 0.2s ease"
          shadow="sm"
        >
          <Flex justify="space-between">
            <Text fontWeight="bold">{review.name}</Text>
            <Text color="yellow.300">⭐ {review.rating}</Text>
          </Flex>
          <Text mt={1} fontSize="sm" color="gray.300">
            {review.comment}
          </Text>
        </Box>
      ))}
    </Stack>
    <Divider mt={6} />
  </SectionWrapper>
);

// Wallet Section
const WalletSection = ({
  user,
  onRedeem,
  onWithdraw,
}: {
  user: any;
  onRedeem: () => void;
  onWithdraw: () => void;
}) => (
  <SectionWrapper>
    <Heading size="md" mb={4}>
      Wallet
    </Heading>
    <SimpleGrid columns={{ base: 1, sm: 2 }} spacing={6}>
      <Box
        bg="teal.500"
        p={6}
        rounded="lg"
        textAlign="center"
        color="white"
        shadow="lg"
        transition="0.3s"
        _hover={{ transform: "scale(1.02)", shadow: "xl" }}
      >
        <Icon as={FaGem} w={6} h={6} mb={2} />
        <Text fontSize="xl" fontWeight="bold">
          Credits
        </Text>
        <Text fontSize="2xl">{user.credits} 💎</Text>
        <Button mt={2} size="sm" colorScheme="whiteAlpha" onClick={onRedeem}>
          Redeem
        </Button>
      </Box>

      <Box
        bg="purple.500"
        p={6}
        rounded="lg"
        textAlign="center"
        color="white"
        shadow="lg"
        transition="0.3s"
        _hover={{ transform: "scale(1.02)", shadow: "xl" }}
      >
        <Icon as={FaRupeeSign} w={6} h={6} mb={2} />
        <Text fontSize="xl" fontWeight="bold">
          Earnings
        </Text>
        <Text fontSize="2xl">₹{user.earnings}</Text>
        <Button mt={2} size="sm" colorScheme="whiteAlpha" onClick={onWithdraw}>
          Withdraw
        </Button>
      </Box>
    </SimpleGrid>
  </SectionWrapper>
);
