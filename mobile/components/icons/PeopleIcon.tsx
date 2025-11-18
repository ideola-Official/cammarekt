import Svg, { Path } from 'react-native-svg';

interface PeopleIconProps {
  width?: number;
  height?: number;
  color?: string;
}

export default function PeopleIcon({ width = 24, height = 24, color = '#99A1AF' }: PeopleIconProps) {
  return (
    <Svg width={width} height={height} viewBox="0 0 24 24" fill="none">
      <Path d="M15.9979 20.9973V18.9975C15.9979 17.9368 15.5766 16.9195 14.8265 16.1695C14.0765 15.4194 13.0592 14.998 11.9985 14.998H5.99924C4.93851 14.998 3.92123 15.4194 3.17118 16.1695C2.42113 16.9195 1.99976 17.9368 1.99976 18.9975V20.9973" stroke={color} strokeWidth="1.99974" strokeLinecap="round" strokeLinejoin="round"/>
      <Path d="M15.9979 3.12756C16.8557 3.34993 17.6153 3.85083 18.1576 4.55163C18.6999 5.25242 18.9941 6.11345 18.9941 6.99956C18.9941 7.88567 18.6999 8.7467 18.1576 9.4475C17.6153 10.1483 16.8557 10.6492 15.9979 10.8716" stroke={color} strokeWidth="1.99974" strokeLinecap="round" strokeLinejoin="round"/>
      <Path d="M21.9976 20.9981V18.9981C21.9969 18.1118 21.7019 17.2508 21.1589 16.5504C20.6159 15.8499 19.8557 15.3496 18.9976 15.1281" stroke={color} strokeWidth="1.99974" strokeLinecap="round" strokeLinejoin="round"/>
      <Path d="M8.99884 10.9986C11.2077 10.9986 12.9983 9.20797 12.9983 6.99912C12.9983 4.79026 11.2077 2.99963 8.99884 2.99963C6.78999 2.99963 4.99936 4.79026 4.99936 6.99912C4.99936 9.20797 6.78999 10.9986 8.99884 10.9986Z" stroke={color} strokeWidth="1.99974" strokeLinecap="round" strokeLinejoin="round"/>
    </Svg>
  );
}

