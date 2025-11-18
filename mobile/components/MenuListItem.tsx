import { Pressable, Text, View, StyleSheet } from 'react-native';

interface MenuListItemProps {
  icon?: React.ReactNode;
  title: string;
  value?: string | number;
  showArrow?: boolean;
  onPress?: () => void;
}

export default function MenuListItem({ 
  icon, 
  title, 
  value, 
  showArrow = true,
  onPress 
}: MenuListItemProps) {
  return (
    <Pressable style={styles.menuItem} onPress={onPress}>
      <View style={styles.menuLeft}>
        {icon && <View style={styles.iconContainer}>{icon}</View>}
        <Text style={styles.menuText}>{title}</Text>
      </View>
      <View style={styles.menuRight}>
        {value && <Text style={styles.menuValue}>{value}</Text>}
        {showArrow && <Text style={styles.arrow}>›</Text>}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconContainer: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuText: {
    fontSize: 16,
    color: '#374151',
  },
  menuRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  menuValue: {
    fontSize: 15,
    color: '#FF6900',
    fontWeight: '600',
  },
  arrow: {
    fontSize: 24,
    color: '#d1d5db',
  },
});

