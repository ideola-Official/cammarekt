import { View, Text, Pressable, StyleSheet } from 'react-native';
import PlaceIcon from './icons/PlaceIcon';
import MenuIcon from './icons/MenuIcon';
import SearchIcon from './icons/SearchIcon';
import BellIcon from './icons/BellIcon';
import DownArrowIcon from './icons/DownArrowIcon';

interface HeaderBarProps {
  location?: string;
  showNotificationDot?: boolean;
  onLocationPress?: () => void;
  onMenuPress?: () => void;
  onSearchPress?: () => void;
  onBellPress?: () => void;
}

export default function HeaderBar({
  location = '한남대 본캠퍼스',
  showNotificationDot = true,
  onLocationPress,
  onMenuPress,
  onSearchPress,
  onBellPress,
}: HeaderBarProps) {
  return (
    <View style={styles.header}>
      <Pressable style={styles.locationButton} onPress={onLocationPress}>
        <PlaceIcon width={20} height={20} color="#0A0A0A" />
        <Text style={styles.locationText}>{location}</Text>
        <DownArrowIcon width={16} height={16} color="#6b7280" />
      </Pressable>
      <View style={styles.headerIcons}>
        <Pressable style={styles.iconButton} onPress={onMenuPress}>
          <MenuIcon width={24} height={24} color="#0A0A0A" />
        </Pressable>
        <Pressable style={styles.iconButton} onPress={onSearchPress}>
          <SearchIcon width={24} height={24} color="#0A0A0A" />
        </Pressable>
        <Pressable style={styles.iconButton} onPress={onBellPress}>
          <View style={styles.bellContainer}>
            <BellIcon width={24} height={24} color="#0A0A0A" />
            {showNotificationDot && <View style={styles.notificationDot} />}
          </View>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  locationButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  locationText: {
    fontSize: 16,
    fontWeight: '500',
    marginLeft: 4,
  },
  headerIcons: {
    flexDirection: 'row',
    gap: 16,
  },
  iconButton: {
    padding: 4,
  },
  bellContainer: {
    position: 'relative',
  },
  notificationDot: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 8,
    height: 8,
    backgroundColor: '#ef4444',
    borderRadius: 4,
  },
});

