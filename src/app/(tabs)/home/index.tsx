import { ActivityIndicator, FlatList, Text, View } from "react-native";
import { fetchTrending } from "@/services/podcast_index";
import { useQuery } from "@tanstack/react-query";

export default function HomeScreen() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["trending"],
    queryFn: () => fetchTrending(),
  });

  if (isLoading) return <ActivityIndicator />;
  if (error) return <Text>Failed to fetch trending</Text>;

  const onPress = async () => {
    const data = await fetchTrending();
    console.log(JSON.stringify(data, null, 2));
  };

  return (
    <FlatList
      data={data?.feeds}
      renderItem={({ item }) => <Text>{item.title}</Text>}
      contentInsetAdjustmentBehavior="automatic"
    />
  );
}
