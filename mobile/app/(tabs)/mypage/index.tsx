import { Link } from 'expo-router';
import { SafeAreaView, Text, View } from 'react-native';

export default function MyPageScreen() {
	return (
		<SafeAreaView style={{ flex: 1 }}>
			<View style={{ padding: 16, gap: 12 }}>
				<Text style={{ fontSize: 20, fontWeight: '700' }}>마이페이지</Text>
				<Link href="/auth/login">
					<Text style={{ color: '#2b6' }}>로그인/회원가입 (데모)</Text>
				</Link>
			</View>
		</SafeAreaView>
	);
}






