import { Card, Text, ThemeIcon, Stack } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import type { ReactNode } from "react";

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
}

const ChooseUs = ({ icon, title, description }: FeatureCardProps) => {
  const isMobile = useMediaQuery("(max-width: 768px)");

  return (
    <Card
      radius="xl"
      p={isMobile ? "lg" : "xl"} // ✅ no responsive object
      withBorder
      h="100%"
      style={{
        backgroundColor: "#f1f3f5",
        borderColor: "#e0e0e0",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
      }}
    >
      <Stack gap={isMobile ? "xs" : "sm"}>
        <ThemeIcon
          size={isMobile ? 36 : 40} // responsive without TS error
          radius="md"
          variant="light"
          color="blue"
        >
          {icon}
        </ThemeIcon>

        <Text fw={600} fz={isMobile ? "md" : "lg"}>
          {title}
        </Text>

        <Text c="dimmed" fz={isMobile ? "sm" : "md"} lh={1.6}>
          {description}
        </Text>
      </Stack>
    </Card>
  );
};

export default ChooseUs;