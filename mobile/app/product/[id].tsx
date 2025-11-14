import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView, Text, View, Pressable } from 'react-native';
import { mockItems } from '../mocks/items';

export default function ProductDetailScreen() {
	const { id } = useLocalSearchParams<{ id: string }>();
	const router = useRouter();
	const item = mockItems.find((m) => m.id === id);
	return (
		<SafeAreaView style={{ flex: 1 }}>
			<View style={{ padding: 16, gap: 12 }}>
				<Text style={{ fontSize: 22, fontWeight: '700' }}>{item?.title ?? `상품 상세 #${id}`}</Text>
				<Text>{(item?.price ?? 0).toLocaleString()}원</Text>
				<Text>설명: {item?.description ?? '상세 설명이 없습니다.'}</Text>
				<Pressable
					onPress={() => router.push('/chat')}
					style={{ backgroundColor: '#222', padding: 12, borderRadius: 10, marginTop: 12 }}
				>
					<Text style={{ color: '#fff', textAlign: 'center' }}>채팅하기</Text>
				</Pressable>
			</View>
		</SafeAreaView>
	);
}


