// app/login/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Box, Button, Input, Heading, useToast,
} from "@chakra-ui/react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
  const toast = useToast();

  const handleLogin = async () => {
    const res = await fetch('http://localhost:8080/api/auth/login', {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });

    console.log("response", res);

    if (res.ok) {
      toast({ title: "Login successful", status: "success" });
      router.push("/profile");
    } else {
      toast({ title: "Invalid credentials", status: "error" });
    }
  };

  return (
    <Box maxW="md" mx="auto" mt="10">
      <Heading mb={4}>Login</Heading>
      <Input
        placeholder="Email"
        mb={3}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <Input
        placeholder="Password"
        type="password"
        mb={3}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <Button colorScheme="blue" onClick={handleLogin}>Login</Button>
    </Box>
  );
}
