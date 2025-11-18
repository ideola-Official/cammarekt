import { useLocalSearchParams, useRouter } from 'expo-router';
import { Text, View, Pressable, StyleSheet, ScrollView, Image, Dimensions, FlatList, Platform } from 'react-native';
import { useState } from 'react';
import { mockItems } from '../../mocks/items';
import BackArrowIcon from '../../../components/icons/BackArrowIcon';
import ShareIcon from '../../../components/icons/ShareIcon';
import Menu2Icon from '../../../components/icons/Menu2Icon';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const TAB_BAR_HEIGHT = Platform.select({ ios: 88, default: 60 });

export default function ProductDetailScreen() {
	const { id } = useLocalSearchParams<{ id: string }>();
	const router = useRouter();
	const item = mockItems.find((m) => m.id === id);
	const [currentImageIndex, setCurrentImageIndex] = useState(0);
	const [isLiked, setIsLiked] = useState(false);

	if (!item) {
		return (
			<View style={styles.container}>
				<Text>상품을 찾을 수 없습니다.</Text>
			</View>
		);
	}

	// 이미지 캐러셀용
	const images = [
		item.imageUrl || 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400',
		'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400',
		'https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=400',
	];

	return (
		<View style={styles.container}>
			{/* 상단 헤더 (투명, absolute) */}
			<View style={styles.headerContainer}>
				<Pressable style={styles.headerButton} onPress={() => router.back()}>
					<BackArrowIcon width={24} height={24} color="#0A0A0A" />
				</Pressable>
				<View style={styles.headerRight}>
					<Pressable style={styles.headerButton}>
						<ShareIcon width={24} height={24} color="#0A0A0A" />
					</Pressable>
					<Pressable style={styles.headerButton}>
						<Menu2Icon width={24} height={24} color="#0A0A0A" />
					</Pressable>
				</View>
			</View>

			<ScrollView style={styles.scrollView} contentContainerStyle={{ paddingBottom: 80 }}>
				{/* 이미지 캐러셀 */}
				<View style={styles.imageCarouselContainer}>
					<FlatList
						data={images}
						horizontal
						pagingEnabled
						showsHorizontalScrollIndicator={false}
						onScroll={(e) => {
							const index = Math.round(e.nativeEvent.contentOffset.x / SCREEN_WIDTH);
							setCurrentImageIndex(index);
						}}
						renderItem={({ item: imgUrl }) => (
							<Image
								source={{ uri: imgUrl }}
								style={styles.carouselImage}
								resizeMode="cover"
							/>
						)}
						keyExtractor={(_, index) => index.toString()}
					/>
					{/* 이미지 카운터 */}
					<View style={styles.imageCounter}>
						<Text style={styles.imageCounterText}>
							{currentImageIndex + 1}/{images.length}
						</Text>
					</View>
				</View>

				{/* 유저 정보 섹션 */}
				<View style={styles.userSection}>
					<View style={styles.userInfo}>
						<View style={styles.profileImage}>
							<Text style={styles.profileEmoji}>👤</Text>
						</View>
						<View style={styles.userDetails}>
							<Text style={styles.userName}>김현남</Text>
							<Text style={styles.userLocation}>한남대학교</Text>
						</View>
					</View>
					<View style={styles.mannerTemp}>
						<Text style={styles.mannerTempText}>매너온도</Text>
						<Text style={styles.mannerTempValue}>36.5°C</Text>
					</View>
				</View>

				<View style={styles.divider} />

				{/* 글 정보 섹션 */}
				<View style={styles.contentSection}>
					<Text style={styles.productTitle}>{item.title}</Text>
					<View style={styles.metaInfo}>
						<Text style={styles.metaText}>5분 전</Text>
						<Text style={styles.metaText}>•</Text>
						<Text style={styles.metaText}>조회 124</Text>
					</View>
					<Text style={styles.productDescription}>
						깨끗하게 사용했습니다. 직거래 가능하고, 택배거래도 가능합니다. 네고는 정중히 사양하겠습니다.
					</Text>
					<View style={styles.statsRow}>
						<Text style={styles.statsText}>채팅 {item.chats || 3}</Text>
						<Text style={styles.statsText}>•</Text>
						<Text style={styles.statsText}>관심 {item.likes || 12}</Text>
						<Text style={styles.statsText}>•</Text>
						<Text style={styles.statsText}>조회 124</Text>
					</View>
				</View>
			</ScrollView>

			{/* 하단 고정 바 */}
			<View style={styles.bottomBar}>
				<Pressable 
					style={styles.likeButton}
					onPress={() => setIsLiked(!isLiked)}
				>
					<Text style={styles.likeIcon}>{isLiked ? '❤️' : '🤍'}</Text>
				</Pressable>
				<View style={styles.priceSection}>
					<Text style={styles.priceLabel}>가격</Text>
					<Text style={styles.price}>{item.price.toLocaleString()}원</Text>
				</View>
				<Pressable style={styles.chatButton}>
					<Text style={styles.chatButtonText}>채팅하기</Text>
				</Pressable>
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: '#fff',
	},
	headerContainer: {
		position: 'absolute',
		top: 50,
		left: 0,
		right: 0,
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		paddingHorizontal: 16,
		zIndex: 10,
	},
	headerButton: {
		width: 40,
		height: 40,
		borderRadius: 20,
		backgroundColor: 'rgba(255, 255, 255, 0.9)',
		justifyContent: 'center',
		alignItems: 'center',
	},
	headerRight: {
		flexDirection: 'row',
		gap: 8,
	},
	scrollView: {
		flex: 1,
	},
	imageCarouselContainer: {
		width: SCREEN_WIDTH,
		height: SCREEN_WIDTH,
		backgroundColor: '#f3f4f6',
		position: 'relative',
	},
	carouselImage: {
		width: SCREEN_WIDTH,
		height: SCREEN_WIDTH,
	},
	imageCounter: {
		position: 'absolute',
		bottom: 12,
		right: 12,
		backgroundColor: 'rgba(0, 0, 0, 0.6)',
		paddingHorizontal: 10,
		paddingVertical: 4,
		borderRadius: 12,
	},
	imageCounterText: {
		color: '#fff',
		fontSize: 12,
		fontWeight: '500',
	},
	userSection: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		padding: 16,
	},
	userInfo: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 12,
	},
	profileImage: {
		width: 48,
		height: 48,
		borderRadius: 24,
		backgroundColor: '#f3f4f6',
		justifyContent: 'center',
		alignItems: 'center',
	},
	profileEmoji: {
		fontSize: 24,
	},
	userDetails: {
		gap: 2,
	},
	userName: {
		fontSize: 16,
		fontWeight: '600',
	},
	userLocation: {
		fontSize: 13,
		color: '#6b7280',
	},
	mannerTemp: {
		alignItems: 'flex-end',
	},
	mannerTempText: {
		fontSize: 11,
		color: '#6b7280',
		marginBottom: 2,
	},
	mannerTempValue: {
		fontSize: 16,
		fontWeight: '600',
		color: '#FF6900',
	},
	divider: {
		height: 1,
		backgroundColor: '#e5e7eb',
	},
	contentSection: {
		padding: 16,
		gap: 12,
	},
	productTitle: {
		fontSize: 18,
		fontWeight: '600',
	},
	metaInfo: {
		flexDirection: 'row',
		gap: 6,
	},
	metaText: {
		fontSize: 13,
		color: '#9ca3af',
	},
	productDescription: {
		fontSize: 15,
		lineHeight: 22,
		color: '#374151',
	},
	statsRow: {
		flexDirection: 'row',
		gap: 8,
		marginTop: 4,
	},
	statsText: {
		fontSize: 13,
		color: '#6b7280',
	},
	bottomBar: {
		flexDirection: 'row',
		alignItems: 'center',
		paddingHorizontal: 16,
		paddingTop: 10,
		paddingBottom: 10,
		backgroundColor: '#fff',
		borderTopWidth: 1,
		borderTopColor: '#e5e7eb',
		gap: 12,
	},
	likeButton: {
		width: 44,
		height: 44,
		borderRadius: 22,
		borderWidth: 1,
		borderColor: '#e5e7eb',
		justifyContent: 'center',
		alignItems: 'center',
	},
	likeIcon: {
		fontSize: 24,
	},
	priceSection: {
		flex: 1,
	},
	priceLabel: {
		fontSize: 12,
		color: '#6b7280',
		marginBottom: 2,
	},
	price: {
		fontSize: 18,
		fontWeight: '700',
	},
	chatButton: {
		backgroundColor: '#FF6900',
		paddingHorizontal: 24,
		paddingVertical: 14,
		borderRadius: 8,
	},
	chatButtonText: {
		color: '#fff',
		fontSize: 16,
		fontWeight: '600',
	},
});
