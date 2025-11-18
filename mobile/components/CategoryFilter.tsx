import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';

interface CategoryItem {
  id: string;
  name: string;
}

interface CategoryFilterProps {
  categories: CategoryItem[];
  selected: string;
  onSelectCategory: (categoryId: string) => void;
  scrollable?: boolean;
}

export default function CategoryFilter({ 
  categories, 
  selected, 
  onSelectCategory,
  scrollable = false,
}: CategoryFilterProps) {
  const content = (
    <View style={scrollable ? styles.scrollContent : styles.categoryFilter}>
      {categories.map((category) => (
        <Pressable 
          key={category.id}
          style={[styles.categoryButton, selected === category.id && styles.categoryButtonActive]}
          onPress={() => onSelectCategory(category.id)}
        >
          <Text style={selected === category.id ? styles.categoryTextActive : styles.categoryText}>
            {category.name}
          </Text>
        </Pressable>
      ))}
    </View>
  );

  if (scrollable) {
    return (
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.categoryScrollView}
        contentContainerStyle={styles.scrollContent}
      >
        {categories.map((category) => (
          <Pressable 
            key={category.id}
            style={[styles.categoryButton, selected === category.id && styles.categoryButtonActive]}
            onPress={() => onSelectCategory(category.id)}
          >
            <Text style={selected === category.id ? styles.categoryTextActive : styles.categoryText}>
              {category.name}
            </Text>
          </Pressable>
        ))}
      </ScrollView>
    );
  }

  return content;
}

const styles = StyleSheet.create({
  categoryFilter: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  categoryButton: {
    paddingHorizontal: 16,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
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
  categoryScrollView: {
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
    backgroundColor: '#fff',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
});

