import { Tabs } from 'expo-router';
import { Platform } from 'react-native';

export default function TabsLayout() {
	return (
		<Tabs
			screenOptions={{
				headerShown: true,
				tabBarStyle: Platform.select({
					ios: { height: 60, paddingBottom: 10, paddingTop: 8 },
					default: {},
				}),
			}}
		>
			<Tabs.Screen name="index" options={{ title: '홈' }} />
			<Tabs.Screen name="write/index" options={{ title: '등록' }} />
			<Tabs.Screen name="chat/index" options={{ title: '채팅' }} />
			<Tabs.Screen name="mypage/index" options={{ title: '마이' }} />
		</Tabs>
	);
}






