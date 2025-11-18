import { Tabs } from 'expo-router';
import { Platform, Text } from 'react-native';
import HomeIcon from '../../components/icons/HomeIcon';
import BagIcon from '../../components/icons/BagIcon';
import PeopleIcon from '../../components/icons/PeopleIcon';
import MyIcon from '../../components/icons/MyIcon';

export default function TabsLayout() {
	return (
		<Tabs
			screenOptions={{
				headerShown: false,
				tabBarActiveTintColor: '#FF6900',
				tabBarInactiveTintColor: '#99A1AF',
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
				tabBarIcon: ({ color, focused }) => <HomeIcon width={24} height={24} color={focused ? '#FF6900' : '#99A1AF'} />,
			}} 
		/>
		<Tabs.Screen 
			name="write/index" 
			options={{ 
				title: '외주',
				tabBarIcon: ({ color, focused }) => <BagIcon width={24} height={24} color={focused ? '#FF6900' : '#99A1AF'} />,
			}} 
		/>
		<Tabs.Screen 
			name="chat/index" 
			options={{ 
				title: '커뮤니티',
				tabBarIcon: ({ color, focused }) => <PeopleIcon width={24} height={24} color={focused ? '#FF6900' : '#99A1AF'} />,
			}} 
		/>
		<Tabs.Screen 
			name="mypage/index" 
			options={{ 
				title: '내 정보',
				tabBarIcon: ({ color, focused }) => <MyIcon width={24} height={24} color={focused ? '#FF6900' : '#99A1AF'} />,
			}} 
		/>
		<Tabs.Screen 
			name="product/[id]" 
			options={{ 
				href: null,
			}} 
		/>
		</Tabs>
	);
}






