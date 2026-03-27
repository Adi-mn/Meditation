import { useState, useRef, useEffect } from "react";
import {
  Box,
  VStack,
  Text,
  Heading,
  SimpleGrid,
  Flex,
  Badge,
  Button,
  Image,
  useColorModeValue,
  IconButton,
  Slider,
  SliderTrack,
  SliderFilledTrack,
  SliderThumb,
  HStack,
  Progress,
  useToast,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import {
  FaPlay,
  FaPause,
  FaVolumeUp,
  FaVolumeMute,
  FaForward,
  FaBackward,
  FaHeart,
  FaRegHeart,
} from "react-icons/fa";

// Sample guided meditation data
const GUIDED_MEDITATIONS = [
  {
    id: 1,
    title: "Mindful Breathing",
    description: "Focus on your breath to calm your mind and body",
    duration: "10 min",
    category: "Beginner",
    imageSrc:
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    audioSrc: "/assets/sounds/meditation1.mp3", // This would be a real audio file in production
  },
  {
    id: 2,
    title: "Body Scan Relaxation",
    description: "Release tension throughout your body with this guided scan",
    duration: "15 min",
    category: "Stress Relief",
    imageSrc:
      "https://images.unsplash.com/photo-1474418397713-2f1091953b6a?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    audioSrc: "/assets/sounds/meditation2.mp3",
  },
  {
    id: 3,
    title: "Loving-Kindness",
    description: "Cultivate compassion for yourself and others",
    duration: "12 min",
    category: "Emotional Well-being",
    imageSrc:
      "https://images.unsplash.com/photo-1531171074112-291d5807273d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    audioSrc: "/assets/sounds/meditation3.mp3",
  },
  {
    id: 4,
    title: "Deep Sleep",
    description: "Prepare your mind and body for restful sleep",
    duration: "20 min",
    category: "Sleep",
    imageSrc:
      "https://images.unsplash.com/photo-1455642305367-68834a9d8052?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    audioSrc: "/assets/sounds/meditation4.mp3",
  },
  {
    id: 5,
    title: "Morning Energizer",
    description: "Start your day with clarity and positive energy",
    duration: "8 min",
    category: "Energy",
    imageSrc:
      "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    audioSrc: "/assets/sounds/meditation5.mp3",
  },
  {
    id: 6,
    title: "Anxiety Relief",
    description: "Calm anxious thoughts and find your center",
    duration: "15 min",
    category: "Anxiety",
    imageSrc:
      "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    audioSrc: "/assets/sounds/meditation6.mp3",
  },
];

const GuidedMeditation = () => {
  const [selectedMeditation, setSelectedMeditation] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(70);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [favorites, setFavorites] = useState([]);
  const audioRef = useRef(null);
  const toast = useToast();

  const cardBg = useColorModeValue("whiteAlpha.200", "whiteAlpha.100");
  const cardHoverBg = useColorModeValue("whiteAlpha.300", "whiteAlpha.200");
  const playerBg = useColorModeValue("whiteAlpha.300", "whiteAlpha.200");

  // Load favorites from localStorage
  useEffect(() => {
    const savedFavorites = localStorage.getItem("meditationFavorites");
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  // Save favorites to localStorage when they change
  useEffect(() => {
    localStorage.setItem("meditationFavorites", JSON.stringify(favorites));
  }, [favorites]);

  // Handle audio events
  useEffect(() => {
    if (!audioRef.current) return;

    const audio = audioRef.current;

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
      audio.currentTime = 0;
    };

    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("ended", handleEnded);
    };
  }, [audioRef.current]);

  // For demo purposes, we'll simulate audio playback since we don't have actual audio files
  useEffect(() => {
    if (!selectedMeditation || !isPlaying) return;

    let interval;
    // Simulate audio playback with a timer
    interval = setInterval(() => {
      setCurrentTime((prevTime) => {
        // Convert duration string (e.g., "10 min") to seconds
        const durationInMinutes = parseInt(selectedMeditation.duration);
        const totalSeconds = durationInMinutes * 60;

        if (prevTime >= totalSeconds) {
          clearInterval(interval);
          setIsPlaying(false);
          return 0;
        }
        return prevTime + 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [selectedMeditation, isPlaying]);

  const handleSelectMeditation = (meditation) => {
    // Stop current audio if playing
    if (isPlaying) {
      setIsPlaying(false);
      if (audioRef.current) {
        audioRef.current.pause();
      }
    }

    setSelectedMeditation(meditation);
    setCurrentTime(0);

    // In a real app, we would load the audio file here
    // Since we don't have actual audio files, we'll simulate it
    toast({
      title: `Selected: ${meditation.title}`,
      description: "Audio would load in a real app",
      status: "info",
      duration: 2000,
      isClosable: true,
    });
  };

  const togglePlayPause = () => {
    if (!selectedMeditation) return;

    setIsPlaying(!isPlaying);

    // In a real app, we would play/pause the audio
    // Since we're simulating, we'll just show a toast
    if (!isPlaying) {
      toast({
        title: `Playing: ${selectedMeditation.title}`,
        status: "info",
        duration: 1000,
        isClosable: true,
      });
    }
  };

  const handleVolumeChange = (newVolume) => {
    setVolume(newVolume);
    // In a real app, we would set the audio volume
  };

  const toggleMute = () => {
    if (volume > 0) {
      setVolume(0);
    } else {
      setVolume(70);
    }
  };

  const handleSeek = (newTime) => {
    setCurrentTime(newTime);
    // In a real app, we would set the audio currentTime
  };

  const formatTime = (timeInSeconds) => {
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = Math.floor(timeInSeconds % 60);
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  const toggleFavorite = (meditation) => {
    const isFavorite = favorites.some((fav) => fav.id === meditation.id);

    if (isFavorite) {
      setFavorites(favorites.filter((fav) => fav.id !== meditation.id));
      toast({
        title: `Removed from favorites`,
        status: "info",
        duration: 1000,
        isClosable: true,
      });
    } else {
      setFavorites([...favorites, meditation]);
      toast({
        title: `Added to favorites`,
        status: "success",
        duration: 1000,
        isClosable: true,
      });
    }
  };

  const isFavorite = (meditation) => {
    return favorites.some((fav) => fav.id === meditation.id);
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
            Guided Meditations
          </Heading>
          <Text color="whiteAlpha.800">
            Follow along with expert-led meditation sessions
          </Text>
        </Box>

        {selectedMeditation && (
          <Box
            w="100%"
            maxW="800px"
            bg={playerBg}
            p={6}
            borderRadius="xl"
            boxShadow="lg"
            backdropFilter="blur(10px)"
            border="1px solid"
            borderColor="whiteAlpha.200"
          >
            <VStack spacing={4}>
              <Flex w="100%" justify="space-between" align="center">
                <VStack align="start" spacing={0}>
                  <Heading as="h3" size="md" color="white">
                    {selectedMeditation.title}
                  </Heading>
                  <Text color="whiteAlpha.800" fontSize="sm">
                    {selectedMeditation.category} ·{" "}
                    {selectedMeditation.duration}
                  </Text>
                </VStack>
                <IconButton
                  icon={
                    isFavorite(selectedMeditation) ? (
                      <FaHeart />
                    ) : (
                      <FaRegHeart />
                    )
                  }
                  aria-label="Favorite"
                  variant="ghost"
                  color={isFavorite(selectedMeditation) ? "red.400" : "white"}
                  onClick={() => toggleFavorite(selectedMeditation)}
                />
              </Flex>

              <Box w="100%">
                <Slider
                  aria-label="seek-slider"
                  value={currentTime}
                  min={0}
                  max={duration || parseInt(selectedMeditation.duration) * 60}
                  onChange={handleSeek}
                  colorScheme="teal"
                >
                  <SliderTrack>
                    <SliderFilledTrack />
                  </SliderTrack>
                  <SliderThumb boxSize={3} />
                </Slider>
                <Flex
                  justify="space-between"
                  w="100%"
                  fontSize="xs"
                  color="whiteAlpha.800"
                  mt={1}
                >
                  <Text>{formatTime(currentTime)}</Text>
                  <Text>
                    {formatTime(
                      duration || parseInt(selectedMeditation.duration) * 60
                    )}
                  </Text>
                </Flex>
              </Box>

              <HStack spacing={4} justify="center" w="100%">
                <IconButton
                  icon={<FaBackward />}
                  aria-label="Previous"
                  variant="ghost"
                  color="white"
                  isDisabled
                />
                <IconButton
                  icon={isPlaying ? <FaPause /> : <FaPlay />}
                  aria-label={isPlaying ? "Pause" : "Play"}
                  onClick={togglePlayPause}
                  colorScheme="teal"
                  size="lg"
                  isRound
                />
                <IconButton
                  icon={<FaForward />}
                  aria-label="Next"
                  variant="ghost"
                  color="white"
                  isDisabled
                />
              </HStack>

              <HStack spacing={2} w="100%" justify="flex-end">
                <IconButton
                  icon={volume > 0 ? <FaVolumeUp /> : <FaVolumeMute />}
                  aria-label="Toggle mute"
                  variant="ghost"
                  color="white"
                  size="sm"
                  onClick={toggleMute}
                />
                <Box w="100px">
                  <Slider
                    aria-label="volume-slider"
                    value={volume}
                    min={0}
                    max={100}
                    onChange={handleVolumeChange}
                    colorScheme="teal"
                    size="sm"
                  >
                    <SliderTrack>
                      <SliderFilledTrack />
                    </SliderTrack>
                    <SliderThumb boxSize={2} />
                  </Slider>
                </Box>
              </HStack>

              {isPlaying && (
                <Progress
                  value={
                    (currentTime /
                      (duration ||
                        parseInt(selectedMeditation.duration) * 60)) *
                    100
                  }
                  size="xs"
                  colorScheme="teal"
                  w="100%"
                  borderRadius="full"
                  isAnimated
                />
              )}
            </VStack>
          </Box>
        )}

        <SimpleGrid
          columns={{ base: 1, md: 2, lg: 3 }}
          spacing={6}
          w="100%"
          maxW="900px"
        >
          {GUIDED_MEDITATIONS.map((meditation) => (
            <motion.div
              key={meditation.id}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              <Box
                bg={cardBg}
                borderRadius="lg"
                overflow="hidden"
                boxShadow="md"
                cursor="pointer"
                onClick={() => handleSelectMeditation(meditation)}
                position="relative"
                _hover={{ bg: cardHoverBg }}
                transition="all 0.2s"
                h="100%"
              >
                <Box position="relative" h="150px" overflow="hidden">
                  <Image
                    src={meditation.imageSrc}
                    alt={meditation.title}
                    objectFit="cover"
                    w="100%"
                    h="100%"
                  />
                  <Box position="absolute" top={2} right={2} zIndex={2}>
                    <IconButton
                      icon={
                        isFavorite(meditation) ? <FaHeart /> : <FaRegHeart />
                      }
                      aria-label="Favorite"
                      size="sm"
                      isRound
                      variant="solid"
                      colorScheme={isFavorite(meditation) ? "red" : "gray"}
                      opacity={0.8}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(meditation);
                      }}
                    />
                  </Box>
                </Box>
                <VStack
                  p={4}
                  align="start"
                  spacing={2}
                  h="calc(100% - 150px)"
                  justify="space-between"
                >
                  <Box>
                    <Heading as="h3" size="sm" color="white" mb={1}>
                      {meditation.title}
                    </Heading>
                    <Text color="whiteAlpha.800" fontSize="sm" noOfLines={2}>
                      {meditation.description}
                    </Text>
                  </Box>
                  <Flex justify="space-between" w="100%" align="center">
                    <Badge colorScheme="teal" variant="subtle">
                      {meditation.category}
                    </Badge>
                    <Text color="whiteAlpha.800" fontSize="xs">
                      {meditation.duration}
                    </Text>
                  </Flex>
                </VStack>
              </Box>
            </motion.div>
          ))}
        </SimpleGrid>

        {/* Hidden audio element for real implementation */}
        <audio ref={audioRef} style={{ display: "none" }} />
      </VStack>
    </motion.div>
  );
};

export default GuidedMeditation;
