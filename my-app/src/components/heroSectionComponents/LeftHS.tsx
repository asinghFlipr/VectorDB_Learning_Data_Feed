import { Title, Text, Button, Group } from "@mantine/core";
import { IconArrowRight } from "@tabler/icons-react";

const LeftHS = () => {
  return (
    <>
      {/* Heading */}
      <Title
        order={1}
        fw={800}
        fz={{ base: 36, md: 56 }}
        lh={1.1}
        c="dark"
        mb="md"
      >
        Build Your Digital <br /> Future
      </Title>

      {/* Description */}
      <Text
        c="dimmed"
        fz={{ base: "md", md: "lg" }}
        maw={600}
        lh={1.7}
        mb="xl"
      >
        Transform your ideas into reality with our innovative solutions.
        We help businesses grow and succeed in the digital world.
      </Text>

      {/* Buttons */}
      <Group gap="md">
        <Button
          size="lg"
          radius="md"
          rightSection={<IconArrowRight size={18} />}
        >
          Get Started
        </Button>

        <Button
          size="lg"
          radius="md"
          variant="outline"
          color="blue"
        >
          Learn More
        </Button>
      </Group>
    </>
  );
};

export default LeftHS;