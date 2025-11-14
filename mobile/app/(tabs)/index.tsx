import { Link } from 'expo-router';
import { FlatList, Pressable, SafeAreaView, Text, View } from 'react-native';
import { mockItems } from '../mocks/items';

export default function HomeScreen() {
	return (
		<SafeAreaView style={{ flex: 1 }}>
			<FlatList
				contentContainerStyle={{ padding: 16, gap: 12 }}
				data={mockItems}
				keyExtractor={(item) => item.id}
				renderItem={({ item }) => (
					<Link
						href={{ pathname: '/product/[id]', params: { id: item.id } }}
						asChild
					>
						<Pressable className="rounded-xl border border-gray-200 p-4">
							<Text className="text-base font-semibold">{item.title}</Text>
							<Text className="mt-1.5">{item.price.toLocaleString()}원</Text>
						</Pressable>
					</Link>
				)}
			/>
		</SafeAreaView>
	);
}


