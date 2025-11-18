import { Tabs, Stack } from 'expo-router';
import { useEffect } from 'react';
import { Platform } from 'react-native';

export default function RootLayout() {
	useEffect(() => {
		// Future: splash screen handling, fonts, etc.
	}, []);

	return (
		<Stack screenOptions={{ headerShown: false }}>
			<Stack.Screen name="(tabs)" options={{ headerShown: false }} />
			<Stack.Screen 
				name="auth/login" 
				options={{ 
					presentation: Platform.select({ ios: 'formSheet', android: 'card', default: 'card' }), 
					title: '로그인',
					headerShown: true,
				}} 
			/>
		</Stack>
	);
}






