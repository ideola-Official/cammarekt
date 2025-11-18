import Svg, { Path } from 'react-native-svg';

interface MenuIconProps {
  width?: number;
  height?: number;
  color?: string;
}

export default function MenuIcon({ width = 24, height = 24, color = '#0A0A0A' }: MenuIconProps) {
  return (
    <Svg width={width} height={height} viewBox="0 0 24 24" fill="none">
      <Path d="M2.99961 4.99936H3.00961" stroke={color} strokeWidth="1.99974" strokeLinecap="round" strokeLinejoin="round"/>
      <Path d="M2.99961 11.9985H3.00961" stroke={color} strokeWidth="1.99974" strokeLinecap="round" strokeLinejoin="round"/>
      <Path d="M2.99961 18.9975H3.00961" stroke={color} strokeWidth="1.99974" strokeLinecap="round" strokeLinejoin="round"/>
      <Path d="M7.99897 4.99936H20.9973" stroke={color} strokeWidth="1.99974" strokeLinecap="round" strokeLinejoin="round"/>
      <Path d="M7.99897 11.9985H20.9973" stroke={color} strokeWidth="1.99974" strokeLinecap="round" strokeLinejoin="round"/>
      <Path d="M7.99897 18.9975H20.9973" stroke={color} strokeWidth="1.99974" strokeLinecap="round" strokeLinejoin="round"/>
    </Svg>
  );
}

