import Svg, { Path } from 'react-native-svg';

interface Menu2IconProps {
  width?: number;
  height?: number;
  color?: string;
}

export default function Menu2Icon({ width = 24, height = 24, color = '#0A0A0A' }: Menu2IconProps) {
  return (
    <Svg width={width} height={height} viewBox="0 0 24 24" fill="none">
      <Path d="M11.9986 12.9986C12.5509 12.9986 12.9986 12.5509 12.9986 11.9986C12.9986 11.4463 12.5509 10.9986 11.9986 10.9986C11.4463 10.9986 10.9986 11.4463 10.9986 11.9986C10.9986 12.5509 11.4463 12.9986 11.9986 12.9986Z" stroke={color} strokeWidth="1.99974" strokeLinecap="round" strokeLinejoin="round"/>
      <Path d="M11.9986 5.99948C12.5509 5.99948 12.9986 5.55177 12.9986 4.99948C12.9986 4.4472 12.5509 3.99948 11.9986 3.99948C11.4463 3.99948 10.9986 4.4472 10.9986 4.99948C10.9986 5.55177 11.4463 5.99948 11.9986 5.99948Z" stroke={color} strokeWidth="1.99974" strokeLinecap="round" strokeLinejoin="round"/>
      <Path d="M11.9986 19.9977C12.5509 19.9977 12.9986 19.55 12.9986 18.9977C12.9986 18.4454 12.5509 17.9977 11.9986 17.9977C11.4463 17.9977 10.9986 18.4454 10.9986 18.9977C10.9986 19.55 11.4463 19.9977 11.9986 19.9977Z" stroke={color} strokeWidth="1.99974" strokeLinecap="round" strokeLinejoin="round"/>
    </Svg>
  );
}

