import { Stack } from "expo-router";

export default function NewStackLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: "New",
          headerLargeTitle: true,
        }}
      />
    </Stack>
  );
}
