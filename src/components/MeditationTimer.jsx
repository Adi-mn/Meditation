import { useState, useEffect } from "react";
import {
  Box,
  Button,
  Text,
  VStack,
  HStack,
  CircularProgress,
  CircularProgressLabel,
  useToast,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import { FaPlay, FaPause, FaRedo } from "react-icons/fa";

const MeditationTimer = () => {
  const [selectedTime, setSelectedTime] = useState(300);
  const [time, setTime] = useState(selectedTime);
  const [isRunning, setIsRunning] = useState(false);
  const [progress, setProgress] = useState(100);
  const toast = useToast();

  const timeOptions = [
    { label: "5m", value: 300 },
    { label: "10m", value: 600 },
    { label: "15m", value: 900 },
    { label: "20m", value: 1200 },
    { label: "30m", value: 1800 },
  ];

  useEffect(() => {
    let interval;
    if (isRunning && time > 0) {
      interval = setInterval(() => {
        setTime((prevTime) => {
          const newTime = prevTime - 1;
          setProgress((newTime / 300) * 100);
          return newTime;
        });
      }, 1000);
    } else if (time === 0) {
      setIsRunning(false);
    }
    return () => clearInterval(interval);
  }, [isRunning, time]);

  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    setTime(selectedTime);
    setProgress(100);
    setIsRunning(false);
  };

  const selectTime = (seconds) => {
    if (isRunning) {
      toast({
        title: "Please pause the timer first",
        status: "warning",
        duration: 2000,
        isClosable: true,
      });
      return;
    }
    setSelectedTime(seconds);
    setTime(seconds);
    setProgress(100);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <VStack spacing={8} align="center">
        <HStack spacing={4} mb={4}>
          {timeOptions.map((option) => (
            <motion.div
              key={option.value}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                size="md"
                variant={selectedTime === option.value ? "solid" : "outline"}
                colorScheme="teal"
                onClick={() => selectTime(option.value)}
                borderRadius="full"
                px={6}
                _hover={{
                  bg:
                    selectedTime === option.value
                      ? "teal.500"
                      : "whiteAlpha.200",
                }}
              >
                {option.label}
              </Button>
            </motion.div>
          ))}
        </HStack>

        <Box position="relative" w={350} h={350}>
          <motion.div
            animate={{
              rotate: isRunning ? 360 : 0,
            }}
            transition={{
              duration: 60,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <CircularProgress
              value={progress}
              size="350px"
              thickness="4px"
              color="teal.200"
              trackColor="whiteAlpha.200"
              capIsRound
            >
              <CircularProgressLabel>
                <VStack spacing={2}>
                  <Text
                    fontSize="6xl"
                    fontWeight="bold"
                    color="white"
                    fontFamily="mono"
                  >
                    {formatTime(time)}
                  </Text>
                  <Text fontSize="sm" color="whiteAlpha.700">
                    {isRunning ? "Breathe..." : "Ready to begin"}
                  </Text>
                </VStack>
              </CircularProgressLabel>
            </CircularProgress>
          </motion.div>
        </Box>

        <HStack spacing={6}>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              colorScheme="teal"
              size="lg"
              onClick={toggleTimer}
              borderRadius="full"
              w="160px"
              h="60px"
              fontSize="xl"
              leftIcon={isRunning ? <FaPause /> : <FaPlay />}
              bgGradient="linear(to-r, teal.400, teal.600)"
              _hover={{
                bgGradient: "linear(to-r, teal.500, teal.700)",
              }}
            >
              {isRunning ? "Pause" : "Start"}
            </Button>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              variant="outline"
              size="lg"
              onClick={resetTimer}
              borderRadius="full"
              w="160px"
              h="60px"
              fontSize="xl"
              leftIcon={<FaRedo />}
              borderColor="whiteAlpha.400"
              color="whiteAlpha.900"
              _hover={{
                bg: "whiteAlpha.100",
              }}
            >
              Reset
            </Button>
          </motion.div>
        </HStack>
      </VStack>
    </motion.div>
  );
};

export default MeditationTimer;
