import { useState, useEffect } from "react";
import {
  Box,
  IconButton,
  HStack,
  Text,
  Slider,
  SliderTrack,
  SliderFilledTrack,
  SliderThumb,
  Tooltip,
  VStack,
  Grid,
  Heading,
  useColorModeValue,
  Flex,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import { FaVolumeUp, FaVolumeMute, FaPlay, FaPause } from "react-icons/fa";

// Sound options with their display names and file paths
const SOUND_OPTIONS = [
  { id: "rain", name: "Rain", path: "/assets/sounds/rain.mp3", icon: "🌧️" },
  {
    id: "forest",
    name: "Forest",
    path: "/assets/sounds/forest.mp3",
    icon: "🌲",
  },
  {
    id: "waves",
    name: "Ocean Waves",
    path: "/assets/sounds/waves.mp3",
    icon: "🌊",
  },
  { id: "birds", name: "Birds", path: "/assets/sounds/birds.mp3", icon: "🐦" },
  {
    id: "stream",
    name: "Stream",
    path: "/assets/sounds/stream.mp3",
    icon: "💧",
  },
  {
    id: "fire",
    name: "Crackling Fire",
    path: "/assets/sounds/fire.mp3",
    icon: "🔥",
  },
  {
    id: "wind",
    name: "Gentle Wind",
    path: "/assets/sounds/wind.mp3",
    icon: "💨",
  },
  {
    id: "thunder",
    name: "Distant Thunder",
    path: "/assets/sounds/thunder.mp3",
    icon: "⚡",
  },
];

const AmbientSounds = () => {
  const [activeSound, setActiveSound] = useState(null);
  const [volume, setVolume] = useState(70);
  const [audio, setAudio] = useState(null);

  const cardBg = useColorModeValue("whiteAlpha.200", "whiteAlpha.100");
  const cardHoverBg = useColorModeValue("whiteAlpha.300", "whiteAlpha.200");

  const handleSoundSelect = (sound) => {
    // Stop current sound if playing
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }

    // If selecting the same sound that's already active, just stop it
    if (activeSound && activeSound.id === sound.id) {
      setActiveSound(null);
      setAudio(null);
      return;
    }

    // Play the new sound
    const newAudio = new Audio(sound.path);
    newAudio.loop = true;
    newAudio.volume = volume / 100;
    newAudio.play().catch((error) => {
      console.error("Error playing sound:", error);
    });

    setActiveSound(sound);
    setAudio(newAudio);
  };

  const handleVolumeChange = (newVolume) => {
    setVolume(newVolume);
    if (audio) {
      audio.volume = newVolume / 100;
    }
  };

  const toggleMute = () => {
    if (!audio) return;

    if (audio.volume > 0) {
      audio.volume = 0;
      setVolume(0);
    } else {
      audio.volume = 0.7;
      setVolume(70);
    }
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
            Ambient Sounds
          </Heading>
          <Text color="whiteAlpha.800">
            Create a peaceful environment with calming background sounds
          </Text>
        </Box>

        <Grid
          templateColumns={{
            base: "repeat(2, 1fr)",
            md: "repeat(3, 1fr)",
            lg: "repeat(4, 1fr)",
          }}
          gap={6}
          w="100%"
          maxW="800px"
        >
          {SOUND_OPTIONS.map((sound) => (
            <motion.div
              key={sound.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Box
                bg={cardBg}
                p={4}
                borderRadius="xl"
                boxShadow="md"
                cursor="pointer"
                onClick={() => handleSoundSelect(sound)}
                _hover={{ bg: cardHoverBg }}
                transition="all 0.2s"
                height="140px"
                display="flex"
                flexDirection="column"
                justifyContent="space-between"
                alignItems="center"
                border="1px solid"
                borderColor={
                  activeSound && activeSound.id === sound.id
                    ? "teal.400"
                    : "transparent"
                }
              >
                <Text fontSize="3xl" mb={2}>
                  {sound.icon}
                </Text>
                <Text color="white" fontWeight="medium" textAlign="center">
                  {sound.name}
                </Text>
                <IconButton
                  mt={2}
                  size="sm"
                  aria-label={`Play ${sound.name}`}
                  icon={
                    activeSound && activeSound.id === sound.id ? (
                      <FaPause />
                    ) : (
                      <FaPlay />
                    )
                  }
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSoundSelect(sound);
                  }}
                  colorScheme={
                    activeSound && activeSound.id === sound.id ? "teal" : "gray"
                  }
                  variant={
                    activeSound && activeSound.id === sound.id
                      ? "solid"
                      : "outline"
                  }
                  isRound
                />
              </Box>
            </motion.div>
          ))}
        </Grid>

        {activeSound && (
          <Box
            w="100%"
            maxW="500px"
            bg={cardBg}
            p={5}
            borderRadius="xl"
            boxShadow="md"
            backdropFilter="blur(10px)"
            border="1px solid"
            borderColor="whiteAlpha.200"
          >
            <VStack spacing={4}>
              <Flex w="100%" justify="space-between" align="center">
                <HStack>
                  <Text fontSize="2xl">{activeSound.icon}</Text>
                  <Text color="white" fontWeight="bold">
                    {activeSound.name}
                  </Text>
                </HStack>
                <IconButton
                  aria-label="Volume"
                  icon={volume > 0 ? <FaVolumeUp /> : <FaVolumeMute />}
                  onClick={toggleMute}
                  variant="ghost"
                  color="white"
                  size="sm"
                />
              </Flex>

              <Box w="100%">
                <Text color="white" fontSize="sm" mb={1}>
                  Volume
                </Text>
                <Slider
                  value={volume}
                  onChange={handleVolumeChange}
                  min={0}
                  max={100}
                  step={1}
                  colorScheme="teal"
                >
                  <SliderTrack>
                    <SliderFilledTrack />
                  </SliderTrack>
                  <SliderThumb boxSize={3} />
                </Slider>
              </Box>
            </VStack>
          </Box>
        )}
      </VStack>
    </motion.div>
  );
};

export default AmbientSounds;
