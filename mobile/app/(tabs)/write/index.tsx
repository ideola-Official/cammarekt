import { Text, TextInput, View, Pressable, StyleSheet, ScrollView, Image } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';
import BellIcon from '../../../components/icons/BellIcon';
import BagIcon from '../../../components/icons/BagIcon';
import JobIcon from '../../../components/icons/JobIcon';

const categories = [
  { id: 'design', name: '디자인', image: require('../../../assets/icon/cam_job_icon1.png') },
  { id: 'marketing', name: '마케팅', image: require('../../../assets/icon/cam_job_icon2.png') },
  { id: 'it', name: 'IT·프로그래밍', image: require('../../../assets/icon/cam_job_icon3.png') },
  { id: 'video', name: '영상·사진·음향', image: require('../../../assets/icon/cam_job_icon4.png') },
  { id: 'writing', name: '문서·글쓰기', image: require('../../../assets/icon/cam_job_icon5.png') },
  { id: 'translation', name: '번역·통역', image: require('../../../assets/icon/cam_job_icon6.png') },
];

const mockProjects = [
  {
    id: '1',
    category: '디자인',
    title: '로고 디자인 작업 의뢰합니다',
    description: '창업 동아리 로고 디자인을 부탁드립니다. 심플하고 모던한 느낌으로 제작해주세요.',
    price: 50000,
    deadline: '5시간 전',
    chats: 3,
  },
];

export default function ProjectScreen() {
  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>외주 프로젝트</Text>
        <Pressable style={styles.bellButton}>
          <BellIcon width={24} height={24} color="#0A0A0A" />
          <View style={styles.notificationDot} />
        </Pressable>
      </View>

      <ScrollView style={styles.content}>
        {/* Search Bar */}
        <View style={styles.searchSection}>
          <View style={styles.searchBar}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              placeholder="어떤 외주를 찾으시나요?"
              style={styles.searchInput}
              placeholderTextColor="#9ca3af"
            />
          </View>
        </View>

        {/* Banner */}
        <View style={styles.banner}>
          <Text style={styles.bannerTitle}>대학생 외주 플랫폼</Text>
          <Text style={styles.bannerSubtitle}>재능을 공유하고 프로젝트를 찾아보세요</Text>
          <View style={styles.bannerButtons}>
            <Pressable style={styles.bannerButtonOutline}>
              <BagIcon width={20} height={20} color="#FF6900" />
              <Text style={styles.bannerButtonOutlineText}>외주 등록하기</Text>
            </Pressable>
            <Pressable style={styles.bannerButtonSolid}>
              <JobIcon width={20} height={20} color="#fff" />
              <Text style={styles.bannerButtonSolidText}>작업자 등록하기</Text>
            </Pressable>
          </View>
        </View>

        {/* Categories */}
        <View style={styles.categorySection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>카테고리</Text>
            <Pressable>
              <Text style={styles.seeAll}>전체보기 ›</Text>
            </Pressable>
          </View>
          <View style={styles.categoryGrid}>
            {categories.map((category) => (
              <Pressable key={category.id} style={styles.categoryItem}>
                <View style={styles.categoryBox}>
                  <Image source={category.image} style={styles.categoryImage} />
                  <Text style={styles.categoryName}>{category.name}</Text>
                </View>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Recommended Projects */}
        <View style={styles.projectSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>추천 프로젝트</Text>
            <Pressable>
              <Text style={styles.seeAll}>더보기 ›</Text>
            </Pressable>
          </View>
          {mockProjects.map((project) => (
            <Pressable key={project.id} style={styles.projectCard}>
              <View style={styles.projectCategoryBadge}>
                <Text style={styles.projectCategoryText}>{project.category}</Text>
              </View>
              <Text style={styles.projectTitle}>{project.title}</Text>
              <Text style={styles.projectDescription} numberOfLines={2}>
                {project.description}
              </Text>
              <View style={styles.projectFooter}>
                <Text style={styles.projectPrice}>{project.price.toLocaleString()}원 ~</Text>
                <Text style={styles.projectChats}>채팅 {project.chats}</Text>
              </View>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
  },
  bellButton: {
    position: 'relative',
    padding: 4,
  },
  notificationDot: {
    position: 'absolute',
    top: 2,
    right: 2,
    width: 8,
    height: 8,
    backgroundColor: '#ef4444',
    borderRadius: 4,
  },
  content: {
    flex: 1,
  },
  searchSection: {
    padding: 16,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
  },
  searchIcon: {
    fontSize: 18,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#000',
  },
  banner: {
    backgroundColor: '#FF6900',
    margin: 16,
    padding: 20,
    borderRadius: 12,
    gap: 12,
  },
  bannerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
  },
  bannerSubtitle: {
    fontSize: 14,
    color: '#fff',
    opacity: 0.9,
  },
  bannerButtons: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
  },
  bannerButtonOutline: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    paddingVertical: 10,
    borderRadius: 8,
    gap: 4,
  },
  bannerButtonOutlineText: {
    fontSize: 14,
    color: '#FF6900',
    fontWeight: '600',
  },
  bannerButtonSolid: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ff8534',
    paddingVertical: 10,
    borderRadius: 8,
    gap: 6,
  },
  bannerButtonSolidText: {
    fontSize: 14,
    color: '#fff',
    fontWeight: '600',
  },
  categorySection: {
    padding: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  seeAll: {
    fontSize: 14,
    color: '#6b7280',
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    justifyContent: 'space-between',
  },
  categoryItem: {
    width: '31%',
  },
  categoryBox: {
    backgroundColor: '#f9fafb',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: '#f3f4f6',
  },
  categoryImage: {
    width: 47,
    height: 47,
  },
  categoryName: {
    fontSize: 12,
    color: '#374151',
    textAlign: 'center',
    fontWeight: '500',
  },
  projectSection: {
    padding: 16,
    paddingTop: 0,
  },
  projectCard: {
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    gap: 8,
  },
  projectCategoryBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#fff7ed',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 4,
  },
  projectCategoryText: {
    fontSize: 12,
    color: '#FF6900',
    fontWeight: '600',
  },
  projectTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  projectDescription: {
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 20,
  },
  projectFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  projectPrice: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FF6900',
  },
  projectChats: {
    fontSize: 13,
    color: '#9ca3af',
  },
});
