import { useColorMode, IconButton, Tooltip } from "@chakra-ui/react";
import { FaSun, FaMoon } from "react-icons/fa";
import { motion } from "framer-motion";

const ThemeToggle = () => {
  const { colorMode, toggleColorMode } = useColorMode();

  return (
    <Tooltip
      label={colorMode === "dark" ? "Light mode" : "Dark mode"}
      placement="bottom"
    >
      <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
        <IconButton
          aria-label="Toggle theme"
          icon={colorMode === "dark" ? <FaSun /> : <FaMoon />}
          onClick={toggleColorMode}
          variant="ghost"
          color="white"
          fontSize="20px"
          _hover={{ bg: "whiteAlpha.200" }}
          _active={{ bg: "whiteAlpha.300" }}
          isRound
        />
      </motion.div>
    </Tooltip>
  );
};

export default ThemeToggle;
