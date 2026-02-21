import { createTheme } from "@mantine/core";

const theme = createTheme({
  colors: {
    brand: [
      "#e6f9ff", // 0 (lightest)
      "#b3ecff", // 1
      "#80dfff", // 2
      "#4dd2ff", // 3
      "#1ac6ff", // 4
      "#00bfff", // 5  ← your primaryColor
      "#00a6e6", // 6
      "#008ccc", // 7
      "#0073b3", // 8
      "#005a99", // 9 (darkest)
    ],

    grayCustom: [
      "#f5f5f5",
      "#e6e6e6",
      "#d6d6d6",
      "#c2c2c2",
      "#a9a9a9", // secondaryColor
      "#7b7b7b", // grayLabel
      "#666666",
      "#4d4d4d",
      "#333333",
      "#1a1a1a",
    ],
  },

  primaryColor: "brand", // makes brand the default primary color
});