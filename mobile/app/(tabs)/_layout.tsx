import { Tabs } from 'expo-router';
import { Platform, Text } from 'react-native';

export default function TabsLayout() {
	return (
		<Tabs
			screenOptions={{
				headerShown: false,
				tabBarActiveTintColor: '#f97316',
				tabBarInactiveTintColor: '#9ca3af',
				tabBarStyle: {
					height: Platform.select({ ios: 88, default: 60 }),
					paddingBottom: Platform.select({ ios: 28, default: 8 }),
					paddingTop: 8,
					borderTopWidth: 1,
					borderTopColor: '#e5e7eb',
					backgroundColor: '#fff',
				},
				tabBarLabelStyle: {
					fontSize: 12,
					fontWeight: '500',
				},
			}}
		>
		<Tabs.Screen 
			name="index" 
			options={{ 
				title: '홈',
				tabBarIcon: ({ color }) => <Text style={{ fontSize: 24 }}>🏠</Text>,
			}} 
		/>
		<Tabs.Screen 
			name="write/index" 
			options={{ 
				title: '글쓰기',
				tabBarIcon: ({ color }) => <Text style={{ fontSize: 24 }}>✏️</Text>,
			}} 
		/>
		<Tabs.Screen 
			name="chat/index" 
			options={{ 
				title: '채팅',
				tabBarIcon: ({ color }) => <Text style={{ fontSize: 24 }}>💬</Text>,
			}} 
		/>
		<Tabs.Screen 
			name="mypage/index" 
			options={{ 
				title: '나의 캠마',
				tabBarIcon: ({ color }) => <Text style={{ fontSize: 24 }}>👤</Text>,
			}} 
		/>
		</Tabs>
	);
}






