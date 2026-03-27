// ✅ Improved layout.tsx with Glassmorphic Navbar and Theme Toggle
"use client";

import {
  Box,
  Flex,
  Heading,
  Link,
  useColorMode,
  IconButton,
  useColorModeValue,
  ChakraProvider,
  extendTheme,
  InputGroup,
  InputLeftElement,
  Input,
  Button,
} from "@chakra-ui/react";
import { ReactNode } from "react";
import { MoonIcon, SearchIcon, SunIcon } from "@chakra-ui/icons";
import LinkNext from "next/link";
import "./globals.css";

const theme = extendTheme({
  config: {
    initialColorMode: "light",
    useSystemColorMode: false,
  },
});

export default function RootLayout({
  children, 
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ChakraProvider theme={theme}>
          <Navbar />
          {children}
        </ChakraProvider>
      </body>
    </html>
  );
}

function Navbar() {
  const { colorMode, toggleColorMode } = useColorMode();
  const bg = useColorModeValue(
    "rgba(255, 255, 255, 0.7)",
    "rgba(26, 32, 44, 0.8)"
  );
  const borderColor = useColorModeValue("gray.200", "gray.700");

  return (
    <Flex
      as="nav"
      backdropFilter="saturate(180%) blur(10px)"
      position="sticky"
      top="0"
      zIndex="10"
      bg={bg}
      borderBottom="1px solid"
      borderColor={borderColor}
      p={4}
      justify="space-between"
      align="center"
    >
      <Heading size="md" color="teal.400">
        SkillX
      </Heading>
      {/* SEARCH BAR */}
      <Box maxW="container.xl" mx="auto">
        <InputGroup
          size="lg"
          boxShadow="lg"
          bg="whiteAlpha.200"
          borderRadius="md"
          overflow="hidden"
        >
         <InputLeftElement pointerEvents="none">
  <SearchIcon color="pink.300" />
</InputLeftElement>
          <Input
            placeholder="What do you want to learn?"
            bg="whiteAlpha.300"
            _placeholder={{ color: "pink.200" }}
            border="none"
            focusBorderColor="pink.400"
            fontSize="lg"
            color="white"
          />
          <Button
            colorScheme="pink"
            ml={2}
            fontWeight="bold"
            px={6}
            borderRadius="md"
            _hover={{ bg: "pink.600" }}
          >
            Search
          </Button>
        </InputGroup>
      </Box>
      <Flex gap={4} align="center">
        <Link as={LinkNext} href="/">
          Home
        </Link>
        <Link as={LinkNext} href="/login">
          Login
        </Link>
        <Link as={LinkNext} href="/register">
          Register
        </Link>
        <Link as={LinkNext} href="/dashboard">
          Dashboard
        </Link>
        <IconButton
          aria-label="Toggle dark mode"
          icon={colorMode === "light" ? <MoonIcon /> : <SunIcon />}
          onClick={toggleColorMode}
          variant="ghost"
        />
      </Flex>
    </Flex>
  );
}

