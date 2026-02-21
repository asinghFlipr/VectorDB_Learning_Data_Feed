import { Box, Grid } from "@mantine/core";
import LeftHS from "./heroSectionComponents/LeftHS";
import RightHS from "./heroSectionComponents/RightHS";

const HeroSection = () => {
  return (
    <Box bg="#eef1f4" py={{ base: 60, md: 100 }}>
      <Box mx="auto" w="90%" maw={1200}>
        <Grid
          align="center"
          gutter={{ base: 40, md: 60 }}
        >
          {/* Image - comes first on mobile */}
          <Grid.Col
            span={{ base: 12, md: 6 }}
            order={{ base: 1, md: 2 }}
          >
            <RightHS />
          </Grid.Col>

          {/* Text Section */}
          <Grid.Col
            span={{ base: 12, md: 6 }}
            order={{ base: 2, md: 1 }}
          >
            <LeftHS />
          </Grid.Col>
        </Grid>
      </Box>
    </Box>
  );
};

export default HeroSection;