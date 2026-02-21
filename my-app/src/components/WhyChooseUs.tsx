import { Box, Grid, Title, Text, Stack } from "@mantine/core";
import { featuresData } from "../data/featuresData";
import ChooseUs from "./card/ChooseUs";

const WhyChooseUs = () => {
  return (
    <Box bg="#eef1f4" py={80}>
      <Box mx="auto" w="90%" maw={1200}>
        {/* Section Heading */}
        <Stack align="center" mb={50}>
          <Title order={2} fw={700}>
            Why Choose Us
          </Title>

          <Text c="dimmed" ta="center" maw={600}>
            Discover the features that make us the best choice for your business
          </Text>
        </Stack>

        {/* Responsive Grid (Mantine v7 correct syntax) */}
        <Grid gutter="lg">
          {featuresData.map((feature, index) => (
            <Grid.Col
              key={index}
              span={{ base: 12, sm: 6, md: 4 }} // ✅ Correct for v7
            >
              <ChooseUs {...feature} />
            </Grid.Col>
          ))}
        </Grid>
      </Box>
    </Box>
  );
};

export default WhyChooseUs;