import { useState } from "react";
import {
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  Box,
  Icon,
  useColorModeValue,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import {
  FaClock,
  FaWind,
  FaMusic,
  FaChartLine,
  FaBook,
  FaHeadphones,
} from "react-icons/fa";
import MeditationTimer from "./MeditationTimer";
import BreathingGuide from "./BreathingGuide";
import AmbientSounds from "./AmbientSounds";
import MoodTracker from "./MoodTracker";
import MeditationHistory from "./MeditationHistory";
import GuidedMeditation from "./GuidedMeditation";

const TabNavigation = () => {
  const [tabIndex, setTabIndex] = useState(0);

  // Animation variants for tab panels
  const panelVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  // Custom styling for tabs
  const activeTabBg = useColorModeValue("teal.500", "teal.400");
  const inactiveTabBg = useColorModeValue("whiteAlpha.200", "whiteAlpha.100");
  const tabTextColor = useColorModeValue("white", "white");

  return (
    <Box w="100%" maxW="900px">
      <Tabs
        variant="unstyled"
        index={tabIndex}
        onChange={setTabIndex}
        isFitted
        isLazy
      >
        <TabList
          mb={6}
          bg="whiteAlpha.100"
          borderRadius="full"
          p={1.5}
          boxShadow="0 4px 12px rgba(0, 0, 0, 0.1)"
        >
          <Tab
            borderRadius="full"
            _selected={{ bg: activeTabBg, color: tabTextColor }}
            _hover={{ bg: inactiveTabBg }}
            color={tabTextColor}
            fontWeight="medium"
            py={3}
          >
            <Icon as={FaClock} mr={2} />
            Timer
          </Tab>
          <Tab
            borderRadius="full"
            _selected={{ bg: activeTabBg, color: tabTextColor }}
            _hover={{ bg: inactiveTabBg }}
            color={tabTextColor}
            fontWeight="medium"
            py={3}
          >
            <Icon as={FaWind} mr={2} />
            Breathing
          </Tab>
          <Tab
            borderRadius="full"
            _selected={{ bg: activeTabBg, color: tabTextColor }}
            _hover={{ bg: inactiveTabBg }}
            color={tabTextColor}
            fontWeight="medium"
            py={3}
          >
            <Icon as={FaMusic} mr={2} />
            Sounds
          </Tab>
          <Tab
            borderRadius="full"
            _selected={{ bg: activeTabBg, color: tabTextColor }}
            _hover={{ bg: inactiveTabBg }}
            color={tabTextColor}
            fontWeight="medium"
            py={3}
          >
            <Icon as={FaChartLine} mr={2} />
            Mood
          </Tab>
          <Tab
            borderRadius="full"
            _selected={{ bg: activeTabBg, color: tabTextColor }}
            _hover={{ bg: inactiveTabBg }}
            color={tabTextColor}
            fontWeight="medium"
            py={3}
          >
            <Icon as={FaBook} mr={2} />
            History
          </Tab>
          <Tab
            borderRadius="full"
            _selected={{ bg: activeTabBg, color: tabTextColor }}
            _hover={{ bg: inactiveTabBg }}
            color={tabTextColor}
            fontWeight="medium"
            py={3}
          >
            <Icon as={FaHeadphones} mr={2} />
            Guided
          </Tab>
        </TabList>

        <TabPanels>
          <TabPanel p={0}>
            <motion.div
              variants={panelVariants}
              initial="hidden"
              animate="visible"
              key="timer"
            >
              <MeditationTimer />
            </motion.div>
          </TabPanel>

          <TabPanel p={0}>
            <motion.div
              variants={panelVariants}
              initial="hidden"
              animate="visible"
              key="breathing"
            >
              <BreathingGuide isVisible={tabIndex === 1} />
            </motion.div>
          </TabPanel>

          <TabPanel p={0}>
            <motion.div
              variants={panelVariants}
              initial="hidden"
              animate="visible"
              key="sounds"
            >
              <Box
                height="400px"
                display="flex"
                alignItems="center"
                justifyContent="center"
              >
                <AmbientSounds />
              </Box>
            </motion.div>
          </TabPanel>

          <TabPanel p={0}>
            <motion.div
              variants={panelVariants}
              initial="hidden"
              animate="visible"
              key="mood"
            >
              <MoodTracker />
            </motion.div>
          </TabPanel>

          <TabPanel p={0}>
            <motion.div
              variants={panelVariants}
              initial="hidden"
              animate="visible"
              key="history"
            >
              <MeditationHistory />
            </motion.div>
          </TabPanel>

          <TabPanel p={0}>
            <motion.div
              variants={panelVariants}
              initial="hidden"
              animate="visible"
              key="guided"
            >
              <GuidedMeditation />
            </motion.div>
          </TabPanel>
        </TabPanels>
      </Tabs>
    </Box>
  );
};

export default TabNavigation;
