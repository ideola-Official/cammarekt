import Svg, { Path } from 'react-native-svg';

interface BackArrowIconProps {
  width?: number;
  height?: number;
  color?: string;
}

export default function BackArrowIcon({ width = 24, height = 24, color = '#0A0A0A' }: BackArrowIconProps) {
  return (
    <Svg width={width} height={height} viewBox="0 0 24 24" fill="none">
      <Path d="M14.9981 17.9977L8.99884 11.9984L14.9981 5.99922" stroke={color} strokeWidth="1.99974" strokeLinecap="round" strokeLinejoin="round"/>
    </Svg>
  );
}

