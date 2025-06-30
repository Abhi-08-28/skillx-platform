"use client";

import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Input,
  InputGroup,
  InputRightElement,
  VStack,
  Heading,
  Textarea,
  useToast,
  Tag,
  TagLabel,
  TagCloseButton,
  HStack,
  Flex,
  FormErrorMessage,
  Spinner,
} from "@chakra-ui/react";
import { useState } from "react";
import axios from "axios";

const apiBaseUrl = "http://localhost:8080";

export default function RegisterPage() {
  const toast = useToast();

  // Form state
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [bio, setBio] = useState("");
  const [skillsInput, setSkillsInput] = useState("");
  const [skills, setSkills] = useState<string[]>([]);

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Validation errors
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Basic validators
  const validate = () => {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = "Name is required";
    if (!username.trim()) errs.username = "Username is required";
    else if (!/^[a-zA-Z0-9_]+$/.test(username))
      errs.username = "Username can contain only letters, numbers, and _";
    if (!email.trim()) errs.email = "Email is required";
    else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email)
    )
      errs.email = "Invalid email address";
    if (!password) errs.password = "Password is required";
    else if (password.length < 6)
      errs.password = "Password must be at least 6 characters";
    if (phone && !/^\d{10,15}$/.test(phone))
      errs.phone = "Phone must be 10 to 15 digits";
    if (skills.length === 0) errs.skills = "Add at least one skill";
    if (bio.trim().length < 10)
      errs.bio = "Bio must be at least 10 characters";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  // Add skill tag
  const addSkill = () => {
    const skill = skillsInput.trim();
    if (skill && !skills.includes(skill)) {
      setSkills([...skills, skill]);
    }
    setSkillsInput("");
  };

  // Remove skill tag
  const removeSkill = (skillToRemove: string) => {
    setSkills(skills.filter((s) => s !== skillToRemove));
  };

  // Handle enter key on skill input
  const handleSkillKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addSkill();
    }
  };

  // Toggle password visibility
  const toggleShowPassword = () => setShowPassword(!showPassword);

  // Submit handler
 const handleRegister = async () => {
  if (!validate()) return;

  setLoading(true);

  const payload = {
    name,
    username,
    email,
    phone,
    password,
    bio,
    skills,
  };

  console.log("📦 Payload being sent to backend:", payload); // 👈 Add this line

  try {
    const response = await axios.post(`${apiBaseUrl}/api/auth/register`, payload);

    toast({
      title: "Registration successful!",
      status: "success",
      duration: 4000,
      isClosable: true,
    });

    // Clear form on success
    setName("");
    setUsername("");
    setEmail("");
    setPhone("");
    setPassword("");
    setBio("");
    setSkills([]);
  } catch (error: any) {
    toast({
      title: "Registration failed!",
      description:
        error?.response?.data?.message || "User may already exist or server error.",
      status: "error",
      duration: 4000,
      isClosable: true,
    });
  } finally {
    setLoading(false);
  }
};
  // Password strength color helper
  const passwordStrengthColor = () => {
    if (password.length > 9) return "green.400";
    if (password.length > 6) return "yellow.400";
    return "red.400";
  };

  return (
    <Box maxW="lg" mx="auto" mt={8} p={8} bg="whiteAlpha.100" rounded="xl" boxShadow="lg">
      <Heading mb={8} textAlign="center" color="pink.300" fontWeight="extrabold">
        Create Your SkillX Account
      </Heading>
      <VStack spacing={5} align="stretch">
        <FormControl id="name" isRequired isInvalid={!!errors.name}>
          <FormLabel>Name</FormLabel>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
          />
          <FormErrorMessage>{errors.name}</FormErrorMessage>
        </FormControl>

        <FormControl id="username" isRequired isInvalid={!!errors.username}>
          <FormLabel>Username</FormLabel>
          <Input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Unique username (letters, numbers, _)"
          />
          <FormErrorMessage>{errors.username}</FormErrorMessage>
        </FormControl>

        <FormControl id="email" isRequired isInvalid={!!errors.email}>
          <FormLabel>Email address</FormLabel>
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
          <FormErrorMessage>{errors.email}</FormErrorMessage>
        </FormControl>

        <FormControl id="phone" isInvalid={!!errors.phone}>
          <FormLabel>Phone Number</FormLabel>
          <Input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Optional (digits only)"
          />
          <FormErrorMessage>{errors.phone}</FormErrorMessage>
        </FormControl>

        <FormControl id="password" isRequired isInvalid={!!errors.password}>
          <FormLabel>Password</FormLabel>
          <InputGroup>
            <Input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a strong password"
              focusBorderColor={passwordStrengthColor()}
            />
            <InputRightElement width="4.5rem">
              <Button h="1.75rem" size="sm" onClick={toggleShowPassword} variant="ghost" color="pink.300">
                {showPassword ? "Hide" : "Show"}
              </Button>
            </InputRightElement>
          </InputGroup>
          <FormErrorMessage>{errors.password}</FormErrorMessage>
          {/* {password && (
            //<Text color={passwordStrengthColor()} fontSize="sm" mt={1}>
              Password strength:{" "}
              {password.length > 9
                ? "Strong"
                : password.length > 6
                ? "Moderate"
                : "Weak"}
            </Text>
          )} */}
        </FormControl>

        <FormControl id="skills" isRequired isInvalid={!!errors.skills}>
          <FormLabel>Skills (press Enter to add)</FormLabel>
          <Input
            value={skillsInput}
            onChange={(e) => setSkillsInput(e.target.value)}
            onKeyDown={handleSkillKeyDown}
            placeholder="Add a skill and press Enter"
          />
          <HStack spacing={2} mt={3} wrap="wrap">
            {skills.map((skill) => (
              <Tag
                size="md"
                key={skill}
                borderRadius="full"
                variant="solid"
                colorScheme="pink"
              >
                <TagLabel>{skill}</TagLabel>
                <TagCloseButton onClick={() => removeSkill(skill)} />
              </Tag>
            ))}
          </HStack>
          <FormErrorMessage>{errors.skills}</FormErrorMessage>
        </FormControl>

        <FormControl id="bio" isRequired isInvalid={!!errors.bio}>
          <FormLabel>Bio / Short Description</FormLabel>
          <Textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Tell us a bit about yourself (min 10 chars)"
            rows={4}
          />
          <FormErrorMessage>{errors.bio}</FormErrorMessage>
        </FormControl>

        <Flex justify="center" mt={6}>
          <Button
            colorScheme="pink"
            size="lg"
            px={12}
            onClick={handleRegister}
            isLoading={loading}
            loadingText="Registering"
            fontWeight="bold"
            _hover={{ bg: "pink.600" }}
            rounded="full"
            boxShadow="lg"
          >
            Register
          </Button>
        </Flex>
      </VStack>
    </Box>
  );
}
