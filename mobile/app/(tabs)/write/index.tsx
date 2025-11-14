import { SafeAreaView, Text, TextInput, View, Pressable, StyleSheet, ScrollView } from "react-native";

export default function WriteScreen() {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.cancelButton}>
          <Text style={styles.cancelText}>취소</Text>
        </Pressable>
        <Text style={styles.headerTitle}>글쓰기</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content}>
        {/* Image Upload */}
        <View style={styles.imageSection}>
          <Pressable style={styles.imageUploadButton}>
            <Text style={styles.imageUploadIcon}>📷</Text>
            <Text style={styles.imageUploadText}>사진 추가</Text>
            <Text style={styles.imageUploadCount}>0/10</Text>
          </Pressable>
        </View>

        {/* Form */}
        <View style={styles.formSection}>
          <TextInput
            placeholder="글 제목"
            style={styles.titleInput}
            placeholderTextColor="#9ca3af"
          />
          
          <View style={styles.categoryRow}>
            <Pressable style={[styles.categoryButton, styles.categoryButtonActive]}>
              <Text style={styles.categoryTextActive}>리셀</Text>
            </Pressable>
            <Pressable style={styles.categoryButton}>
              <Text style={styles.categoryText}>공동구매</Text>
            </Pressable>
          </View>

          <TextInput
            placeholder="가격 (원)"
            keyboardType="number-pad"
            style={styles.priceInput}
            placeholderTextColor="#9ca3af"
          />

          <TextInput
            placeholder="자세한 설명을 입력해주세요."
            multiline
            style={styles.descriptionInput}
            placeholderTextColor="#9ca3af"
            textAlignVertical="top"
          />
        </View>
      </ScrollView>

      {/* Submit Button */}
      <View style={styles.footer}>
        <Pressable style={styles.submitButton}>
          <Text style={styles.submitButtonText}>작성 완료</Text>
        </Pressable>
      </View>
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
  cancelButton: {
    padding: 4,
  },
  cancelText: {
    fontSize: 16,
    color: '#6b7280',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
  },
  imageSection: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  imageUploadButton: {
    width: 100,
    height: 100,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f9fafb',
  },
  imageUploadIcon: {
    fontSize: 32,
    marginBottom: 4,
  },
  imageUploadText: {
    fontSize: 12,
    color: '#6b7280',
    marginBottom: 2,
  },
  imageUploadCount: {
    fontSize: 11,
    color: '#9ca3af',
  },
  formSection: {
    padding: 16,
    gap: 16,
  },
  titleInput: {
    fontSize: 16,
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  categoryRow: {
    flexDirection: 'row',
    gap: 8,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f3f4f6',
  },
  categoryButtonActive: {
    backgroundColor: '#f97316',
  },
  categoryText: {
    fontSize: 14,
    color: '#374151',
  },
  categoryTextActive: {
    fontSize: 14,
    color: '#fff',
    fontWeight: '500',
  },
  priceInput: {
    fontSize: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
  },
  descriptionInput: {
    fontSize: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    minHeight: 200,
  },
  footer: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  submitButton: {
    backgroundColor: '#f97316',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
