import { useTheme } from '@/context/ThemeContext';

/**
 * MIU logo that stays readable on light and dark backgrounds.
 *
 * @param {Object} props
 * @param {boolean} [props.onDark] - Set when the background is dark in both themes.
 */
const Logo = ({ onDark = false, alt = 'MIU Logo', ...props }) => {
  const { isDark } = useTheme();
  return <img src={isDark || onDark ? '/MIU-dark.png' : '/MIU.png'} alt={alt} {...props} />;
};

export default Logo;
