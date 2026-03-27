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
import { useRouter } from "next/navigation";

const MotionBox = motion(Box);
const MotionHeading = motion(Heading);
const MotionButton = motion(Button);

const categoryImages = [
  "https://images.unsplash.com/photo-1517433456452-f9633a875f6f?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1504198453319-5ce911bafcde?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80",
];

const categories = [
  { title: "Programming", icon: "💻", path: "/categories/programming" },
  { title: "Design", icon: "🎨", path: "/categories/design" },
  { title: "Marketing", icon: "📈", path: "/categories/marketing" },
  { title: "Photography", icon: "📸", path: "/categories/photography" },
  { title: "Music", icon: "🎵", path: "/categories/music" },
];

function CategoryImageSlider() {
  const router = useRouter();
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % categoryImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);
  return (
    <Box position="relative" w="100%" h={{ base: "250px", md: "400px" }} borderRadius="lg" overflow="hidden" boxShadow="2xl" cursor="pointer"
      onClick={() => router.push(`/featured/${current + 1}`)}>
      <AnimatePresence>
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

function FeatureCard({ icon, title, desc, link }: { icon: ReactElement | string; title: string; desc: string; link: string }) {
  const router = useRouter();
  return (
    <MotionBox
      bg="whiteAlpha.100"
      backdropFilter="blur(12px)"
      border="1px solid whiteAlpha.300"
      rounded="2xl"
      p={6}
      shadow="lg"
      color="white"
      whileHover={{ scale: 1.07, boxShadow: "0 0 15px rgba(237,100,166,0.7)" }}
      transition={{ type: "spring", stiffness: 250 }}
      cursor="pointer"
      onClick={() => router.push(link)}
    >
      <Box fontSize="5xl" mb={4} color="pink.400">{icon}</Box>
      <Heading fontSize="xl" mb={3}>{title}</Heading>
      <Text fontSize="md" color="pink.100" lineHeight="1.5">{desc}</Text>
    </MotionBox>
  );
}

function WhyChooseSkillX() {
  return (
    <Box maxW="7xl" mx="auto" py={16} px={4} textAlign="center">
      <Heading fontSize={{ base: "3xl", md: "4xl" }} mb={14} color="pink.300" fontWeight="extrabold">
        Why Choose SkillX?
      </Heading>
      <SimpleGrid columns={{ base: 1, md: 3 }} spacing={10}>
        <FeatureCard icon="🎯" title="Personalized Learning" desc="Tailor your journey based on your goals and pace." link="/about" />
        <FeatureCard icon="👩‍🏫" title="Expert Mentors" desc="Learn from industry pros guiding your growth." link="/mentors" />
        <FeatureCard icon="⏰" title="Flexible Schedule" desc="Learn anytime, anywhere — on your terms." link="/flexibility" />
      </SimpleGrid>
    </Box>
  );
}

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
        <Text textAlign="center" fontSize="sm" opacity={0.6}>
          &copy; {new Date().getFullYear()} SkillX. All rights reserved.
        </Text>
      </Container>
    </Box>
  );
}

function FeaturedCourses() {
  const courses = [
    {
      id: 1,
      title: "React Basics",
      author: "John Doe",
      image: "https://images.unsplash.com/photo-1581093588401-5f2ee8f33bf3?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: 2,
      title: "Advanced JavaScript",
      author: "Jane Smith",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: 3,
      title: "UI/UX Design Principles",
      author: "Emily Clark",
      image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=600&q=80",
    },
  ];

  return (
    <Box maxW="7xl" mx="auto" py={16} px={4}>
      <Heading fontSize="3xl" mb={8} color="pink.300">
        Featured Courses
      </Heading>
      <SimpleGrid columns={{ base: 1, md: 3 }} spacing={10}>
        {courses.map(({ id, title, author, image }) => (
          <Box
            key={id}
            bg="whiteAlpha.100"
            p={6}
            rounded="lg"
            cursor="pointer"
            _hover={{ bg: "pink.400" }}
            transition="background-color 0.3s ease"
          >
            <Box
              as="img"
              src={image}
              alt={title}
              mb={4}
              borderRadius="md"
              objectFit="cover"
              w="100%"
              h="160px"
            />
            <Heading size="md" mb={2}>
              {title}
            </Heading>
            <Text fontSize="sm" color="pink.100">
              By {author}
            </Text>
          </Box>
        ))}
      </SimpleGrid>
    </Box>
  );
}

function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Ravi Patel",
      feedback:
        "SkillX transformed my learning journey. The mentors are amazing and the platform is so easy to use!",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      id: 2,
      name: "Sneha Joshi",
      feedback:
        "I landed my dream job after completing courses on SkillX. Highly recommend it to everyone!",
      avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      id: 3,
      name: "Aditya Singh",
      feedback:
        "The flexible schedule allowed me to learn while working full-time. Great experience overall.",
      avatar: "https://randomuser.me/api/portraits/men/54.jpg",
    },
  ];

  return (
    <Box maxW="7xl" mx="auto" py={16} px={4} bg="whiteAlpha.100" rounded="xl">
      <Heading fontSize="3xl" mb={10} color="pink.300" textAlign="center">
        What Our Users Say
      </Heading>
      <SimpleGrid columns={{ base: 1, md: 3 }} spacing={10}>
        {testimonials.map(({ id, name, feedback, avatar }) => (
          <Box
            key={id}
            bg="whiteAlpha.200"
            p={6}
            rounded="lg"
            shadow="lg"
            color="white"
          >
            <Flex align="center" mb={4} gap={4}>
              <Box
                as="img"
                src={avatar}
                alt={name}
                boxSize="56px"
                rounded="full"
                objectFit="cover"
              />
              <Text fontWeight="bold" fontSize="lg">
                {name}
              </Text>
            </Flex>
            <Text fontSize="md" lineHeight="1.5" color="pink.100">
              “{feedback}”
            </Text>
          </Box>
        ))}
      </SimpleGrid>
    </Box>
  );
}

function UpcomingEvents() {
  const events = [
    {
      id: 1,
      title: "Live Webinar: Mastering React",
      date: "2025-08-10",
      time: "5:00 PM IST",
      link: "#",
    },
    {
      id: 2,
      title: "SkillX Coding Challenge - August",
      date: "2025-08-20",
      time: "All day",
      link: "#",
    },
    {
      id: 3,
      title: "UI/UX Design Workshop",
      date: "2025-09-05",
      time: "3:00 PM IST",
      link: "#",
    },
  ];

  return (
    <Box maxW="7xl" mx="auto" py={16} px={4}>
      <Heading fontSize="3xl" mb={8} color="pink.300" textAlign="center">
        Upcoming Events
      </Heading>
      <Stack spacing={6} maxW="3xl" mx="auto">
        {events.map(({ id, title, date, time, link }) => (
          <Box
            key={id}
            p={6}
            bg="whiteAlpha.100"
            rounded="lg"
            cursor="pointer"
            _hover={{ bg: "pink.400" }}
            transition="background-color 0.3s ease"
            onClick={() => window.open(link, "_blank")}
          >
            <Text fontWeight="bold" fontSize="xl" mb={1}>
              {title}
            </Text>
            <Text fontSize="sm" color="pink.100">
              {date} | {time}
            </Text>
          </Box>
        ))}
      </Stack>
    </Box>
  );
}

function SkillChallenges() {
  const challenges = [
    {
      id: 1,
      title: "JavaScript Quiz",
      desc: "Test your JS knowledge with 20 fun questions.",
      link: "#",
    },
    {
      id: 2,
      title: "CSS Flexbox Challenge",
      desc: "Master layouts with this hands-on flexbox challenge.",
      link: "#",
    },
    {
      id: 3,
      title: "React Hooks Puzzle",
      desc: "Solve tricky problems using React Hooks.",
      link: "#",
    },
  ];

  return (
    <Box maxW="7xl" mx="auto" py={16} px={4} bg="whiteAlpha.100" rounded="xl">
      <Heading fontSize="3xl" mb={8} color="pink.300" textAlign="center">
        Skill Challenges
      </Heading>
      <SimpleGrid columns={{ base: 1, md: 3 }} spacing={10}>
        {challenges.map(({ id, title, desc, link }) => (
          <Box
            key={id}
            p={6}
            bg="whiteAlpha.200"
            rounded="lg"
            cursor="pointer"
            _hover={{ bg: "pink.400" }}
            transition="background-color 0.3s ease"
            onClick={() => window.open(link, "_blank")}
          >
            <Heading size="md" mb={2}>
              {title}
            </Heading>
            <Text color="pink.100">{desc}</Text>
          </Box>
        ))}
      </SimpleGrid>
    </Box>
  );
}

function BlogSection() {
  const posts = [
    {
      id: 1,
      title: "10 Tips to Improve Your Coding Skills",
      date: "July 1, 2025",
      link: "#",
    },
    {
      id: 2,
      title: "How to Prepare for Technical Interviews",
      date: "June 20, 2025",
      link: "#",
    },
    {
      id: 3,
      title: "The Future of Web Development",
      date: "June 5, 2025",
      link: "#",
    },
  ];

  return (
    <Box maxW="7xl" mx="auto" py={16} px={4}>
      <Heading fontSize="3xl" mb={8} color="pink.300" textAlign="center">
        Latest Blog Posts
      </Heading>
      <Stack spacing={6} maxW="3xl" mx="auto">
        {posts.map(({ id, title, date, link }) => (
          <Box
            key={id}
            p={6}
            bg="whiteAlpha.100"
            rounded="lg"
            cursor="pointer"
            _hover={{ bg: "pink.400" }}
            transition="background-color 0.3s ease"
            onClick={() => window.open(link, "_blank")}
          >
            <Heading size="md" mb={2}>
              {title}
            </Heading>
            <Text fontSize="sm" color="pink.100">
              {date}
            </Text>
          </Box>
        ))}
      </Stack>
    </Box>
  );
}

function CommunityHighlights() {
  const contributors = [
    { id: 1, name: "Priya Sharma", role: "Top Mentor", avatar: "https://randomuser.me/api/portraits/women/65.jpg" },
    { id: 2, name: "Rahul Verma", role: "Popular Contributor", avatar: "https://randomuser.me/api/portraits/men/73.jpg" },
    { id: 3, name: "Anjali Mehta", role: "Top Discussion Leader", avatar: "https://randomuser.me/api/portraits/women/72.jpg" },
  ];

  return (
    <Box maxW="7xl" mx="auto" py={16} px={4} bg="whiteAlpha.100" rounded="xl">
      <Heading fontSize="3xl" mb={10} color="pink.300" textAlign="center">
        Community Highlights
      </Heading>
      <SimpleGrid columns={{ base: 1, md: 3 }} spacing={10}>
        {contributors.map(({ id, name, role, avatar }) => (
          <Box key={id} bg="whiteAlpha.200" p={6} rounded="lg" textAlign="center" color="white" shadow="lg">
            <Box
              as="img"
              src={avatar}
              alt={name}
              boxSize="100px"
              rounded="full"
              objectFit="cover"
              mx="auto"
              mb={4}
            />
            <Heading size="md" mb={1}>{name}</Heading>
            <Text fontSize="sm" color="pink.100">{role}</Text>
          </Box>
        ))}
      </SimpleGrid>
    </Box>
  );
}



export default function HomePage() {
  const router = useRouter();
  const bgGradient = useColorModeValue(
    "linear(to-r, teal.500, purple.600)",
    "linear(to-r, teal.700, purple.800)"
  );

  return (
    <Flex minH="100vh" direction="column" bgGradient={bgGradient} color="white">
      <Box flex="1">
        <Container maxW="7xl" py={20}>
          <Flex direction={{ base: "column-reverse", md: "row" }} align="center" justify="space-between" gap={12}>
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
                  initial={{ scale: 0.95 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 300 }}
                  onClick={() => router.push("/register")}
                >
                  Get Started
                </MotionButton>
                <MotionButton variant="outline" borderColor="pink.300" _hover={{ bg: "pink.400", color: "white" }} px={8} py={4} rounded="full" fontWeight="bold"
                  initial={{ scale: 0.95 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 300, delay: 0.2 }}
                  onClick={() => router.push("/categories")}
                >
                  Explore Skills
                </MotionButton>
              </Flex>
            </VStack>
            <MotionBox flex="1" maxW={{ base: "100%", md: "600px" }} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1 }}>
              <CategoryImageSlider />
            </MotionBox>
          </Flex>

          <Box my={24}>
            <Heading fontSize="3xl" mb={10} textAlign="center" color="pink.100">Explore Categories</Heading>
            <SimpleGrid columns={{ base: 2, md: 5 }} spacing={8}>
              {categories.map(({ title, icon, path }) => (
                <MotionBox key={title} bg="whiteAlpha.100" backdropFilter="blur(10px)" border="1px solid whiteAlpha.300" rounded="2xl" p={6} shadow="xl" color="white"
                  whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 250 }} display="flex" flexDirection="column" alignItems="center" justifyContent="center"
                  cursor="pointer" onClick={() => router.push(path)}>
                  <Box fontSize="5xl" mb={4}>{icon}</Box>
                  <Text fontWeight="bold" fontSize="lg" textAlign="center">{title}</Text>
                </MotionBox>
              ))}
            </SimpleGrid>
          </Box>

          <WhyChooseSkillX />
<FeaturedCourses />
<Testimonials />
<UpcomingEvents />
<SkillChallenges />
<BlogSection />
<CommunityHighlights />


        </Container>
      </Box>
      <Footer />
    </Flex>
  );
}

