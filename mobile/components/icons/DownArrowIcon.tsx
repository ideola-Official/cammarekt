import Svg, { Path } from 'react-native-svg';

interface DownArrowIconProps {
  width?: number;
  height?: number;
  color?: string;
}

export default function DownArrowIcon({ width = 16, height = 16, color = '#0A0A0A' }: DownArrowIconProps) {
  return (
    <Svg width={width} height={height} viewBox="0 0 16 16" fill="none">
      <Path d="M3.99948 5.99922L7.99896 9.99871L11.9984 5.99922" stroke={color} strokeWidth="1.33316" strokeLinecap="round" strokeLinejoin="round"/>
    </Svg>
  );
}

