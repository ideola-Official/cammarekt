import { SafeAreaView, Text, View, FlatList, TextInput, Pressable } from 'react-native';

const mockMessages = [
	{ id: '1', me: false, text: '안녕하세요. 아직 판매중인가요?' },
	{ id: '2', me: true, text: '네, 가능합니다!' },
];

export default function ChatScreen() {
	return (
		<SafeAreaView style={{ flex: 1 }}>
			<FlatList
				contentContainerStyle={{ padding: 16, gap: 8 }}
				data={mockMessages}
				keyExtractor={(m) => m.id}
				renderItem={({ item }) => (
					<View style={{ alignItems: item.me ? 'flex-end' : 'flex-start' }}>
						<View
							style={{
								backgroundColor: item.me ? '#222' : '#eee',
								padding: 10,
								borderRadius: 12,
								maxWidth: '80%',
							}}
						>
							<Text style={{ color: item.me ? '#fff' : '#000' }}>{item.text}</Text>
						</View>
					</View>
				)}
			/>
			<View style={{ flexDirection: 'row', gap: 8, padding: 12, borderTopWidth: 1, borderColor: '#eee' }}>
				<TextInput placeholder="메시지 입력" style={{ flex: 1, borderWidth: 1, borderRadius: 10, padding: 12, borderColor: '#ddd' }} />
				<Pressable style={{ backgroundColor: '#222', paddingHorizontal: 16, borderRadius: 10, justifyContent: 'center' }}>
					<Text style={{ color: '#fff' }}>전송</Text>
				</Pressable>
			</View>
		</SafeAreaView>
	);
}






