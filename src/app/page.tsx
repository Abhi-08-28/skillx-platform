"use client";

import React, { ReactElement, useState, useEffect } from "react";
import {
  Box,
  Button,
  Container,
  Flex,
  Heading,
  SimpleGrid,
  Text,
  VStack,
  useColorModeValue,
  Link,
  Stack,
  IconButton,
  InputGroup,
  InputLeftElement,
  Input,
} from "@chakra-ui/react";
import { AnimatePresence, motion } from "framer-motion";
import { FaTwitter, FaFacebook, FaInstagram } from "react-icons/fa";
import { SearchIcon } from "@chakra-ui/icons";

// Motion factory components
const MotionBox = motion(Box);
const MotionHeading = motion(Heading);
const MotionButton = motion(Button);

// Image URLs for hero slider
const categoryImages = [
  "https://images.unsplash.com/photo-1517433456452-f9633a875f6f?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1504198453319-5ce911bafcde?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80",
];

// Category definitions for highlights
const categories = [
  { title: "Programming", icon: "💻" },
  { title: "Design", icon: "🎨" },
  { title: "Marketing", icon: "📈" },
  { title: "Photography", icon: "📸" },
  { title: "Music", icon: "🎵" },
];

// Hero image slider component
function CategoryImageSlider() {
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % categoryImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);
  return (
    <Box
      position="relative"
      w="100%"
      h={{ base: "250px", md: "400px" }}
      borderRadius="lg"
      overflow="hidden"
      boxShadow="2xl"
    >
      <AnimatePresence mode="wait">
        <MotionBox
          key={categoryImages[current]}
          as="img"
          src={categoryImages[current]}
          alt={`slide ${current + 1}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          objectFit="cover"
          w="100%"
          h="100%"
        />
      </AnimatePresence>
    </Box>
  );
}

// Feature card for Why Choose section
function FeatureCard({ icon, title, desc }: { icon: ReactElement | string; title: string; desc: string }) {
  return (
    <MotionBox
      bg="whiteAlpha.100"
      backdropFilter="blur(12px)"
      border="1px solid whiteAlpha.300"
      rounded="2xl"
      p={6}
      shadow="lg"
      color="white"
      whileHover={{
        scale: 1.07,
        boxShadow: "0 0 15px rgba(237,100,166,0.7)"
      }}
      transition={{ type: "spring", stiffness: 250 }}
    >
      <Box fontSize="5xl" mb={4} color="pink.400">
        {icon}
      </Box>
      <Heading fontSize="xl" mb={3}>{title}</Heading>
      <Text fontSize="md" color="pink.100" lineHeight="1.5">{desc}</Text>
    </MotionBox>
  );
}

// Why Choose SkillX Section
function WhyChooseSkillX() {
  return (
    <Box maxW="7xl" mx="auto" py={16} px={4} textAlign="center">
      <Heading fontSize={{ base: "3xl", md: "4xl" }} mb={14} color="pink.300" fontWeight="extrabold">
        Why Choose SkillX?
      </Heading>
      <SimpleGrid columns={{ base: 1, md: 3 }} spacing={10}>
        <FeatureCard icon="🎯" title="Personalized Learning" desc="Tailor your journey based on your goals and pace." />
        <FeatureCard icon="👩‍🏫" title="Expert Mentors" desc="Learn from industry pros guiding your growth." />
        <FeatureCard icon="⏰" title="Flexible Schedule" desc="Learn anytime, anywhere — on your terms." />
      </SimpleGrid>
    </Box>
  );
}

// Footer component pinned to bottom
function Footer() {
  const bg = useColorModeValue("gray.900", "gray.800");
  const color = useColorModeValue("gray.200", "gray.400");
  return (
    <Box bg={bg} color={color} py={5} mt={5}>
      <Container maxW="7xl">
        <Flex justify="space-between" align="center" direction={{ base: "column", md: "row" }} gap={4}>
          <Stack direction="row" spacing={6} fontWeight="medium" fontSize="sm" textTransform="uppercase" letterSpacing="wide">
            <Link href="/about" _hover={{ color: "pink.400" }}>About</Link>
            <Link href="/contact" _hover={{ color: "pink.400" }}>Contact</Link>
            <Link href="/terms" _hover={{ color: "pink.400" }}>Terms</Link>
          </Stack>
          <Stack direction="row" spacing={4}>
            <IconButton as="a" href="https://twitter.com/skillx" aria-label="Twitter" icon={<FaTwitter />} variant="ghost" size="lg" _hover={{ color: "pink.400" }} />
            <IconButton as="a" href="https://facebook.com/skillx" aria-label="Facebook" icon={<FaFacebook />} variant="ghost" size="lg" _hover={{ color: "pink.400" }} />
            <IconButton as="a" href="https://instagram.com/skillx" aria-label="Instagram" icon={<FaInstagram />} variant="ghost" size="lg" _hover={{ color: "pink.400" }} />
          </Stack>
        </Flex>
        <Text textAlign="center" fontSize="sm"  opacity={0.6}>
          &copy; {new Date().getFullYear()} SkillX. All rights reserved.
        </Text>
      </Container>
    </Box>
  );
}

// Main HomePage
export default function HomePage() {
  const bgGradient = useColorModeValue(
    "linear(to-r, teal.500, purple.600)",
    "linear(to-r, teal.700, purple.800)"
  );

  return (
    <Flex minH="100vh" direction="column" bgGradient={bgGradient} color="white">
      {/* Main content area */}
      <Box flex="1">
        <Container maxW="7xl" py={20}>
          {/* Hero Section */}
          <Flex direction={{ base: "column-reverse", md: "row" }} align="center" justify="space-between" gap={12}>
            {/* Text */}
            <VStack flex="1" spacing={6} align={{ base: "center", md: "flex-start" }} textAlign={{ base: "center", md: "left" }}>
              <MotionHeading as="h1" fontSize={{ base: "4xl", md: "6xl" }} fontWeight="extrabold" lineHeight="1.2"
                initial={{ opacity: 0, y: -40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                Unlock Your <Box as="span" color="pink.300">Skills</Box>, Shape Your Future
              </MotionHeading>
              <MotionBox fontSize={{ base: "md", md: "xl" }} color="pink.100" maxW="lg"
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.4 }}>
                Join a thriving community exchanging knowledge and skills on SkillX.
              </MotionBox>
              <Flex gap={6} mt={4} wrap="wrap">
                <MotionButton bg="pink.400" _hover={{ bg: "pink.500" }} px={8} py={4} rounded="full" fontWeight="bold"
                  initial={{ scale: 0.95 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 300 }}>
                  Get Started
                </MotionButton>
                <MotionButton variant="outline" borderColor="pink.300" _hover={{ bg: "pink.400", color: "white" }} px={8} py={4} rounded="full" fontWeight="bold"
                  initial={{ scale: 0.95 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 300, delay: 0.2 }}>
                  Explore Skills
                </MotionButton>
              </Flex>
            </VStack>
            {/* Slider */}
            <MotionBox flex="1" maxW={{ base: "100%", md: "600px" }} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1 }}>
              <CategoryImageSlider />
            </MotionBox>
          </Flex>

          {/* Category Highlights */}
          <Box my={24}>
            <Heading fontSize="3xl" mb={10} textAlign="center" color="pink.100">Explore Categories</Heading>
            <SimpleGrid columns={{ base: 2, md: 5 }} spacing={8}>
              {categories.map(({ title, icon }) => (
                <MotionBox key={title} bg="whiteAlpha.100" backdropFilter="blur(10px)" border="1px solid whiteAlpha.300" rounded="2xl" p={6} shadow="xl" color="white"
                  whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 250 }} display="flex" flexDirection="column" alignItems="center" justifyContent="center">
                  <Box fontSize="5xl" mb={4}>{icon}</Box>
                  <Text fontWeight="bold" fontSize="lg" textAlign="center">{title}</Text>
                </MotionBox>
              ))}
            </SimpleGrid>
          </Box>

          {/* Why Choose SkillX */}
          <WhyChooseSkillX />
        </Container>
      </Box>
      {/* Footer */}
      <Footer />
    </Flex>
  );
}
