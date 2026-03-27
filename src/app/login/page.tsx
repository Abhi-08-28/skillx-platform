"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Box,
  Button,
  Input,
  Heading,
  useToast,
  FormControl,
  FormLabel,
  FormErrorMessage,
  VStack,
  Text,
} from "@chakra-ui/react";
import axios from "axios";

const apiBaseUrl = "http://localhost:8080/api";

interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: {
    id: string;
    [key: string]: any;
  };
}

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const toast = useToast();
  const router = useRouter();

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!email.trim()) errs.email = "Email is required";
    if (!password) errs.password = "Password is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleLogin = async () => {
    const trimmedEmail = email.trim().toLowerCase();
    const trimmedPassword = password.trim();

    setEmail(trimmedEmail);
    setPassword(trimmedPassword);

    if (!validate()) return;

    const payload = {
      email: trimmedEmail,
      password: trimmedPassword,
    };

    console.log("🔐 Login payload:", payload);

    try {
      const response = await axios.post<LoginResponse>(`${apiBaseUrl}/auth/login`, payload);

      console.log("✅ Login response:", response);

      const data = response.data as LoginResponse;

      const accessToken = data.accessToken;
      const refreshToken = data.refreshToken;
      const user = data.user;

      // 🔥 IMPORTANT CHECK
      console.log("🔥 USER OBJECT:", user);
      console.log("🔥 USER ID:", user?.id);

      if (!user || !user.id) {
        console.error("❌ USER ID MISSING:", data);

        toast({
          title: "Login failed",
          description: "User ID missing from response",
          status: "error",
          duration: 3000,
        });
        return;
      }

      // ✅ Store tokens
      localStorage.setItem("accessToken", accessToken);
      localStorage.setItem("refreshToken", refreshToken);
      localStorage.setItem("userId", user.id);

      toast({
        title: "Login successful",
        status: "success",
        duration: 3000,
      });

      // ✅ REDIRECT (NO EXTRA API CALL HERE)
      router.push(`/profile/${user.id}`);

    } catch (error: any) {
      console.error("❌ Login failed:", error?.response?.data || error.message);

      toast({
        title: "Invalid credentials",
        description:
          error?.response?.data?.message || "Login failed",
        status: "error",
        duration: 4000,
        isClosable: true,
      });
    }
  };

  return (
    <Box
      minH="100vh"
      bgGradient="linear(to-br, #FFDEE9, #B5FFFC)"
      position="relative"
      py={12}
      px={4}
    >
      {/* decorative blobs */}
      <Box
        position="absolute"
        top="-50px"
        right="-50px"
        w="200px"
        h="200px"
        bgGradient="radial(circle, pink.300, transparent)"
        filter="blur(100px)"
        zIndex="0"
      />
      <Box
        position="absolute"
        bottom="-50px"
        left="-50px"
        w="200px"
        h="200px"
        bgGradient="radial(circle, blue.300, transparent)"
        filter="blur(100px)"
        zIndex="0"
      />

      {/* Login Card */}
      <Box
        maxW="md"
        mx="auto"
        p={8}
        bg="whiteAlpha.200"
        rounded="xl"
        boxShadow="xl"
        backdropFilter="blur(8px)"
        position="relative"
        zIndex="1"
      >
        <Heading mb={6} textAlign="center" color="blue.700">
          Login to <Text as="span" color="pink.500">SkillX</Text>
        </Heading>

        <VStack spacing={4}>
          <FormControl isInvalid={!!errors.email} isRequired>
            <FormLabel>Email</FormLabel>
            <Input
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              bg="whiteAlpha.800"
            />
            <FormErrorMessage>{errors.email}</FormErrorMessage>
          </FormControl>

          <FormControl isInvalid={!!errors.password} isRequired>
            <FormLabel>Password</FormLabel>
            <Input
              type="password"
              placeholder="Your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              bg="whiteAlpha.800"
            />
            <FormErrorMessage>{errors.password}</FormErrorMessage>
          </FormControl>

          <Button
            colorScheme="pink"
            onClick={handleLogin}
            w="full"
            fontWeight="bold"
          >
            Login
          </Button>
        </VStack>
      </Box>
    </Box>
  );
}