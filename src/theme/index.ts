import { extendBaseTheme, theme as chakraTheme } from "@chakra-ui/react";
import BespokeStencilLight from "../fonts/BespokeStencil-Light.otf";
import BespokeStencilRegular from "../fonts/BespokeStencil-Regular.otf";
import BespokeStencilMedium from "../fonts/BespokeStencil-Medium.otf";
import BespokeStencilBold from "../fonts/BespokeStencil-Bold.otf";
import BespokeStencilExtrabold from "../fonts/BespokeStencil-Extrabold.otf";
const {
  Alert,
  Stat,
  Tag,
  Button,
  Input,
  FormLabel,
  Heading,
  Menu,
  Divider,
  Table,
  Card,
  Select,
  Modal,
  Textarea,
} = chakraTheme.components;

const theme = extendBaseTheme({
  components: {
    Button,
    Input,
    FormLabel,
    Heading,
    Menu,
    Divider,
    Table,
    Card,
    Select,
    Modal,
    Alert,
    Tag,
    Textarea,
    Stat,
  },
  colors: {
    transparent: "transparent",
    muted: "#FAFAFA",
    orange: "#EDA960",
    secondary: "#F17C8F",
    bg: {
      100: "#F3CFC8",
    },
    text: {
      100: "#3F3F46",
      200: "#1E1E1E",
    },
    custom: {
      lightGray: "#E5E5E5",
      mediumGray: "#A3A3A3",
      darkGray: "#3F3F46",
      black: "#0F0F0F",
      orange: "#FF5A2C",
      blue: "#80C4E9",
      lightBlue: "#DFF0FF",
      primary:"#E3F628"
    },
  },
  styles: {
    global: {
      "@font-face": [
        {
          fontFamily: "BespokeStencil",
          src: `url(${BespokeStencilLight}) format('opentype')`,
          fontWeight: 300,
        },
        {
          fontFamily: "BespokeStencil",
          src: `url(${BespokeStencilRegular}) format('opentype')`,
          fontWeight: 400,
        },
        {
          fontFamily: "BespokeStencil",
          src: `url(${BespokeStencilMedium}) format('opentype')`,
          fontWeight: 500,
        },
        {
          fontFamily: "BespokeStencil",
          src: `url(${BespokeStencilBold}) format('opentype')`,
          fontWeight: 700,
        },
        {
          fontFamily: "BespokeStencil",
          src: `url(${BespokeStencilExtrabold}) format('opentype')`,
          fontWeight: 800,
        },
      ],
    },
  },
  fonts: {
    body: `'Open Sans', sans-serif`,
    bespokestencil: `'BespokeStencil', sans-serif`,
    chillax: `'Chillax', sans-serif`,
  },
});

export default theme;
