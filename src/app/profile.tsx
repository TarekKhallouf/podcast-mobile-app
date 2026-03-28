import { useAuth, useUser } from "@clerk/expo";
import { useRouter } from "expo-router";
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";

function initialsFromUser(user: ReturnType<typeof useUser>["user"]) {
  if (!user) return "?";
  const a = user.firstName?.charAt(0);
  const b = user.lastName?.charAt(0);
  if (a && b) return `${a}${b}`.toUpperCase();
  if (a) return a.toUpperCase();
  const email = user.primaryEmailAddress?.emailAddress;
  if (email) return email.slice(0, 2).toUpperCase();
  return "U";
}

export default function ProfileScreen() {
  const { user, isLoaded: userLoaded } = useUser();
  const { signOut, isLoaded: authLoaded } = useAuth();
  const router = useRouter();

  const handleSignOut = async () => {
    await signOut();
    router.replace("/sign-in");
  };

  if (!userLoaded || !authLoaded) {
    return (
      <View
        style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
      >
        <ActivityIndicator />
      </View>
    );
  }

  const displayName =
    user?.fullName ||
    user?.primaryEmailAddress?.emailAddress ||
    "User";

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{
        flexGrow: 1,
        padding: 24,
        gap: 24,
        alignItems: "center",
      }}
    >
      {user?.imageUrl ? (
        <Image
          source={{ uri: user.imageUrl }}
          style={{ width: 96, height: 96, borderRadius: 48 }}
        />
      ) : (
        <View
          style={{
            width: 96,
            height: 96,
            borderRadius: 48,
            backgroundColor: "#e8e8e8",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text selectable style={{ fontSize: 32, fontWeight: "600" }}>
            {initialsFromUser(user)}
          </Text>
        </View>
      )}
      <Text
        selectable
        style={{ fontSize: 22, fontWeight: "600", textAlign: "center" }}
      >
        {displayName}
      </Text>
      <Pressable
        onPress={handleSignOut}
        style={{
          marginTop: 32,
          paddingVertical: 14,
          paddingHorizontal: 28,
          borderRadius: 12,
          backgroundColor: "#f5f5f5",
          borderWidth: 1,
          borderColor: "#e0e0e0",
        }}
      >
        <Text
          selectable
          style={{
            fontSize: 17,
            fontWeight: "600",
            color: "#c00",
            textAlign: "center",
          }}
        >
          Sign out
        </Text>
      </Pressable>
    </ScrollView>
  );
}
