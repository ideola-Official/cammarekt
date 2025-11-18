import Svg, { G, Path, Defs, ClipPath, Rect } from 'react-native-svg';

interface PlaceIconProps {
  width?: number;
  height?: number;
  color?: string;
}

export default function PlaceIcon({ width = 20, height = 20, color = '#0A0A0A' }: PlaceIconProps) {
  return (
    <Svg width={width} height={height} viewBox="0 0 20 20" fill="none">
      <G clipPath="url(#clip0_1_849)">
        <Path 
          d="M16.6607 8.33036C16.6607 12.4897 12.0465 16.8215 10.4971 18.1593C10.3527 18.2679 10.177 18.3266 9.99644 18.3266C9.81584 18.3266 9.64013 18.2679 9.49578 18.1593C7.94634 16.8215 3.33215 12.4897 3.33215 8.33036C3.33215 6.56288 4.03428 4.8678 5.28408 3.618C6.53387 2.3682 8.22896 1.66608 9.99644 1.66608C11.7639 1.66608 13.459 2.3682 14.7088 3.618C15.9586 4.8678 16.6607 6.56288 16.6607 8.33036Z" 
          stroke={color} 
          strokeWidth="1.66607" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        />
        <Path 
          d="M9.99642 10.8295C11.3766 10.8295 12.4955 9.71058 12.4955 8.33036C12.4955 6.95014 11.3766 5.83125 9.99642 5.83125C8.6162 5.83125 7.49731 6.95014 7.49731 8.33036C7.49731 9.71058 8.6162 10.8295 9.99642 10.8295Z" 
          stroke={color} 
          strokeWidth="1.66607" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        />
      </G>
      <Defs>
        <ClipPath id="clip0_1_849">
          <Rect width="19.9928" height="19.9928" fill="white"/>
        </ClipPath>
      </Defs>
    </Svg>
  );
}

