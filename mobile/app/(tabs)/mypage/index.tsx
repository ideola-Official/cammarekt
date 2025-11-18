import { Link } from 'expo-router';
import { Text, View, StyleSheet, Pressable, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function MyPageScreen() {
	return (
		<SafeAreaView edges={['top', 'left', 'right']} style={styles.container}>
			{/* Header */}
			<View style={styles.header}>
				<Text style={styles.headerTitle}>나의 캠마</Text>
			</View>

			<ScrollView>
				{/* Profile Section */}
				<View style={styles.profileSection}>
					<View style={styles.profileIcon}>
						<Text style={styles.profileEmoji}>👤</Text>
					</View>
					<View style={styles.profileInfo}>
						<Text style={styles.profileName}>게스트</Text>
						<Link href="/auth/login" asChild>
							<Pressable>
								<Text style={styles.loginLink}>로그인하고 더 많은 기능을 이용하세요 →</Text>
							</Pressable>
						</Link>
					</View>
				</View>

				{/* Stats Section */}
				<View style={styles.statsSection}>
					<View style={styles.statItem}>
						<Text style={styles.statNumber}>0</Text>
						<Text style={styles.statLabel}>판매내역</Text>
					</View>
					<View style={styles.statDivider} />
					<View style={styles.statItem}>
						<Text style={styles.statNumber}>0</Text>
						<Text style={styles.statLabel}>구매내역</Text>
					</View>
					<View style={styles.statDivider} />
					<View style={styles.statItem}>
						<Text style={styles.statNumber}>0</Text>
						<Text style={styles.statLabel}>관심목록</Text>
					</View>
				</View>

				{/* Menu Section */}
				<View style={styles.menuSection}>
					<Pressable style={styles.menuItem}>
						<Text style={styles.menuText}>판매 물품 관리</Text>
						<Text style={styles.menuArrow}>›</Text>
					</Pressable>
					<Pressable style={styles.menuItem}>
						<Text style={styles.menuText}>구매 내역</Text>
						<Text style={styles.menuArrow}>›</Text>
					</Pressable>
					<Pressable style={styles.menuItem}>
						<Text style={styles.menuText}>관심 목록</Text>
						<Text style={styles.menuArrow}>›</Text>
					</Pressable>
				</View>

				<View style={styles.menuSection}>
					<Pressable style={styles.menuItem}>
						<Text style={styles.menuText}>공지사항</Text>
						<Text style={styles.menuArrow}>›</Text>
					</Pressable>
					<Pressable style={styles.menuItem}>
						<Text style={styles.menuText}>고객센터</Text>
						<Text style={styles.menuArrow}>›</Text>
					</Pressable>
					<Pressable style={styles.menuItem}>
						<Text style={styles.menuText}>설정</Text>
						<Text style={styles.menuArrow}>›</Text>
					</Pressable>
				</View>
			</ScrollView>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: '#f9fafb',
	},
	header: {
		padding: 16,
		backgroundColor: '#fff',
		borderBottomWidth: 1,
		borderBottomColor: '#e5e7eb',
	},
	headerTitle: {
		fontSize: 20,
		fontWeight: '600',
	},
	profileSection: {
		flexDirection: 'row',
		padding: 20,
		backgroundColor: '#fff',
		marginBottom: 8,
		gap: 16,
	},
	profileIcon: {
		width: 64,
		height: 64,
		borderRadius: 32,
		backgroundColor: '#f3f4f6',
		justifyContent: 'center',
		alignItems: 'center',
	},
	profileEmoji: {
		fontSize: 32,
	},
	profileInfo: {
		flex: 1,
		justifyContent: 'center',
	},
	profileName: {
		fontSize: 18,
		fontWeight: '600',
		marginBottom: 4,
	},
	loginLink: {
		fontSize: 14,
		color: '#f97316',
	},
	statsSection: {
		flexDirection: 'row',
		backgroundColor: '#fff',
		padding: 20,
		marginBottom: 8,
	},
	statItem: {
		flex: 1,
		alignItems: 'center',
	},
	statNumber: {
		fontSize: 20,
		fontWeight: '600',
		marginBottom: 4,
	},
	statLabel: {
		fontSize: 12,
		color: '#6b7280',
	},
	statDivider: {
		width: 1,
		backgroundColor: '#e5e7eb',
	},
	menuSection: {
		backgroundColor: '#fff',
		marginBottom: 8,
	},
	menuItem: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		padding: 16,
		borderBottomWidth: 1,
		borderBottomColor: '#f3f4f6',
	},
	menuText: {
		fontSize: 16,
	},
	menuArrow: {
		fontSize: 24,
		color: '#9ca3af',
	},
});






