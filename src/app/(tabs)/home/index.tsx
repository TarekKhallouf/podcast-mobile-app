import { Button, Text, View } from "react-native";
import { fetchTrending } from "@/services/podcast_index";

export default function HomeScreen() {
  const onPress = async () => {
    const data = await fetchTrending();
    console.log(JSON.stringify(data, null, 2));
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text selectable>Home</Text>
      <Button title="Fetch trending" onPress={onPress} />
    </View>
  );
}
