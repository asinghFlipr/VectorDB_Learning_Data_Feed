import { Box, Image } from "@mantine/core";

const RightHS = () => {
  return (
    <Box
      w="100%"
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
      px={{ base: 0, sm: "md", md: "lg" }} // responsive side spacing
      py={{ base: 20, md: 40 }} // responsive vertical spacing
    >
      <Image
        src="https://images.unsplash.com/photo-1718220216044-006f43e3a9b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzcxMTIzODc2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        alt="Hero image"
        radius="xl"
        fit="cover"
        w="100%" // full width fluid
        maw={{ base: 320, sm: 500, md: 650, lg: 750 }} // responsive max width
        styles={{
          root: {
            borderRadius: 20,
            boxShadow: "0 25px 60px rgba(0, 0, 0, 0.08)", // soft shadow
          },
        }}
      />
    </Box>
  );
};

export default RightHS;