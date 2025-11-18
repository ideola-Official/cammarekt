import { Pressable, Text, View, StyleSheet, Image, Animated } from 'react-native';
import { useEffect, useRef, useState } from 'react';

interface GroupBuyCardProps {
  title: string;
  price: number;
  imageUrl?: string;
  location?: string;
  time?: string;
  likes?: number;
  chats?: number;
  currentParticipants: number;
  targetParticipants: number;
  onPress?: () => void;
}

export default function GroupBuyCard({
  title,
  price,
  imageUrl = 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400',
  location = '한남대 본캠퍼스',
  time = '2시간 전',
  likes = 15,
  chats = 9,
  currentParticipants,
  targetParticipants,
  onPress,
}: GroupBuyCardProps) {
  const scrollX = useRef(new Animated.Value(0)).current;
  const [textWidth, setTextWidth] = useState(0);
  const [containerWidth, setContainerWidth] = useState(0);
  const progressPercentage = (currentParticipants / targetParticipants) * 100;

  // 마퀴 텍스트 애니메이션 - 텍스트가 컨테이너보다 길 때만 작동
  useEffect(() => {
    if (textWidth > containerWidth && containerWidth > 0) {
      const distance = textWidth - containerWidth + 20; // 여유 공간 추가
      
      Animated.loop(
        Animated.sequence([
          Animated.delay(2000), // 시작 전 대기
          Animated.timing(scrollX, {
            toValue: -distance,
            duration: distance * 30, // 텍스트 길이에 비례한 속도
            useNativeDriver: true,
          }),
          Animated.delay(1000), // 끝에서 대기
          Animated.timing(scrollX, {
            toValue: 0,
            duration: distance * 30,
            useNativeDriver: true,
          }),
        ])
      ).start();
    }
  }, [textWidth, containerWidth]);

  return (
    <Pressable style={styles.productItem} onPress={onPress}>
      <View style={styles.productImageContainer}>
        <Image
          source={{ uri: imageUrl }}
          style={styles.image}
        />
        {/* 공구 뱃지 */}
        <View style={styles.groupBadge}>
          <Text style={styles.groupBadgeText}>공구</Text>
        </View>
      </View>
      <View style={styles.productInfo}>
        {/* 마퀴 텍스트 */}
        <View 
          style={styles.titleContainer}
          onLayout={(e) => setContainerWidth(e.nativeEvent.layout.width)}
        >
          <Animated.View style={{ transform: [{ translateX: scrollX }] }}>
            <Text 
              style={styles.productTitle}
              onLayout={(e) => setTextWidth(e.nativeEvent.layout.width)}
            >
              {title}
            </Text>
          </Animated.View>
        </View>
        
        <Text style={styles.productPrice}>{price.toLocaleString()}원</Text>
        
        {/* 프로그레스 바 */}
        <View style={styles.progressSection}>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${progressPercentage}%` }]} />
          </View>
          <Text style={styles.progressText}>
            {currentParticipants}/{targetParticipants}명
          </Text>
        </View>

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
  productImageContainer: {
    width: 96,
    height: 96,
    borderRadius: 8,
    backgroundColor: '#f3f4f6',
    overflow: 'hidden',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  groupBadge: {
    position: 'absolute',
    top: 4,
    left: 4,
    backgroundColor: '#FF6900',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  groupBadgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  productInfo: {
    flex: 1,
    justifyContent: 'space-between',
  },
  titleContainer: {
    height: 34,
    overflow: 'hidden',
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
  progressSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  progressBar: {
    flex: 1,
    height: 6,
    backgroundColor: '#e5e7eb',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#FF6900',
    borderRadius: 3,
  },
  progressText: {
    fontSize: 12,
    color: '#FF6900',
    fontWeight: '600',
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

