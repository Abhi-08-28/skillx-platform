"use client";

import {
  Avatar,
  Box,
  Container,
  Flex,
  Heading,
  Stack,
  Text,
  Tag,
  Icon,
  SimpleGrid,
  useToast,
} from "@chakra-ui/react";
import { FaRupeeSign, FaGem, FaStar } from "react-icons/fa";
import { motion } from "framer-motion";
import React, { useEffect, useState } from "react";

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

export default function ProfileClient({ id }: { id: string }) {
  const toast = useToast();

  interface UserProfile {
    name?: string;
    username?: string;
    photoUrl?: string;
    rating?: number;
    bio?: string;
    phone?: string;
    email?: string;
    skills?: string[];
    skillsWantToLearn?: string[];
    credits?: number;
    earnings?: number;
  }

  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserProfile = async () => {
      let token = localStorage.getItem("accessToken");
      const refreshToken = localStorage.getItem("refreshToken");
      const userId = id;

      if (!token || !refreshToken || !userId) {
        console.error("No tokens or user ID found");
        setLoading(false);
        return;
      }

      const getProfile = async (tokenToUse: string) => {
        return fetch(`http://localhost:8080/api/user/profile/${userId}`, {
          headers: {
            Authorization: `Bearer ${tokenToUse}`,
          },
        });
      };

      try {
        let response = await getProfile(token);

        // 🔄 Refresh token logic
        if (response.status === 401) {
          const refreshRes = await fetch(
            "http://localhost:8080/api/auth/refresh",
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ refreshToken }),
            }
          );

          if (refreshRes.ok) {
            const refreshData = await refreshRes.json();
            const newToken = refreshData.accessToken;

            localStorage.setItem("accessToken", newToken);
            token = newToken;

            response = await getProfile(token!);
          } else {
            throw new Error("Session expired. Please login again.");
          }
        }

        if (!response.ok) {
          const errorText = await response.text();

          toast({
            title: "Failed to load profile",
            description: errorText || "Something went wrong",
            status: "error",
            duration: 3000,
            isClosable: true,
          });

          setLoading(false);
          return;
        }

        // ✅ FINAL FIX: Use response.json() safely
        let data;
        try {
          data = await response.json();
        } catch (error: unknown) {
          console.error("Invalid JSON response:", error);
          throw new Error("Invalid server response");
        }

        setUser(data);
      } catch (error: unknown) {
        console.error("Error fetching profile:", (error as Error).message);

        toast({
          title: "Error",
          description: (error as Error).message,
          status: "error",
          duration: 3000,
          isClosable: true,
        });
      } finally {
        setLoading(false);
      }
    };

    fetchUserProfile();
  }, [id, toast]);

  if (loading)
    return <Text mt={10} textAlign="center">Loading profile...</Text>;

  if (!user)
    return <Text mt={10} textAlign="center">User not found</Text>;

  return (
    <Container maxW="container.lg" py={6}>
      {/* Profile Header */}
      <Box bg="gray.500" borderRadius="xl" py={10} px={6} color="white">
        <Flex direction={{ base: "column", md: "row" }} gap={6}>
          <Avatar size="2xl" name={user.name} src={user.photoUrl} />

          <Box>
            <Heading size="lg">{user.name}</Heading>
            <Text>@{user.username || "N/A"}</Text>

            <Flex align="center" gap={2} mt={2}>
              <Icon as={FaStar} color="yellow.300" />
              <Text>{user.rating?.toFixed(1) ?? "0.0"} / 5</Text>
            </Flex>

            <Text mt={2}>{user.bio}</Text>
            <Text mt={1}>
              📞 {user.phone || "N/A"} | 📧 {user.email}
            </Text>
          </Box>
        </Flex>
      </Box>

      {/* Skills */}
      <SectionWrapper>
        <Heading size="md">Skills You Have</Heading>
        <Stack direction="row" wrap="wrap">
          {user.skills?.map((s: string, i: number) => (
            <Tag key={i}>{s}</Tag>
          ))}
        </Stack>

        <Heading size="md" mt={4}>
          Skills You Want to Learn
        </Heading>
        <Stack direction="row" wrap="wrap">
          {user.skillsWantToLearn?.map((s: string, i: number) => (
            <Tag key={i}>{s}</Tag>
          ))}
        </Stack>
      </SectionWrapper>

      {/* Wallet */}
      <SectionWrapper>
        <Heading size="md">Wallet</Heading>
        <SimpleGrid columns={2} spacing={4}>
          <Box bg="teal.500" p={4} color="white">
            <Icon as={FaGem} />
            <Text>{user.credits ?? 0} 💎</Text>
          </Box>

          <Box bg="purple.500" p={4} color="white">
            <Icon as={FaRupeeSign} />
            <Text>₹{user.earnings ?? 0}</Text>
          </Box>
        </SimpleGrid>
      </SectionWrapper>
    </Container>
  );
}