import { View, Text, Pressable, StyleSheet } from 'react-native';

type Category = 'all' | 'resale' | 'group';

interface CategoryFilterProps {
  selected: Category;
  onSelectCategory: (category: Category) => void;
}

export default function CategoryFilter({ selected, onSelectCategory }: CategoryFilterProps) {
  return (
    <View style={styles.categoryFilter}>
      <Pressable 
        style={[styles.categoryButton, selected === 'all' && styles.categoryButtonActive]}
        onPress={() => onSelectCategory('all')}
      >
        <Text style={selected === 'all' ? styles.categoryTextActive : styles.categoryText}>
          전체
        </Text>
      </Pressable>
      <Pressable 
        style={[styles.categoryButton, selected === 'resale' && styles.categoryButtonActive]}
        onPress={() => onSelectCategory('resale')}
      >
        <Text style={selected === 'resale' ? styles.categoryTextActive : styles.categoryText}>
          리셀
        </Text>
      </Pressable>
      <Pressable 
        style={[styles.categoryButton, selected === 'group' && styles.categoryButtonActive]}
        onPress={() => onSelectCategory('group')}
      >
        <Text style={selected === 'group' ? styles.categoryTextActive : styles.categoryText}>
          공동구매
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  categoryFilter: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f3f4f6',
  },
  categoryButtonActive: {
    backgroundColor: '#FF6900',
  },
  categoryText: {
    fontSize: 14,
    color: '#374151',
  },
  categoryTextActive: {
    fontSize: 14,
    color: '#fff',
    fontWeight: '500',
  },
});

