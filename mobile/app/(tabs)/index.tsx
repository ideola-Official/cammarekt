import { Link } from 'expo-router';
import { FlatList, View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { mockItems } from '../mocks/items';
import HeaderBar from '../../components/HeaderBar';
import CategoryFilter from '../../components/CategoryFilter';
import ProductCard from '../../components/ProductCard';
import GroupBuyCard from '../../components/GroupBuyCard';
import FloatingButton from '../../components/FloatingButton';

export default function HomeScreen() {
	const [selectedCategory, setSelectedCategory] = useState<'all' | 'resale' | 'group'>('all');

	return (
		<SafeAreaView edges={['top', 'left', 'right']} style={styles.container}>
			<HeaderBar />
			<CategoryFilter 
				categories={[
					{ id: 'all', name: '전체' },
					{ id: 'resale', name: '리셀' },
					{ id: 'group', name: '공동구매' },
				]}
				selected={selectedCategory} 
				onSelectCategory={(id) => setSelectedCategory(id as 'all' | 'resale' | 'group')} 
			/>

			{/* Product List */}
			<FlatList
				data={mockItems.filter(item => 
					selectedCategory === 'all' ? true : item.type === selectedCategory
				)}
				keyExtractor={(item) => item.id}
				contentContainerStyle={styles.listContent}
				renderItem={({ item }) => (
					<Link
						href={{ pathname: '/(tabs)/product/[id]', params: { id: item.id } }}
						asChild
					>
						{item.type === 'group' && item.groupInfo ? (
							<GroupBuyCard
								title={item.title}
								price={item.price}
								imageUrl={item.imageUrl}
								location={item.location}
								time={item.time}
								likes={item.likes}
								chats={item.chats}
								currentParticipants={item.groupInfo.current}
								targetParticipants={item.groupInfo.target}
							/>
						) : (
							<ProductCard
								title={item.title}
								price={item.price}
								imageUrl={item.imageUrl}
								location={item.location}
								time={item.time}
								likes={item.likes}
								chats={item.chats}
							/>
						)}
					</Link>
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
	listContent: {
		paddingBottom: 8,
	},
	separator: {
		height: 1,
		backgroundColor: '#f3f4f6',
	},
});


