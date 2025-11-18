import { Text, View, FlatList, StyleSheet, Pressable, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const mockChats = [
	{ id: '1', name: '김철수', message: '안녕하세요. 아직 판매중인가요?', time: '5분 전', unread: 2, image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=100' },
	{ id: '2', name: '이영희', message: '네, 가능합니다!', time: '1시간 전', unread: 0, image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=100' },
	{ id: '3', name: '박민수', message: '가격 흥정 가능한가요?', time: '3시간 전', unread: 1, image: 'https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=100' },
];

export default function ChatScreen() {
	return (
		<SafeAreaView edges={['top', 'left', 'right']} style={styles.container}>
			{/* Header */}
			<View style={styles.header}>
				<Text style={styles.headerTitle}>채팅</Text>
			</View>

			{/* Chat List */}
			<FlatList
				data={mockChats}
				keyExtractor={(item) => item.id}
				renderItem={({ item }) => (
					<Pressable style={styles.chatItem}>
						<View style={styles.profileImage}>
							<Image source={{ uri: item.image }} style={styles.image} />
						</View>
						<View style={styles.chatContent}>
							<View style={styles.chatHeader}>
								<Text style={styles.chatName}>{item.name}</Text>
								<Text style={styles.chatTime}>{item.time}</Text>
							</View>
							<View style={styles.chatFooter}>
								<Text style={styles.chatMessage} numberOfLines={1}>{item.message}</Text>
								{item.unread > 0 && (
									<View style={styles.unreadBadge}>
										<Text style={styles.unreadText}>{item.unread}</Text>
									</View>
								)}
							</View>
						</View>
					</Pressable>
				)}
				ItemSeparatorComponent={() => <View style={styles.separator} />}
			/>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: '#fff',
	},
	header: {
		padding: 16,
		borderBottomWidth: 1,
		borderBottomColor: '#e5e7eb',
	},
	headerTitle: {
		fontSize: 20,
		fontWeight: '600',
	},
	chatItem: {
		flexDirection: 'row',
		padding: 16,
		gap: 12,
	},
	profileImage: {
		width: 56,
		height: 56,
		borderRadius: 28,
		backgroundColor: '#f3f4f6',
		overflow: 'hidden',
	},
	image: {
		width: '100%',
		height: '100%',
	},
	chatContent: {
		flex: 1,
		justifyContent: 'space-between',
	},
	chatHeader: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		marginBottom: 4,
	},
	chatName: {
		fontSize: 16,
		fontWeight: '600',
	},
	chatTime: {
		fontSize: 12,
		color: '#9ca3af',
	},
	chatFooter: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
	},
	chatMessage: {
		fontSize: 14,
		color: '#6b7280',
		flex: 1,
	},
	unreadBadge: {
		backgroundColor: '#f97316',
		borderRadius: 10,
		minWidth: 20,
		height: 20,
		justifyContent: 'center',
		alignItems: 'center',
		paddingHorizontal: 6,
	},
	unreadText: {
		color: '#fff',
		fontSize: 12,
		fontWeight: '600',
	},
	separator: {
		height: 1,
		backgroundColor: '#f3f4f6',
		marginLeft: 84,
	},
});






