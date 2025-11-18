import { Link } from 'expo-router';
import { Text, View, StyleSheet, Pressable, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import SettingIcon from '../../../components/icons/SettingIcon';
import MenuListItem from '../../../components/MenuListItem';

export default function MyPageScreen() {
	return (
		<SafeAreaView edges={['top', 'left', 'right']} style={styles.container}>
			{/* Header */}
			<View style={styles.header}>
				<Text style={styles.headerTitle}>내 정보</Text>
				<Pressable style={styles.settingButton}>
					<SettingIcon width={24} height={24} color="#0A0A0A" />
				</Pressable>
			</View>

			<ScrollView style={styles.scrollView}>
				{/* Profile Section */}
				<View style={styles.profileSection}>
					<View style={styles.profileImage}>
						<Text style={styles.profileEmoji}>👤</Text>
					</View>
					<View style={styles.profileInfo}>
						<Text style={styles.profileName}>김현남</Text>
						<Text style={styles.profileSchool}>한남대학교</Text>
						<Text style={styles.profileEmail}>student@hannam.ac.kr</Text>
					</View>
				</View>

				{/* Stats Section */}
				<View style={styles.statsSection}>
					<View style={styles.statItem}>
						<Text style={styles.statValue}>36.5°C</Text>
						<Text style={styles.statLabel}>매너온도</Text>
					</View>
					<View style={styles.statDivider} />
					<View style={styles.statItem}>
						<Text style={styles.statValue}>⭐ 4.8</Text>
						<Text style={styles.statLabel}>평점</Text>
					</View>
					<View style={styles.statDivider} />
					<View style={styles.statItem}>
						<Text style={styles.statValue}>12건</Text>
						<Text style={styles.statLabel}>거래완료</Text>
					</View>
				</View>

				{/* 나의 활동 */}
				<View style={styles.section}>
					<Text style={styles.sectionTitle}>나의 활동</Text>
					<View style={styles.activityGrid}>
						<Pressable style={styles.activityItem}>
							<Text style={styles.activityIcon}>❤️</Text>
							<Text style={styles.activityLabel}>관심목록</Text>
							<Text style={styles.activityCount}>8</Text>
						</Pressable>
						<Pressable style={styles.activityItem}>
							<Text style={styles.activityIcon}>💬</Text>
							<Text style={styles.activityLabel}>채팅</Text>
							<Text style={styles.activityCount}>3</Text>
						</Pressable>
						<Pressable style={styles.activityItem}>
							<Text style={styles.activityIcon}>📝</Text>
							<Text style={styles.activityLabel}>내 게시글</Text>
							<Text style={styles.activityCount}>15</Text>
						</Pressable>
						<Pressable style={styles.activityItem}>
							<Text style={styles.activityIcon}>🎒</Text>
							<Text style={styles.activityLabel}>프로젝트</Text>
							<Text style={styles.activityCount}>5</Text>
						</Pressable>
					</View>
				</View>

				{/* 거래 내역 */}
				<View style={styles.section}>
					<Text style={styles.sectionTitle}>거래 내역</Text>
					<View style={styles.menuList}>
						<MenuListItem title="판매 내역" />
						<View style={styles.divider} />
						<MenuListItem title="구매 내역" />
						<View style={styles.divider} />
						<MenuListItem title="공동구매 참여" />
					</View>
				</View>

				{/* 외주 프로젝트 */}
				<View style={styles.section}>
					<Text style={styles.sectionTitle}>외주 프로젝트</Text>
					<View style={styles.menuList}>
						<MenuListItem title="등록한 프로젝트" value="2건" />
						<View style={styles.divider} />
						<MenuListItem title="제안한 프로젝트" value="5건" />
						<View style={styles.divider} />
						<MenuListItem title="완료한 프로젝트" value="12건" />
					</View>
				</View>

				{/* 받은 후기 */}
				<View style={styles.section}>
					<View style={styles.menuList}>
						<MenuListItem title="받은 후기" value="24개" />
					</View>
				</View>

				{/* 설정 */}
				<View style={styles.section}>
					<Text style={styles.sectionTitle}>설정</Text>
					<View style={styles.menuList}>
						<MenuListItem icon={<Text style={styles.menuIcon}>🔔</Text>} title="알림 설정" />
						<View style={styles.divider} />
						<MenuListItem icon={<Text style={styles.menuIcon}>❓</Text>} title="고객센터" />
						<View style={styles.divider} />
						<MenuListItem icon={<Text style={styles.menuIcon}>📄</Text>} title="이용약관" />
					</View>
				</View>

				{/* 로그아웃 */}
				<View style={styles.section}>
					<Pressable style={styles.logoutButton}>
						<Text style={styles.logoutIcon}>🚪</Text>
						<Text style={styles.logoutText}>로그아웃</Text>
					</Pressable>
				</View>

				{/* 앱 정보 */}
				<View style={styles.appInfo}>
					<Text style={styles.appVersion}>캠마켓 v1.0.0</Text>
					<Text style={styles.appCopyright}>대학생 전용 중고 플랫폼</Text>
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
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		padding: 16,
		backgroundColor: '#fff',
		borderBottomWidth: 1,
		borderBottomColor: '#e5e7eb',
	},
	headerTitle: {
		fontSize: 20,
		fontWeight: '600',
	},
	settingButton: {
		padding: 4,
	},
	scrollView: {
		flex: 1,
	},
	profileSection: {
		flexDirection: 'row',
		padding: 20,
		backgroundColor: '#fff',
		gap: 16,
		borderBottomWidth: 8,
		borderBottomColor: '#f9fafb',
	},
	profileImage: {
		width: 72,
		height: 72,
		borderRadius: 36,
		backgroundColor: '#e5e7eb',
		justifyContent: 'center',
		alignItems: 'center',
	},
	profileEmoji: {
		fontSize: 36,
	},
	profileInfo: {
		flex: 1,
		justifyContent: 'center',
		gap: 4,
	},
	profileName: {
		fontSize: 20,
		fontWeight: '700',
	},
	profileSchool: {
		fontSize: 14,
		color: '#6b7280',
	},
	profileEmail: {
		fontSize: 13,
		color: '#9ca3af',
	},
	statsSection: {
		flexDirection: 'row',
		backgroundColor: '#fff',
		paddingVertical: 20,
		paddingHorizontal: 16,
		borderBottomWidth: 8,
		borderBottomColor: '#f9fafb',
	},
	statItem: {
		flex: 1,
		alignItems: 'center',
		gap: 4,
	},
	statValue: {
		fontSize: 18,
		fontWeight: '700',
		color: '#FF6900',
	},
	statLabel: {
		fontSize: 12,
		color: '#9ca3af',
	},
	statDivider: {
		width: 1,
		backgroundColor: '#e5e7eb',
	},
	section: {
		marginBottom: 8,
		backgroundColor: '#fff',
	},
	sectionTitle: {
		fontSize: 16,
		fontWeight: '600',
		padding: 16,
		paddingBottom: 12,
	},
	activityGrid: {
		flexDirection: 'row',
		paddingHorizontal: 16,
		paddingBottom: 16,
	},
	activityItem: {
		flex: 1,
		alignItems: 'center',
		gap: 8,
	},
	activityIcon: {
		fontSize: 32,
	},
	activityLabel: {
		fontSize: 12,
		color: '#6b7280',
	},
	activityCount: {
		fontSize: 14,
		fontWeight: '600',
		color: '#FF6900',
	},
	menuList: {
		backgroundColor: '#fff',
	},
	divider: {
		height: 1,
		backgroundColor: '#f3f4f6',
		marginLeft: 16,
	},
	menuIcon: {
		fontSize: 20,
	},
	logoutButton: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'center',
		padding: 16,
		gap: 8,
	},
	logoutIcon: {
		fontSize: 20,
	},
	logoutText: {
		fontSize: 16,
		color: '#ef4444',
		fontWeight: '500',
	},
	appInfo: {
		alignItems: 'center',
		paddingVertical: 32,
		gap: 4,
	},
	appVersion: {
		fontSize: 13,
		color: '#9ca3af',
	},
	appCopyright: {
		fontSize: 12,
		color: '#d1d5db',
	},
});






