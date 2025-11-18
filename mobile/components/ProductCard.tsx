import { Pressable, Text, View, StyleSheet, Image } from 'react-native';

interface ProductCardProps {
  title: string;
  price: number;
  imageUrl?: string;
  location?: string;
  time?: string;
  likes?: number;
  chats?: number;
  onPress?: () => void;
}

export default function ProductCard({
  title,
  price,
  imageUrl = 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400',
  location = '한남대 본캠퍼스',
  time = '5분 전',
  likes = 12,
  chats = 3,
  onPress,
}: ProductCardProps) {
  return (
    <Pressable style={styles.productItem} onPress={onPress}>
      <View style={styles.productImage}>
        <Image
          source={{ uri: imageUrl }}
          style={styles.image}
        />
      </View>
      <View style={styles.productInfo}>
        <Text style={styles.productTitle} numberOfLines={2} ellipsizeMode="tail">{title}</Text>
        <Text style={styles.productPrice}>{price.toLocaleString()}원</Text>
        <View style={styles.productMeta}>
          <Text style={styles.metaText}>{location} · {time}</Text>
          <View style={styles.metaRight}>
            <Text style={styles.metaText}>관심 {likes}</Text>
            <Text style={styles.metaText}>채팅 {chats}</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  productItem: {
    flexDirection: 'row',
    paddingVertical: 12,
    paddingHorizontal: 16,
    gap: 12,
  },
  productImage: {
    width: 96,
    height: 96,
    borderRadius: 8,
    backgroundColor: '#f3f4f6',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  productInfo: {
    flex: 1,
    justifyContent: 'space-between',
  },
  productTitle: {
    fontSize: 14,
    marginBottom: 4,
  },
  productPrice: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  productMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  metaText: {
    fontSize: 12,
    color: '#6b7280',
  },
  metaRight: {
    flexDirection: 'row',
    gap: 8,
  },
});

