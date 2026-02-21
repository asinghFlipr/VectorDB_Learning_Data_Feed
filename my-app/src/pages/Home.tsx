import { useState } from "react";
import {
  Container,
  Paper,
  Title,
  Text,
  SegmentedControl,
  Stack,
  Center,
} from "@mantine/core";
import { AuthForm } from "../components/form/AuthForm";

type AuthState = "login" | "register";

const Home = () => {
  const [state, setState] = useState<AuthState>("login");

  return (
    <Center
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f1f3f5, #dee2e6)",
      }}
    >
      <Container size={420}>
        <Paper shadow="xl" radius="md" p="xl" withBorder>
          <Stack gap="lg">
            <div style={{ textAlign: "center" }}>
              <Title order={2}>
                {state === "login" ? "Login" : "Register"}
              </Title>
              <Text c="dimmed" size="sm">
                {state === "login"
                  ? "Access your account"
                  : "Create a new account"}
              </Text>
            </div>

            <SegmentedControl
              value={state}
              onChange={(value) => setState(value as AuthState)}
              fullWidth
              data={[
                { label: "Login", value: "login" },
                { label: "Register", value: "register" },
              ]}
            />

            <AuthForm mode={state} />
          </Stack>
        </Paper>
      </Container>
    </Center>
  );
};

export default Home;