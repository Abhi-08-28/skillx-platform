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
} from "@chakra-ui/react";
import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

const apiBaseUrl = "http://localhost:8080/api";

export default function RegisterPage() {
  const toast = useToast();
  const router = useRouter();

  // Form state
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [bio, setBio] = useState("");
  const [skillsHave, setSkillsHave] = useState<string[]>([]);
  const [skillsWant, setSkillsWant] = useState<string[]>([]);
  const [skillsHaveInput, setSkillsHaveInput] = useState("");
  const [skillsWantInput, setSkillsWantInput] = useState("");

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
    else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email))
      errs.email = "Invalid email address";
    if (!password) errs.password = "Password is required";
    else if (password.length < 6)
      errs.password = "Password must be at least 6 characters";
    if (phone && !/^\d{10,15}$/.test(phone))
      errs.phone = "Phone must be 10 to 15 digits";
    if (skillsHave.length === 0) errs.skills = "Add at least one skill";
    if (bio.trim().length < 10)
      errs.bio = "Bio must be at least 10 characters";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  // Add skill to "have"
  const addSkillHave = () => {
    const skill = skillsHaveInput.trim();
    if (skill && !skillsHave.includes(skill)) {
      setSkillsHave([...skillsHave, skill]);
    }
    setSkillsHaveInput("");
  };

  // Remove skill from "have"
  const removeSkillHave = (skillToRemove: string) => {
    setSkillsHave(skillsHave.filter((s) => s !== skillToRemove));
  };

  // Add skill to "want"
  const addSkillWant = () => {
    const skill = skillsWantInput.trim();
    if (skill && !skillsWant.includes(skill)) {
      setSkillsWant([...skillsWant, skill]);
    }
    setSkillsWantInput("");
  };

  // Remove skill from "want"
  const removeSkillWant = (skillToRemove: string) => {
    setSkillsWant(skillsWant.filter((s) => s !== skillToRemove));
  };

  // Handle enter key for "have" input
  const handleSkillHaveKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addSkillHave();
    }
  };

  // Handle enter key for "want" input
  const handleSkillWantKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addSkillWant();
    }
  };

  // Toggle password visibility
  const toggleShowPassword = () => setShowPassword(!showPassword);

  // Submit handler with fixed success/fail toast handling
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
      skills: skillsHave,
      skillsWantToLearn: skillsWant,
    };

    try {
      const response = await axios.post(
  `${apiBaseUrl}/auth/register`,
  payload
);
      console.log("Response from registration:", response);

      const data = response.data as { user: { id: string }; accessToken: string; refreshToken: string };
      localStorage.setItem("accessToken", data.accessToken);
      localStorage.setItem("refreshToken", data.refreshToken);
      localStorage.setItem("userId", data.user.id);

      toast({
        title: "Registration successful!",
        status: "success",
        duration: 4000,
        isClosable: true,
      });

      router.push(`/profile/${data.user.id}`);

      // Clear form on success
      setName("");
      setUsername("");
      setEmail("");
      setPhone("");
      setPassword("");
      setBio("");
      setSkillsHave([]);
      setSkillsHaveInput("");
      setSkillsWant([]);
      setSkillsWantInput("");
    } catch (error: unknown) {
      toast({
        title: "Registration failed!",
        description:
          (error as Error).message ||
          "User may already exist or server error.",
        status: "error",
        duration: 4000,
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      maxW="lg"
      mx="auto"
      mt={8}
      p={8}
      bg="whiteAlpha.100"
      rounded="xl"
      boxShadow="lg"
    >
      <Heading
        mb={8}
        textAlign="center"
        color="pink.300"
        fontWeight="extrabold"
      >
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
              focusBorderColor={
                password.length > 9
                  ? "green.400"
                  : password.length > 6
                  ? "yellow.400"
                  : "red.400"
              }
            />
            <InputRightElement width="4.5rem">
              <Button
                h="1.75rem"
                size="sm"
                onClick={toggleShowPassword}
                variant="ghost"
                color="pink.300"
              >
                {showPassword ? "Hide" : "Show"}
              </Button>
            </InputRightElement>
          </InputGroup>
          <FormErrorMessage>{errors.password}</FormErrorMessage>
        </FormControl>

        {/* Skills Have */}
        <FormControl id="skills" isRequired isInvalid={!!errors.skills}>
          <FormLabel>Skills You Have (press Enter to add)</FormLabel>
          <Input
            value={skillsHaveInput}
            onChange={(e) => setSkillsHaveInput(e.target.value)}
            onKeyDown={handleSkillHaveKeyDown}
            placeholder="Add a skill and press Enter"
          />
          <HStack spacing={2} mt={3} wrap="wrap">
            {skillsHave.map((skill) => (
              <Tag
                size="md"
                key={skill}
                borderRadius="full"
                variant="solid"
                colorScheme="pink"
              >
                <TagLabel>{skill}</TagLabel>
                <TagCloseButton onClick={() => removeSkillHave(skill)} />
              </Tag>
            ))}
          </HStack>
          <FormErrorMessage>{errors.skills}</FormErrorMessage>
        </FormControl>

        {/* Skills Want to Learn */}
        <FormControl id="skillsWant">
          <FormLabel>Skills You Want to Learn (press Enter to add)</FormLabel>
          <Input
            value={skillsWantInput}
            onChange={(e) => setSkillsWantInput(e.target.value)}
            onKeyDown={handleSkillWantKeyDown}
            placeholder="Add a skill you want to learn and press Enter"
          />
          <HStack spacing={2} mt={3} wrap="wrap">
            {skillsWant.map((skill) => (
              <Tag
                size="md"
                key={skill}
                borderRadius="full"
                variant="solid"
                colorScheme="purple"
              >
                <TagLabel>{skill}</TagLabel>
                <TagCloseButton onClick={() => removeSkillWant(skill)} />
              </Tag>
            ))}
          </HStack>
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
