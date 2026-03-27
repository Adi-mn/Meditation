import {
  ChakraProvider,
  Box,
  Container,
  Heading,
  Text,
  VStack,
  Flex,
  useColorModeValue,
  ColorModeScript,
  theme,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import TabNavigation from "./components/TabNavigation";
import ThemeToggle from "./components/ThemeToggle";
import ParticleBackground from "./components/ParticleBackground";
import AmbientSounds from "./components/AmbientSounds";

// Custom theme with color mode config
theme.config = {
  initialColorMode: "dark",
  useSystemColorMode: false,
};

function App() {
  const bgGradient = useColorModeValue(
    "linear-gradient(135deg, #2C7A7B, #285E61, #234E52)",
    "linear-gradient(135deg, #1A202C, #2D3748, #171923)"
  );

  return (
    <ChakraProvider theme={theme}>
      <ColorModeScript initialColorMode={theme.config.initialColorMode} />
      <Box
        minH="100vh"
        w="100vw"
        position="fixed"
        top={0}
        left={0}
        display="flex"
        alignItems="center"
        justifyContent="center"
        backgroundImage={bgGradient}
        overflow="hidden"
      >
        <ParticleBackground />

        <Flex position="absolute" top={4} right={4} zIndex={10}>
          <ThemeToggle />
        </Flex>

        <Container maxW="container.xl" centerContent py={8}>
          <VStack spacing={8} align="center" w="100%">
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
              style={{ width: "100%", textAlign: "center" }}
            >
              <Heading
                as="h1"
                size="2xl"
                color="white"
                textAlign="center"
                mb={2}
                bgGradient="linear(to-r, teal.200, teal.400, teal.200)"
                bgClip="text"
                letterSpacing="tight"
              >
                Meditate
              </Heading>
              <Text
                color="whiteAlpha.900"
                fontSize="xl"
                textAlign="center"
                mb={8}
                maxW="600px"
                mx="auto"
              >
                Take a moment to breathe and relax. Find your inner peace
              </Text>
            </motion.div>

            <Box
              w="100%"
              borderRadius="xl"
              overflow="hidden"
              backdropFilter="blur(10px)"
              bg="rgba(255, 255, 255, 0.05)"
              border="1px solid"
              borderColor="whiteAlpha.200"
              p={{ base: 4, md: 6 }}
              boxShadow="0 8px 32px rgba(0, 0, 0, 0.1)"
            >
              <TabNavigation />
            </Box>
          </VStack>
        </Container>
      </Box>
    </ChakraProvider>
  );
}

export default App;
