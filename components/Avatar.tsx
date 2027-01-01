import { initialOf } from "@/lib/utils";
import { Image, Pressable, Text, View } from "react-native";

type Props = {
  name: string;
  uri?: string;
  size?: number;
  onPress?: () => void;
};

const Avatar = ({ name, uri, size = 36, onPress }: Props) => {
  const style = { width: size, height: size, borderRadius: size / 2 };
  const content = uri ? (
    <Image source={{ uri }} style={style} resizeMode="cover" />
  ) : (
    <Text className="home-avatar-text" style={{ fontSize: size * 0.38 }}>{initialOf(name)}</Text>
  );

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        className="items-center justify-center overflow-hidden rounded-full bg-muted dark:bg-dark-muted"
        style={style}
        accessibilityRole="button"
        accessibilityLabel="Change profile photo"
      >
        {content}
      </Pressable>
    );
  }

  return (
    <View className="items-center justify-center overflow-hidden rounded-full bg-muted dark:bg-dark-muted" style={style}>
      {content}
    </View>
  );
};

export default Avatar;
