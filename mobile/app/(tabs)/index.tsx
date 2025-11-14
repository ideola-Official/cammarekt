import { Link } from 'expo-router';
import { FlatList, Pressable, SafeAreaView, Text, View, StyleSheet, Image } from 'react-native';
import { mockItems } from '../mocks/items';

export default function HomeScreen() {
	return (
		<SafeAreaView style={styles.container}>
			{/* Header */}
			<View style={styles.header}>
				<View style={styles.headerTop}>
					<Pressable style={styles.locationButton}>
						<Text style={styles.locationText}>📍 한남대 본캠퍼스 ▾</Text>
					</Pressable>
					<View style={styles.headerIcons}>
						<Pressable style={styles.iconButton}>
							<Text style={styles.icon}>☰</Text>
						</Pressable>
						<Pressable style={styles.iconButton}>
							<Text style={styles.icon}>🔍</Text>
						</Pressable>
						<Pressable style={styles.iconButton}>
							<View style={styles.bellContainer}>
								<Text style={styles.icon}>🔔</Text>
								<View style={styles.notificationDot} />
							</View>
						</Pressable>
					</View>
				</View>
				
				{/* Category Filter */}
				<View style={styles.categoryFilter}>
					<Pressable style={[styles.categoryButton, styles.categoryButtonActive]}>
						<Text style={styles.categoryTextActive}>전체</Text>
					</Pressable>
					<Pressable style={styles.categoryButton}>
						<Text style={styles.categoryText}>리셀</Text>
					</Pressable>
					<Pressable style={styles.categoryButton}>
						<Text style={styles.categoryText}>공동구매</Text>
					</Pressable>
				</View>
			</View>

			{/* Product List */}
			<FlatList
				data={mockItems}
				keyExtractor={(item) => item.id}
				renderItem={({ item }) => (
					<Link
						href={{ pathname: '/product/[id]', params: { id: item.id } }}
						asChild
					>
						<Pressable style={styles.productItem}>
							<View style={styles.productImage}>
								<Image
									source={{ uri: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400' }}
									style={styles.image}
								/>
							</View>
							<View style={styles.productInfo}>
								<Text style={styles.productTitle} numberOfLines={2}>{item.title}</Text>
								<Text style={styles.productPrice}>{item.price.toLocaleString()}원</Text>
								<View style={styles.productMeta}>
									<Text style={styles.metaText}>한남대 본캠퍼스 · 5분 전</Text>
									<View style={styles.metaRight}>
										<Text style={styles.metaText}>관심 12</Text>
										<Text style={styles.metaText}>채팅 3</Text>
									</View>
								</View>
							</View>
						</Pressable>
					</Link>
				)}
				ItemSeparatorComponent={() => <View style={styles.separator} />}
			/>

			{/* Floating Write Button */}
			<Pressable style={styles.floatingButton}>
				<Text style={styles.floatingButtonText}>+</Text>
			</Pressable>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: '#fff',
	},
	header: {
		borderBottomWidth: 1,
		borderBottomColor: '#e5e7eb',
		backgroundColor: '#fff',
	},
	headerTop: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		padding: 16,
	},
	locationButton: {
		flexDirection: 'row',
		alignItems: 'center',
	},
	locationText: {
		fontSize: 16,
		fontWeight: '500',
	},
	headerIcons: {
		flexDirection: 'row',
		gap: 16,
	},
	iconButton: {
		padding: 4,
	},
	icon: {
		fontSize: 24,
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
	categoryFilter: {
		flexDirection: 'row',
		gap: 8,
		paddingHorizontal: 16,
		paddingBottom: 12,
	},
	categoryButton: {
		paddingHorizontal: 16,
		paddingVertical: 6,
		borderRadius: 20,
		backgroundColor: '#f3f4f6',
	},
	categoryButtonActive: {
		backgroundColor: '#f97316',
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
	productItem: {
		flexDirection: 'row',
		padding: 16,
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
	separator: {
		height: 1,
		backgroundColor: '#f3f4f6',
	},
	floatingButton: {
		position: 'absolute',
		bottom: 80,
		right: 16,
		width: 56,
		height: 56,
		borderRadius: 28,
		backgroundColor: '#f97316',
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


