import AppButton from "@/components/AppButton";
import FormField from "@/components/FormField";
import { icons } from "@/constants/icons";
import { useTheme } from "@/lib/useTheme";
import Ionicons from "@react-native-vector-icons/ionicons";
import { useState } from "react";
import { KeyboardAvoidingView, Modal, Platform, Pressable, Text, View } from "react-native";

type Props = {
  visible: boolean;
  onClose: () => void;
  onAdd: (title: string, minutes: number) => void;
};

const AddRoutineModal = ({ visible, onClose, onAdd }: Props) => {
  const { colors } = useTheme();
  const [title, setTitle] = useState("");
  const [minutes, setMinutes] = useState("10");
  const duration = Number.parseInt(minutes, 10);
  const valid = title.trim().length > 0 && duration > 0 && duration <= 600;

  const close = () => {
    setTitle("");
    setMinutes("10");
    onClose();
  };

  const submit = () => {
    if (!valid) return;
    onAdd(title.trim(), duration);
    close();
  };

  return (
    <Modal visible={visible} transparent animationType="slide" statusBarTranslucent onRequestClose={close}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} className="flex-1">
        <Pressable className="modal-overlay" onPress={close}>
          <Pressable className="modal-container" onPress={() => {}}>
            <View className="modal-header">
              <Text className="modal-title">Add your own plaque</Text>
              <Pressable className="modal-close" onPress={close} accessibilityLabel="Close">
                <Ionicons name={icons.close} size={18} color={colors.foreground} />
              </Pressable>
            </View>
            <View className="modal-body">
              <FormField label="Plaque name" placeholder="e.g. Evening swim" value={title} onChangeText={setTitle} autoCapitalize="sentences" maxLength={50} />
              <FormField label="Estimated duration" placeholder="10" unit="minutes" value={minutes} onChangeText={(value) => setMinutes(value.replace(/[^0-9]/g, ""))} keyboardType="number-pad" maxLength={3} />
              <AppButton label="Add plaque" icon="add" onPress={submit} disabled={!valid} />
            </View>
          </Pressable>
        </Pressable>
      </KeyboardAvoidingView>
    </Modal>
  );
};

export default AddRoutineModal;
