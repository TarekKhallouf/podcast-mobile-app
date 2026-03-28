import { useUser } from "@clerk/expo";
import { Link } from "expo-router";
import {
  ActivityIndicator,
  Image,
  Pressable,
  Text,
  View,
} from "react-native";

const AVATAR_SIZE = 32;

function initialsFromUser(
  user: ReturnType<typeof useUser>["user"],
): string {
  if (!user) return "?";
  const a = user.firstName?.charAt(0);
  const b = user.lastName?.charAt(0);
  if (a && b) return `${a}${b}`.toUpperCase();
  if (a) return a.toUpperCase();
  const email = user.primaryEmailAddress?.emailAddress;
  if (email) return email.slice(0, 1).toUpperCase();
  return "U";
}

export function HomeProfileHeaderButton() {
  const { user, isLoaded } = useUser();

  if (!isLoaded) {
    return (
      <View
        style={{
          width: AVATAR_SIZE + 16,
          height: AVATAR_SIZE + 16,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <ActivityIndicator size="small" />
      </View>
    );
  }

  return (
    <Link href="/profile" asChild>
      <Pressable
        style={{ paddingHorizontal: 8, paddingVertical: 8 }}
        accessibilityRole="button"
        accessibilityLabel="Open profile"
      >
        {user?.imageUrl ? (
          <Image
            source={{ uri: user.imageUrl }}
            style={{
              width: AVATAR_SIZE,
              height: AVATAR_SIZE,
              borderRadius: AVATAR_SIZE / 2,
            }}
          />
        ) : (
          <View
            style={{
              width: AVATAR_SIZE,
              height: AVATAR_SIZE,
              borderRadius: AVATAR_SIZE / 2,
              backgroundColor: "#c7c7cc",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Text
              style={{
                fontSize: 14,
                fontWeight: "600",
                color: "#fff",
              }}
            >
              {initialsFromUser(user)}
            </Text>
          </View>
        )}
      </Pressable>
    </Link>
  );
}
