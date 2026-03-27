import { useState, useEffect } from "react";
import {
  Box,
  VStack,
  Text,
  Button,
  HStack,
  useToast,
  Heading,
  SimpleGrid,
  Flex,
  Badge,
  useColorModeValue,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import {
  FaSmile,
  FaMeh,
  FaFrown,
  FaGrinStars,
  FaSadTear,
} from "react-icons/fa";

const MOODS = [
  { icon: FaGrinStars, label: "Great", color: "green.400", value: 5 },
  { icon: FaSmile, label: "Good", color: "teal.400", value: 4 },
  { icon: FaMeh, label: "Neutral", color: "blue.400", value: 3 },
  { icon: FaFrown, label: "Bad", color: "orange.400", value: 2 },
  { icon: FaSadTear, label: "Awful", color: "red.400", value: 1 },
];

const MoodTracker = () => {
  const [selectedMood, setSelectedMood] = useState(null);
  const [moodEntries, setMoodEntries] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const toast = useToast();

  const cardBg = useColorModeValue("whiteAlpha.200", "whiteAlpha.100");
  const cardHoverBg = useColorModeValue("whiteAlpha.300", "whiteAlpha.200");

  // Load mood entries from localStorage on component mount
  useEffect(() => {
    const savedEntries = localStorage.getItem("moodEntries");
    if (savedEntries) {
      setMoodEntries(JSON.parse(savedEntries));
    }
  }, []);

  // Save mood entries to localStorage when they change
  useEffect(() => {
    localStorage.setItem("moodEntries", JSON.stringify(moodEntries));
  }, [moodEntries]);

  const handleMoodSelect = (mood) => {
    setSelectedMood(mood);
  };

  const saveMood = () => {
    if (!selectedMood) {
      toast({
        title: "Please select a mood",
        status: "warning",
        duration: 2000,
        isClosable: true,
      });
      return;
    }

    const newEntry = {
      mood: selectedMood,
      timestamp: new Date().toISOString(),
    };

    setMoodEntries([newEntry, ...moodEntries]);
    setSelectedMood(null);

    toast({
      title: "Mood saved",
      description: "Your mood has been recorded",
      status: "success",
      duration: 2000,
      isClosable: true,
    });
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  const toggleHistory = () => {
    setShowHistory(!showHistory);
  };

  const clearHistory = () => {
    setMoodEntries([]);
    toast({
      title: "History cleared",
      status: "info",
      duration: 2000,
      isClosable: true,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <VStack spacing={8} align="center" w="100%">
        <Box textAlign="center" mb={4}>
          <Heading as="h2" size="lg" color="white" mb={2}>
            Mood Tracker
          </Heading>
          <Text color="whiteAlpha.800">
            Track how you feel before and after your meditation sessions
          </Text>
        </Box>

        <Box
          bg={cardBg}
          p={6}
          borderRadius="xl"
          boxShadow="lg"
          w="100%"
          maxW="600px"
          backdropFilter="blur(10px)"
          border="1px solid"
          borderColor="whiteAlpha.200"
        >
          <VStack spacing={6}>
            <Text fontSize="lg" fontWeight="medium" color="white">
              How are you feeling right now?
            </Text>

            <HStack spacing={4} justify="center" wrap="wrap">
              {MOODS.map((mood) => (
                <motion.div
                  key={mood.label}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    onClick={() => handleMoodSelect(mood)}
                    size="lg"
                    borderRadius="full"
                    bg={
                      selectedMood?.label === mood.label
                        ? mood.color
                        : "whiteAlpha.200"
                    }
                    color={
                      selectedMood?.label === mood.label ? "white" : "white"
                    }
                    _hover={{
                      bg:
                        selectedMood?.label === mood.label
                          ? mood.color
                          : cardHoverBg,
                    }}
                    h="80px"
                    w="80px"
                    flexDirection="column"
                    p={2}
                  >
                    <Box as={mood.icon} fontSize="24px" mb={1} />
                    <Text fontSize="xs">{mood.label}</Text>
                  </Button>
                </motion.div>
              ))}
            </HStack>

            <Button
              colorScheme="teal"
              size="lg"
              onClick={saveMood}
              borderRadius="full"
              w="200px"
              bgGradient="linear(to-r, teal.400, teal.600)"
              _hover={{
                bgGradient: "linear(to-r, teal.500, teal.700)",
              }}
            >
              Save Mood
            </Button>
          </VStack>
        </Box>

        <HStack spacing={4}>
          <Button
            variant="outline"
            colorScheme="teal"
            onClick={toggleHistory}
            borderRadius="full"
          >
            {showHistory ? "Hide History" : "Show History"}
          </Button>
          {moodEntries.length > 0 && (
            <Button
              variant="outline"
              colorScheme="red"
              onClick={clearHistory}
              borderRadius="full"
            >
              Clear History
            </Button>
          )}
        </HStack>

        {showHistory && (
          <Box
            w="100%"
            maxW="600px"
            bg={cardBg}
            p={6}
            borderRadius="xl"
            boxShadow="lg"
            backdropFilter="blur(10px)"
            border="1px solid"
            borderColor="whiteAlpha.200"
          >
            <VStack spacing={4} align="stretch">
              <Heading as="h3" size="md" color="white">
                Mood History
              </Heading>

              {moodEntries.length === 0 ? (
                <Text color="whiteAlpha.700" textAlign="center" py={4}>
                  No mood entries yet
                </Text>
              ) : (
                <SimpleGrid columns={1} spacing={4}>
                  {moodEntries.map((entry, index) => (
                    <Flex
                      key={index}
                      p={4}
                      borderRadius="lg"
                      bg="whiteAlpha.100"
                      justify="space-between"
                      align="center"
                    >
                      <HStack spacing={3}>
                        <Box
                          as={entry.mood.icon}
                          color={entry.mood.color}
                          fontSize="24px"
                        />
                        <Text color="white">{entry.mood.label}</Text>
                      </HStack>
                      <Badge colorScheme="teal" variant="subtle" p={1}>
                        {formatDate(entry.timestamp)}
                      </Badge>
                    </Flex>
                  ))}
                </SimpleGrid>
              )}
            </VStack>
          </Box>
        )}
      </VStack>
    </motion.div>
  );
};

export default MoodTracker;
