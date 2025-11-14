import { SafeAreaView, Text, TextInput, View, Pressable } from 'react-native';
import { useRouter } from 'expo-router';

export default function LoginScreen() {
	const router = useRouter();
	return (
		<SafeAreaView style={{ flex: 1 }}>
			<View style={{ padding: 16, gap: 12 }}>
				<Text style={{ fontSize: 20, fontWeight: '700' }}>로그인</Text>
				<TextInput placeholder="이메일" autoCapitalize="none" keyboardType="email-address" style={{ borderWidth: 1, borderRadius: 10, padding: 12, borderColor: '#ddd' }} />
				<TextInput placeholder="비밀번호" secureTextEntry style={{ borderWidth: 1, borderRadius: 10, padding: 12, borderColor: '#ddd' }} />
				<Pressable
					onPress={() => router.back()}
					style={{ backgroundColor: '#222', padding: 14, borderRadius: 10 }}
				>
					<Text style={{ color: '#fff', textAlign: 'center', fontWeight: '600' }}>로그인 (Mock)</Text>
				</Pressable>
			</View>
		</SafeAreaView>
	);
}






