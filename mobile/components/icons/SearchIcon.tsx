import Svg, { Path } from 'react-native-svg';

interface SearchIconProps {
  width?: number;
  height?: number;
  color?: string;
}

export default function SearchIcon({ width = 24, height = 24, color = '#0A0A0A' }: SearchIconProps) {
  return (
    <Svg width={width} height={height} viewBox="0 0 24 24" fill="none">
      <Path d="M20.9979 20.9979L16.6579 16.6579" stroke={color} strokeWidth="1.99974" strokeLinecap="round" strokeLinejoin="round"/>
      <Path d="M10.9986 18.9976C15.4163 18.9976 18.9975 15.4163 18.9975 10.9986C18.9975 6.58088 15.4163 2.99962 10.9986 2.99962C6.58087 2.99962 2.99961 6.58088 2.99961 10.9986C2.99961 15.4163 6.58087 18.9976 10.9986 18.9976Z" stroke={color} strokeWidth="1.99974" strokeLinecap="round" strokeLinejoin="round"/>
    </Svg>
  );
}

