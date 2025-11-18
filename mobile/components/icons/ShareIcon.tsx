import Svg, { Path } from 'react-native-svg';

interface ShareIconProps {
  width?: number;
  height?: number;
  color?: string;
}

export default function ShareIcon({ width = 24, height = 24, color = '#0A0A0A' }: ShareIconProps) {
  return (
    <Svg width={width} height={height} viewBox="0 0 24 24" fill="none">
      <Path d="M17.9981 7.99974C19.6549 7.99974 20.9981 6.65659 20.9981 4.99974C20.9981 3.34289 19.6549 1.99974 17.9981 1.99974C16.3412 1.99974 14.9981 3.34289 14.9981 4.99974C14.9981 6.65659 16.3412 7.99974 17.9981 7.99974Z" stroke={color} strokeWidth="1.99974" strokeLinecap="round" strokeLinejoin="round"/>
      <Path d="M5.9996 14.9988C7.65646 14.9988 8.9996 13.6557 8.9996 11.9988C8.9996 10.342 7.65646 8.99884 5.9996 8.99884C4.34275 8.99884 2.9996 10.342 2.9996 11.9988C2.9996 13.6557 4.34275 14.9988 5.9996 14.9988Z" stroke={color} strokeWidth="1.99974" strokeLinecap="round" strokeLinejoin="round"/>
      <Path d="M17.9981 21.9979C19.6549 21.9979 20.9981 20.6548 20.9981 18.9979C20.9981 17.3411 19.6549 15.9979 17.9981 15.9979C16.3412 15.9979 14.9981 17.3411 14.9981 18.9979C14.9981 20.6548 16.3412 21.9979 17.9981 21.9979Z" stroke={color} strokeWidth="1.99974" strokeLinecap="round" strokeLinejoin="round"/>
      <Path d="M8.5889 13.5083L15.4189 17.4883" stroke={color} strokeWidth="1.99974" strokeLinecap="round" strokeLinejoin="round"/>
      <Path d="M15.4089 6.50916L8.5889 10.4892" stroke={color} strokeWidth="1.99974" strokeLinecap="round" strokeLinejoin="round"/>
    </Svg>
  );
}

