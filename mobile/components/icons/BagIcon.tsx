import Svg, { Path } from 'react-native-svg';

interface BagIconProps {
  width?: number;
  height?: number;
  color?: string;
}

export default function BagIcon({ width = 24, height = 24, color = '#99A1AF' }: BagIconProps) {
  return (
    <Svg width={width} height={height} viewBox="0 0 24 24" fill="none">
      <Path d="M15.9979 19.9974V3.9995C15.9979 3.46913 15.7872 2.96049 15.4122 2.58547C15.0372 2.21044 14.5286 1.99976 13.9982 1.99976H9.9987C9.46834 1.99976 8.9597 2.21044 8.58467 2.58547C8.20965 2.96049 7.99896 3.46913 7.99896 3.9995V19.9974" stroke={color} strokeWidth="1.99974" strokeLinecap="round" strokeLinejoin="round"/>
      <Path d="M19.9974 5.99921H3.9995C2.89507 5.99921 1.99976 6.89452 1.99976 7.99895V17.9977C1.99976 19.1021 2.89507 19.9974 3.9995 19.9974H19.9974C21.1019 19.9974 21.9972 19.1021 21.9972 17.9977V7.99895C21.9972 6.89452 21.1019 5.99921 19.9974 5.99921Z" stroke={color} strokeWidth="1.99974" strokeLinecap="round" strokeLinejoin="round"/>
    </Svg>
  );
}

