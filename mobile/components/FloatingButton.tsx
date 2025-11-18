import { Pressable, Text, StyleSheet } from 'react-native';

interface FloatingButtonProps {
  onPress?: () => void;
  icon?: string;
  bottom?: number;
  right?: number;
}

export default function FloatingButton({ 
  onPress, 
  icon = '+',
  bottom = 80,
  right = 16,
}: FloatingButtonProps) {
  return (
    <Pressable 
      style={[styles.floatingButton, { bottom, right }]} 
      onPress={onPress}
    >
      <Text style={styles.floatingButtonText}>{icon}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  floatingButton: {
    position: 'absolute',
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#FF6900',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 5,
  },
  floatingButtonText: {
    fontSize: 32,
    color: '#fff',
    fontWeight: '300',
  },
});

