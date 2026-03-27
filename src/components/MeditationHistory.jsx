import { useState, useEffect } from "react";
import {
  Box,
  VStack,
  Text,
  Heading,
  SimpleGrid,
  Flex,
  Badge,
  Progress,
  HStack,
  Button,
  useColorModeValue,
  Icon,
  Stat,
  StatLabel,
  StatNumber,
  StatGroup,
  StatHelpText,
  Divider,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import {
  FaCalendarAlt,
  FaFire,
  FaMedal,
  FaClock,
  FaTrash,
} from "react-icons/fa";

const MeditationHistory = () => {
  const [sessions, setSessions] = useState([]);
  const [stats, setStats] = useState({
    totalSessions: 0,
    totalMinutes: 0,
    longestStreak: 0,
    currentStreak: 0,
  });

  const cardBg = useColorModeValue("whiteAlpha.200", "whiteAlpha.100");
  const statCardBg = useColorModeValue("whiteAlpha.300", "whiteAlpha.200");

  // Load sessions from localStorage on component mount
  useEffect(() => {
    const savedSessions = localStorage.getItem("meditationSessions");
    if (savedSessions) {
      setSessions(JSON.parse(savedSessions));
    }
  }, []);

  // Calculate stats whenever sessions change
  useEffect(() => {
    if (sessions.length === 0) {
      setStats({
        totalSessions: 0,
        totalMinutes: 0,
        longestStreak: 0,
        currentStreak: 0,
      });
      return;
    }

    // Sort sessions by date
    const sortedSessions = [...sessions].sort(
      (a, b) => new Date(b.date) - new Date(a.date)
    );

    // Calculate total minutes
    const totalMinutes = sortedSessions.reduce(
      (total, session) => total + session.duration / 60,
      0
    );

    // Calculate streaks
    let currentStreak = 0;
    let longestStreak = 0;
    let lastDate = null;

    // Group sessions by date (to handle multiple sessions in a day)
    const sessionsByDate = {};
    sortedSessions.forEach((session) => {
      const dateStr = new Date(session.date).toDateString();
      sessionsByDate[dateStr] = true;
    });

    // Convert to array of dates
    const dates = Object.keys(sessionsByDate).map(
      (dateStr) => new Date(dateStr)
    );
    dates.sort((a, b) => b - a); // Sort in descending order

    // Calculate current streak
    const today = new Date().toDateString();
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toDateString();

    // Check if meditated today or yesterday to start the streak
    if (sessionsByDate[today] || sessionsByDate[yesterdayStr]) {
      currentStreak = 1;
      lastDate = sessionsByDate[today]
        ? new Date(today)
        : new Date(yesterdayStr);

      // Count backwards from last meditation date
      for (let i = 1; i < dates.length; i++) {
        const currentDate = dates[i];
        const expectedDate = new Date(lastDate);
        expectedDate.setDate(expectedDate.getDate() - 1);

        if (currentDate.toDateString() === expectedDate.toDateString()) {
          currentStreak++;
          lastDate = currentDate;
        } else {
          break;
        }
      }
    }

    // Calculate longest streak
    let tempStreak = 1;
    lastDate = dates[0];

    for (let i = 1; i < dates.length; i++) {
      const currentDate = dates[i];
      const expectedDate = new Date(lastDate);
      expectedDate.setDate(expectedDate.getDate() - 1);

      if (currentDate.toDateString() === expectedDate.toDateString()) {
        tempStreak++;
        lastDate = currentDate;
      } else {
        if (tempStreak > longestStreak) {
          longestStreak = tempStreak;
        }
        tempStreak = 1;
        lastDate = currentDate;
      }
    }

    // Update longest streak if the last calculated streak is the longest
    if (tempStreak > longestStreak) {
      longestStreak = tempStreak;
    }

    setStats({
      totalSessions: sessions.length,
      totalMinutes: Math.round(totalMinutes),
      longestStreak,
      currentStreak,
    });
  }, [sessions]);

  const formatDate = (dateString) => {
    const options = { weekday: "short", month: "short", day: "numeric" };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const formatTime = (dateString) => {
    return new Date(dateString).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatDuration = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    return `${minutes} min`;
  };

  const clearHistory = () => {
    if (confirm("Are you sure you want to clear your meditation history?")) {
      setSessions([]);
      localStorage.removeItem("meditationSessions");
    }
  };

  // Add a mock session for demonstration purposes
  const addMockSession = () => {
    const mockDurations = [300, 600, 900, 1200];
    const randomDuration =
      mockDurations[Math.floor(Math.random() * mockDurations.length)];

    // Generate a random date within the last 10 days
    const randomDate = new Date();
    randomDate.setDate(randomDate.getDate() - Math.floor(Math.random() * 10));

    const newSession = {
      id: Date.now(),
      date: randomDate.toISOString(),
      duration: randomDuration,
      completed: true,
    };

    const updatedSessions = [newSession, ...sessions];
    setSessions(updatedSessions);
    localStorage.setItem("meditationSessions", JSON.stringify(updatedSessions));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <VStack spacing={8} align="center" w="100%">
        <Box textAlign="center" mb={2}>
          <Heading as="h2" size="lg" color="white" mb={2}>
            Meditation History
          </Heading>
          <Text color="whiteAlpha.800">
            Track your meditation journey and progress
          </Text>
        </Box>

        <StatGroup
          w="100%"
          maxW="800px"
          display="grid"
          gridTemplateColumns={{ base: "repeat(2, 1fr)", md: "repeat(4, 1fr)" }}
          gap={4}
        >
          <Stat
            bg={statCardBg}
            p={4}
            borderRadius="lg"
            boxShadow="md"
            backdropFilter="blur(10px)"
          >
            <StatLabel
              color="whiteAlpha.800"
              display="flex"
              alignItems="center"
            >
              <Icon as={FaCalendarAlt} mr={2} />
              Total Sessions
            </StatLabel>
            <StatNumber color="white" fontSize="2xl">
              {stats.totalSessions}
            </StatNumber>
          </Stat>

          <Stat
            bg={statCardBg}
            p={4}
            borderRadius="lg"
            boxShadow="md"
            backdropFilter="blur(10px)"
          >
            <StatLabel
              color="whiteAlpha.800"
              display="flex"
              alignItems="center"
            >
              <Icon as={FaClock} mr={2} />
              Total Minutes
            </StatLabel>
            <StatNumber color="white" fontSize="2xl">
              {stats.totalMinutes}
            </StatNumber>
          </Stat>

          <Stat
            bg={statCardBg}
            p={4}
            borderRadius="lg"
            boxShadow="md"
            backdropFilter="blur(10px)"
          >
            <StatLabel
              color="whiteAlpha.800"
              display="flex"
              alignItems="center"
            >
              <Icon as={FaFire} mr={2} />
              Current Streak
            </StatLabel>
            <StatNumber color="white" fontSize="2xl">
              {stats.currentStreak} days
            </StatNumber>
          </Stat>

          <Stat
            bg={statCardBg}
            p={4}
            borderRadius="lg"
            boxShadow="md"
            backdropFilter="blur(10px)"
          >
            <StatLabel
              color="whiteAlpha.800"
              display="flex"
              alignItems="center"
            >
              <Icon as={FaMedal} mr={2} />
              Longest Streak
            </StatLabel>
            <StatNumber color="white" fontSize="2xl">
              {stats.longestStreak} days
            </StatNumber>
          </Stat>
        </StatGroup>

        <Box
          w="100%"
          maxW="800px"
          bg={cardBg}
          p={6}
          borderRadius="xl"
          boxShadow="lg"
          backdropFilter="blur(10px)"
          border="1px solid"
          borderColor="whiteAlpha.200"
        >
          <VStack spacing={4} align="stretch">
            <Flex justify="space-between" align="center">
              <Heading as="h3" size="md" color="white">
                Recent Sessions
              </Heading>
              <HStack>
                {/* For demo purposes only - would be removed in production */}
                <Button
                  size="sm"
                  colorScheme="teal"
                  variant="outline"
                  onClick={addMockSession}
                  borderRadius="full"
                >
                  Add Demo Session
                </Button>
                {sessions.length > 0 && (
                  <Button
                    size="sm"
                    colorScheme="red"
                    variant="outline"
                    onClick={clearHistory}
                    borderRadius="full"
                    leftIcon={<FaTrash />}
                  >
                    Clear
                  </Button>
                )}
              </HStack>
            </Flex>

            <Divider borderColor="whiteAlpha.300" />

            {sessions.length === 0 ? (
              <Text color="whiteAlpha.700" textAlign="center" py={4}>
                No meditation sessions recorded yet
              </Text>
            ) : (
              <SimpleGrid columns={1} spacing={4}>
                {sessions
                  .sort((a, b) => new Date(b.date) - new Date(a.date))
                  .slice(0, 10)
                  .map((session) => (
                    <Flex
                      key={session.id}
                      p={4}
                      borderRadius="lg"
                      bg="whiteAlpha.100"
                      justify="space-between"
                      align="center"
                      flexWrap={{ base: "wrap", md: "nowrap" }}
                      gap={2}
                    >
                      <VStack align="start" spacing={0} flex="1">
                        <HStack>
                          <Badge colorScheme="teal" variant="subtle" p={1}>
                            {formatDate(session.date)}
                          </Badge>
                          <Text color="whiteAlpha.700" fontSize="sm">
                            {formatTime(session.date)}
                          </Text>
                        </HStack>
                        <Text color="white" fontWeight="medium" mt={1}>
                          {formatDuration(session.duration)}
                        </Text>
                      </VStack>

                      <Box
                        w={{ base: "100%", md: "50%" }}
                        mt={{ base: 2, md: 0 }}
                      >
                        <Progress
                          value={100}
                          size="sm"
                          colorScheme="teal"
                          borderRadius="full"
                          isAnimated
                        />
                      </Box>
                    </Flex>
                  ))}
              </SimpleGrid>
            )}
          </VStack>
        </Box>
      </VStack>
    </motion.div>
  );
};

export default MeditationHistory;
