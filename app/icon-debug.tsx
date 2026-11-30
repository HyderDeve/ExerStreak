// TEMPORARY: save as app/icon-debug.tsx, open it, then delete it.
import { Ionicons } from "@expo/vector-icons";
import * as Font from "expo-font";
import { Platform, Text, View } from "react-native";

const glyph = String.fromCodePoint(Ionicons.glyphMap["home-outline"] as number);

export default function IconDebug() {
  return (
    <View style={{ flex: 1, padding: 24, paddingTop: 80, gap: 20, backgroundColor: "#fff" }}>
      <Text style={{ fontSize: 16 }}>1) Ionicons component:</Text>
      <Ionicons name="home-outline" size={40} color="#000" />

      <Text style={{ fontSize: 16 }}>2) Raw Text with the icon font:</Text>
      <Text style={{ fontFamily: "ionicons", fontSize: 40, color: "#000" }}>{glyph}</Text>

      <Text style={{ fontSize: 16 }}>
        3) Font.isLoaded("ionicons") = {String(Font.isLoaded("ionicons"))}
      </Text>
      <Text style={{ fontSize: 16 }}>
        4) Platform: {Platform.OS} {String(Platform.Version)}
      </Text>
    </View>
  );
}

// router.push("/icon-debug")