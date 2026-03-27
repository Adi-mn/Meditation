import { useState, useEffect } from "react";
import { Box, Text, VStack, Button, HStack } from "@chakra-ui/react";
import { motion, AnimatePresence } from "framer-motion";

const BREATHING_PATTERNS = {
  box: {
    name: "Box Breathing",
    description: "Inhale, hold, exhale, hold - each for 4 seconds",
    sequence: [
      { action: "Inhale", duration: 4000 },
      { action: "Hold", duration: 4000 },
      { action: "Exhale", duration: 4000 },
      { action: "Hold", duration: 4000 },
    ],
  },
  relaxing: {
    name: "Relaxing Breath",
    description: "Inhale for 4, exhale for 6 seconds",
    sequence: [
      { action: "Inhale", duration: 4000 },
      { action: "Exhale", duration: 6000 },
    ],
  },
  energizing: {
    name: "Energizing Breath",
    description: "Quick inhales and exhales to increase energy",
    sequence: [
      { action: "Inhale", duration: 2000 },
      { action: "Exhale", duration: 2000 },
    ],
  },
};

const BreathingGuide = ({ isVisible }) => {
  const [activePattern, setActivePattern] = useState("box");
  const [currentStep, setCurrentStep] = useState(0);
  const [isActive, setIsActive] = useState(false);

  // Reset the animation when pattern changes
  useEffect(() => {
    setCurrentStep(0);
  }, [activePattern]);

  // Control the breathing animation
  useEffect(() => {
    if (!isActive || !isVisible) return;

    const pattern = BREATHING_PATTERNS[activePattern];
    const step = pattern.sequence[currentStep];

    const timer = setTimeout(() => {
      setCurrentStep((prevStep) => (prevStep + 1) % pattern.sequence.length);
    }, step.duration);

    return () => clearTimeout(timer);
  }, [currentStep, isActive, activePattern, isVisible]);

  // Stop the animation when component is hidden
  useEffect(() => {
    if (!isVisible) {
      setIsActive(false);
    }
  }, [isVisible]);

  const toggleActive = () => {
    setIsActive(!isActive);
    setCurrentStep(0);
  };

  const selectPattern = (pattern) => {
    setActivePattern(pattern);
    setIsActive(true);
    setCurrentStep(0);
  };

  if (!isVisible) return null;

  const pattern = BREATHING_PATTERNS[activePattern];
  const step = pattern.sequence[currentStep];

  // Animation variants for the breathing circle
  const circleVariants = {
    inhale: {
      scale: 1.5,
      transition: {
        duration: pattern.sequence[currentStep].duration / 1000,
        ease: "easeInOut",
      },
    },
    exhale: {
      scale: 1,
      transition: {
        duration: pattern.sequence[currentStep].duration / 1000,
        ease: "easeInOut",
      },
    },
    hold: {
      scale: step.action === "Hold" && currentStep === 1 ? 1.5 : 1,
      transition: {
        duration: pattern.sequence[currentStep].duration / 1000,
        ease: "linear",
      },
    },
  };

  return (
    <AnimatePresence>
      <VStack spacing={6} align="center" w="100%">
        <Text fontSize="xl" fontWeight="bold" color="white">
          Breathing Guide
        </Text>

        <Box
          position="relative"
          height="200px"
          width="200px"
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <motion.div
            animate={
              step.action === "Inhale"
                ? "inhale"
                : step.action === "Exhale"
                ? "exhale"
                : "hold"
            }
            variants={circleVariants}
            initial={false}
          >
            <Box
              width="120px"
              height="120px"
              borderRadius="full"
              bg="rgba(80, 227, 194, 0.3)"
              border="2px solid rgba(80, 227, 194, 0.6)"
              display="flex"
              alignItems="center"
              justifyContent="center"
              boxShadow="0 0 15px rgba(80, 227, 194, 0.5)"
            >
              <Text color="white" fontSize="lg" fontWeight="bold">
                {isActive ? step.action : "Start"}
              </Text>
            </Box>
          </motion.div>
        </Box>

        <HStack spacing={4}>
          {Object.keys(BREATHING_PATTERNS).map((key) => (
            <Button
              key={key}
              size="sm"
              colorScheme="teal"
              variant={activePattern === key ? "solid" : "outline"}
              onClick={() => selectPattern(key)}
              borderRadius="full"
            >
              {BREATHING_PATTERNS[key].name}
            </Button>
          ))}
        </HStack>

        <Button
          colorScheme="teal"
          variant="outline"
          size="sm"
          onClick={toggleActive}
          borderRadius="full"
        >
          {isActive ? "Pause" : "Start"}
        </Button>

        <Text fontSize="sm" color="whiteAlpha.800" textAlign="center">
          {pattern.description}
        </Text>
      </VStack>
    </AnimatePresence>
  );
};

export default BreathingGuide;
