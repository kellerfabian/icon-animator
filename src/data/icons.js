// Popular icons from different react-icons libraries
import {
  FaHeart, FaStar, FaRocket, FaBolt, FaFire, FaGem, FaMoon, FaSun,
  FaCloud, FaSnowflake, FaBell, FaMusic, FaPaperPlane, FaFeather,
  FaCrown, FaMagic, FaGhost, FaSpider, FaLeaf, FaSeedling
} from 'react-icons/fa';

import {
  BiAtom, BiPlanet, BiHappy, BiSad, BiWinkSmile, BiCool,
  BiGame, BiJoystick, BiRocket, BiBomb
} from 'react-icons/bi';

import {
  AiOutlineThunderbolt, AiOutlineHeart, AiOutlineStar,
  AiOutlineSmile, AiOutlineBulb, AiOutlineAlert
} from 'react-icons/ai';

import {
  IoSparkles, IoFlash, IoWater, IoFlame, IoLeaf, IoSnow,
  IoRainy, IoSunny, IoMoon, IoPlanet
} from 'react-icons/io5';

import {
  RiEmotionHappyLine, RiEmotionSadLine, RiEmotionLaughLine,
  RiGhostLine, RiAliensFill, RiRobotLine
} from 'react-icons/ri';

import {
  GiButterfly, GiFlame, GiCrystalBall, GiMagicSwirl,
  GiSparkles, GiStarShuriken, GiMoonBats, GiSunflower,
  GiRocket, GiAlienStare
} from 'react-icons/gi';

export const iconLibraries = {
  'Font Awesome': {
    prefix: 'fa',
    icons: [
      { name: 'Heart', component: FaHeart },
      { name: 'Star', component: FaStar },
      { name: 'Rocket', component: FaRocket },
      { name: 'Bolt', component: FaBolt },
      { name: 'Fire', component: FaFire },
      { name: 'Gem', component: FaGem },
      { name: 'Moon', component: FaMoon },
      { name: 'Sun', component: FaSun },
      { name: 'Cloud', component: FaCloud },
      { name: 'Snowflake', component: FaSnowflake },
      { name: 'Bell', component: FaBell },
      { name: 'Music', component: FaMusic },
      { name: 'PaperPlane', component: FaPaperPlane },
      { name: 'Feather', component: FaFeather },
      { name: 'Crown', component: FaCrown },
      { name: 'Magic', component: FaMagic },
      { name: 'Ghost', component: FaGhost },
      { name: 'Spider', component: FaSpider },
      { name: 'Leaf', component: FaLeaf },
      { name: 'Seedling', component: FaSeedling },
    ]
  },
  'Box Icons': {
    prefix: 'bi',
    icons: [
      { name: 'Atom', component: BiAtom },
      { name: 'Planet', component: BiPlanet },
      { name: 'Happy', component: BiHappy },
      { name: 'Sad', component: BiSad },
      { name: 'WinkSmile', component: BiWinkSmile },
      { name: 'Cool', component: BiCool },
      { name: 'Game', component: BiGame },
      { name: 'Joystick', component: BiJoystick },
      { name: 'Rocket', component: BiRocket },
      { name: 'Bomb', component: BiBomb },
    ]
  },
  'Ant Design': {
    prefix: 'ai',
    icons: [
      { name: 'Thunderbolt', component: AiOutlineThunderbolt },
      { name: 'Heart', component: AiOutlineHeart },
      { name: 'Star', component: AiOutlineStar },
      { name: 'Smile', component: AiOutlineSmile },
      { name: 'Bulb', component: AiOutlineBulb },
      { name: 'Alert', component: AiOutlineAlert },
    ]
  },
  'Ionicons': {
    prefix: 'io',
    icons: [
      { name: 'Sparkles', component: IoSparkles },
      { name: 'Flash', component: IoFlash },
      { name: 'Water', component: IoWater },
      { name: 'Flame', component: IoFlame },
      { name: 'Leaf', component: IoLeaf },
      { name: 'Snow', component: IoSnow },
      { name: 'Rainy', component: IoRainy },
      { name: 'Sunny', component: IoSunny },
      { name: 'Moon', component: IoMoon },
      { name: 'Planet', component: IoPlanet },
    ]
  },
  'Remix Icons': {
    prefix: 'ri',
    icons: [
      { name: 'EmotionHappy', component: RiEmotionHappyLine },
      { name: 'EmotionSad', component: RiEmotionSadLine },
      { name: 'EmotionLaugh', component: RiEmotionLaughLine },
      { name: 'Ghost', component: RiGhostLine },
      { name: 'Aliens', component: RiAliensFill },
      { name: 'Robot', component: RiRobotLine },
    ]
  },
  'Game Icons': {
    prefix: 'gi',
    icons: [
      { name: 'Butterfly', component: GiButterfly },
      { name: 'Flame', component: GiFlame },
      { name: 'CrystalBall', component: GiCrystalBall },
      { name: 'MagicSwirl', component: GiMagicSwirl },
      { name: 'Sparkles', component: GiSparkles },
      { name: 'StarShuriken', component: GiStarShuriken },
      { name: 'MoonBats', component: GiMoonBats },
      { name: 'Sunflower', component: GiSunflower },
      { name: 'Rocket', component: GiRocket },
      { name: 'AlienStare', component: GiAlienStare },
    ]
  },
};

export const getAllIcons = () => {
  const allIcons = [];
  Object.entries(iconLibraries).forEach(([library, { prefix, icons }]) => {
    icons.forEach(icon => {
      allIcons.push({
        ...icon,
        library,
        prefix,
        fullName: `${prefix}${icon.name}`
      });
    });
  });
  return allIcons;
};
