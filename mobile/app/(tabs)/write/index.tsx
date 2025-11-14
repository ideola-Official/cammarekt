import { SafeAreaView, Text, TextInput, View, Pressable } from "react-native";

export default function WriteScreen() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ padding: 16, gap: 12 }}>
        <Text style={{ fontSize: 20, fontWeight: "700" }}>게시글 등록</Text>
        <TextInput
          placeholder="제목"
          style={{
            borderWidth: 1,
            borderRadius: 10,
            padding: 12,
            borderColor: "#ddd",
          }}
        />
        <TextInput
          placeholder="가격"
          keyboardType="number-pad"
          style={{
            borderWidth: 1,
            borderRadius: 10,
            padding: 12,
            borderColor: "#ddd",
          }}
        />
        <TextInput
          placeholder="설명"
          multiline
          style={{
            borderWidth: 1,
            borderRadius: 10,
            padding: 12,
            borderColor: "#ddd",
            minHeight: 120,
          }}
        />
        <Pressable
          style={{ backgroundColor: "#2f6", padding: 14, borderRadius: 10 }}
        >
          <Text style={{ textAlign: "center", fontWeight: "600" }}>
            등록하기 (Mock)
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
