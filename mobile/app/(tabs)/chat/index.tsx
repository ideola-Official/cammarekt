import { Text, View, FlatList, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import SearchIcon from '../../../components/icons/SearchIcon';
import BellIcon from '../../../components/icons/BellIcon';
import FloatingButton from '../../../components/FloatingButton';
import CategoryFilter from '../../../components/CategoryFilter';

type CommunityCategory = 'all' | 'free' | 'info' | 'question' | 'club' | 'study';

const mockPosts = [
	{ 
		id: '1', 
		category: '자유', 
		categoryColor: '#FF6900',
		title: '오늘 중간고사 어땠나요?', 
		content: '경영학 시험 너무 어려웠어요 ㅠㅠ',
		author: '익명',
		school: '한남대',
		time: '10분 전',
		likes: 12,
		comments: 8,
		views: 156,
	},
	{ 
		id: '2', 
		category: '정보', 
		categoryColor: '#10b981',
		title: '도서관 스터디룸 예약 팁 공유', 
		content: '매일 9시에 앱신디니까 그 시간에 예약하면 확률 높아요!',
		author: '한남이',
		school: '한남대',
		time: '1시간 전',
		likes: 45,
		comments: 15,
		views: 324,
	},
	{ 
		id: '3', 
		category: '질문', 
		categoryColor: '#3b82f6',
		title: '교양 추천해주세요', 
		content: '다음 학기 교양 뭐 들을지 고민중인데 추천 부탁드려요',
		author: '새내기',
		school: '한남대',
		time: '2시간 전',
		likes: 8,
		comments: 23,
		views: 201,
	},
	{ 
		id: '4', 
		category: '정보', 
		categoryColor: '#10b981',
		title: '학식 메뉴 공유합니다', 
		content: '이번주 학식 메뉴 정보 공유드려요~',
		author: '맛집탐험',
		school: '한남대',
		time: '5시간 전',
		likes: 34,
		comments: 12,
		views: 445,
	},
	{ 
		id: '5', 
		category: '자유', 
		categoryColor: '#FF6900',
		title: '내일 날씨 좋다던데', 
		content: '내일 날씨 좋다고 하니까 산책하기 좋을 것 같아요',
		author: '익명',
		school: '한남대',
		time: '1일 전',
		likes: 19,
		comments: 6,
		views: 287,
	},
];

export default function CommunityScreen() {
	const [selectedCategory, setSelectedCategory] = useState<CommunityCategory>('all');

	const filteredPosts = mockPosts.filter(post => {
		if (selectedCategory === 'all') return true;
		const categoryMap: Record<string, CommunityCategory> = {
			'자유': 'free',
			'정보': 'info',
			'질문': 'question',
			'동아리': 'club',
			'스터디': 'study',
		};
		return categoryMap[post.category] === selectedCategory;
	});

	return (
		<SafeAreaView edges={['top', 'left', 'right']} style={styles.container}>
			{/* Header */}
			<View style={styles.header}>
				<Text style={styles.headerTitle}>커뮤니티</Text>
				<View style={styles.headerIcons}>
					<Pressable style={styles.iconButton}>
						<SearchIcon width={24} height={24} color="#0A0A0A" />
					</Pressable>
					<Pressable style={styles.iconButton}>
						<BellIcon width={24} height={24} color="#0A0A0A" />
					</Pressable>
				</View>
			</View>

			{/* Category Filter */}
			<CategoryFilter
				categories={[
					{ id: 'all', name: '전체' },
					{ id: 'free', name: '자유' },
					{ id: 'info', name: '정보' },
					{ id: 'question', name: '질문' },
					{ id: 'club', name: '동아리' },
					{ id: 'study', name: '스터디' },
				]}
				selected={selectedCategory}
				onSelectCategory={(id) => setSelectedCategory(id as CommunityCategory)}
				scrollable={true}
			/>

			{/* Post List */}
			<FlatList
				data={filteredPosts}
				keyExtractor={(item) => item.id}
				renderItem={({ item }) => (
					<Pressable style={styles.postItem}>
						<View style={styles.postHeader}>
							<View style={[styles.categoryBadge, { backgroundColor: `${item.categoryColor}15` }]}>
								<Text style={[styles.categoryBadgeText, { color: item.categoryColor }]}>
									{item.category}
								</Text>
							</View>
							<Text style={styles.postTime}>{item.time}</Text>
						</View>
						<Text style={styles.postTitle}>{item.title}</Text>
						<Text style={styles.postContent} numberOfLines={1}>{item.content}</Text>
						<View style={styles.postFooter}>
							<Text style={styles.postAuthor}>{item.author} · {item.school}</Text>
							<View style={styles.postStats}>
								<Text style={styles.statText}>👍 {item.likes}</Text>
								<Text style={styles.statText}>💬 {item.comments}</Text>
								<Text style={styles.statText}>👁 {item.views}</Text>
						</View>
					</View>
					</Pressable>
				)}
				ItemSeparatorComponent={() => <View style={styles.separator} />}
			/>

			<FloatingButton />
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: '#fff',
	},
	header: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		padding: 16,
		borderBottomWidth: 1,
		borderBottomColor: '#e5e7eb',
	},
	headerTitle: {
		fontSize: 20,
		fontWeight: '600',
	},
	headerIcons: {
		flexDirection: 'row',
		gap: 12,
	},
	iconButton: {
		padding: 4,
	},
	postItem: {
		padding: 16,
		gap: 8,
	},
	postHeader: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
	},
	categoryBadge: {
		paddingHorizontal: 8,
		paddingVertical: 3,
		borderRadius: 4,
	},
	categoryBadgeText: {
		fontSize: 12,
		fontWeight: '600',
	},
	postTime: {
		fontSize: 12,
		color: '#9ca3af',
	},
	postTitle: {
		fontSize: 16,
		fontWeight: '600',
		marginTop: 4,
	},
	postContent: {
		fontSize: 14,
		color: '#6b7280',
		marginTop: 2,
	},
	postFooter: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		marginTop: 8,
	},
	postAuthor: {
		fontSize: 13,
		color: '#9ca3af',
	},
	postStats: {
		flexDirection: 'row',
		gap: 12,
	},
	statText: {
		fontSize: 12,
		color: '#9ca3af',
	},
	separator: {
		height: 1,
		backgroundColor: '#f3f4f6',
	},
});






