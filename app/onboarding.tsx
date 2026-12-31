import AddRoutineModal from "@/components/AddRoutineModal";
import AppButton from "@/components/AppButton";
import Avatar from "@/components/Avatar";
import Checkbox from "@/components/checkbox";
import FormField from "@/components/FormField";
import Logo from "@/components/logo";
import RadioCard from "@/components/RadioCard";
import SegmentedControl from "@/components/SegmentedControl";
import { BODY_TYPES, DEFAULT_ROUTINE_IDS, ROUTINES } from "@/constants/data";
import { icons } from "@/constants/icons";
import { useRoutineStore } from "@/lib/routineStore";
import { useProfile } from "@/lib/useProfile";
import { useTheme } from "@/lib/useTheme";
import Ionicons from "@react-native-vector-icons/ionicons";
import * as ImagePicker from "expo-image-picker";
import { useLocalSearchParams, useRouter } from "expo-router";
import clsx from "clsx";
import { styled } from "nativewind";
import { useState } from "react";
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeAreaView);

const Onboarding = () => {
  const router = useRouter();
  const params = useLocalSearchParams<{ step?: string }>();
  const { colors } = useTheme();
  const { profile, onboarded, saveProfile } = useProfile();
  const routines = useRoutineStore((state) => state.routines);
  const customRoutines = useRoutineStore((state) => state.customRoutines);
  const setSelectedRoutineIds = useRoutineStore((state) => state.setSelectedRoutineIds);
  const addCustomRoutine = useRoutineStore((state) => state.addCustomRoutine);
  const editingPlaques = onboarded && params.step === "routines";
  const [step, setStep] = useState<1 | 2>(editingPlaques ? 2 : 1);
  const [selectedIds, setSelectedIds] = useState<string[]>(
    onboarded ? routines.map((routine) => routine.id) : DEFAULT_ROUTINE_IDS,
  );
  const [modalVisible, setModalVisible] = useState(false);
  const [form, setForm] = useState<UserProfile>(
    profile ?? {
      name: "",
      weight: "",
      weightUnit: "kg",
      height: "",
      heightUnit: "cm",
      age: "",
      bodyType: "Prefer not to say",
    },
  );

  const set = <K extends keyof UserProfile>(key: K, value: UserProfile[K]) =>
    setForm((current) => ({ ...current, [key]: value }));

  const ageNumber = Number.parseInt(form.age, 10);
  const valid =
    form.name.trim().length > 0 &&
    Number.parseFloat(form.weight) > 0 &&
    form.height.trim().length > 0 &&
    ageNumber >= 10 &&
    ageNumber <= 120;

  const pickAvatar = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert("Photo access needed", "Allow photo library access to choose a profile picture.");
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });
    if (!result.canceled) set("avatarUri", result.assets[0].uri);
  };

  const finish = () => {
    if (selectedIds.length === 0) return;
    setSelectedRoutineIds(selectedIds);
    if (onboarded) {
      if (router.canGoBack()) router.back();
      else router.replace("/(tabs)");
      return;
    }
    saveProfile({ ...form, name: form.name.trim() });
    router.replace("/(tabs)");
  };

  const handleContinue = () => {
    if (step === 2) {
      finish();
      return;
    }
    if (!valid) return;
    if (onboarded) {
      saveProfile({ ...form, name: form.name.trim() });
      if (router.canGoBack()) router.back();
      else router.replace("/(tabs)");
    } else {
      setStep(2);
    }
  };

  const addPlaque = (title: string, minutes: number) => {
    const id = `custom-${Date.now()}`;
    addCustomRoutine({
      id,
      title,
      tagline: "Your custom routine",
      description: "Complete this activity at your own pace, then mark the plaque done.",
      minutes,
      icon: icons.walk,
      exercises: [],
      done: false,
    });
    setSelectedIds((current) => [...current, id]);
  };

  const availableRoutines = [...ROUTINES, ...customRoutines];

  return (
    <SafeAreaView className="screen px-6 pt-5">
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} className="flex-1">
        {step === 1 ? (
          <>
            <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" contentContainerClassName="pb-6">
              <View className="home-header">
                <Logo />
                <Avatar name={form.name || "there"} uri={form.avatarUri} size={40} onPress={pickAvatar} />
              </View>

              <Text className="detail-title mt-6">Let’s start with you.</Text>
              <Text className="detail-copy">A few details to make your daily movement and nutrition feel more personal.</Text>
              <Pressable onPress={pickAvatar} className="mt-3 self-start" accessibilityRole="button">
                <Text className="routine-status">{form.avatarUri ? "Change profile photo" : "Add a profile photo"}</Text>
              </Pressable>

              <View className="mt-5 gap-3">
                <FormField label="Your name" value={form.name} onChangeText={(value) => set("name", value)} placeholder="Alex Morgan" autoCapitalize="words" />

                <View className="row-gap">
                  <View className="flex-1">
                    <FormField label="Current weight" value={form.weight} unit={form.weightUnit} keyboardType="decimal-pad" onChangeText={(value) => set("weight", value)} placeholder="68" />
                    <SegmentedControl options={["kg", "lb"] as const} value={form.weightUnit} onChange={(value) => set("weightUnit", value)} />
                  </View>
                  <View className="flex-1">
                    <FormField
                      label="Height"
                      value={form.height}
                      unit={form.heightUnit === "cm" ? "cm" : undefined}
                      keyboardType={form.heightUnit === "cm" ? "decimal-pad" : "default"}
                      onChangeText={(value) => set("height", value)}
                      placeholder={form.heightUnit === "cm" ? "172" : "5'8\""}
                    />
                    <SegmentedControl options={["cm", "ft / in"] as const} value={form.heightUnit} onChange={(value) => set("heightUnit", value)} />
                  </View>
                </View>

                <FormField label="Age" value={form.age} unit="years" keyboardType="number-pad" maxLength={3} onChangeText={(value) => set("age", value.replace(/[^0-9]/g, ""))} placeholder="28" />

                <View className="field">
                  <View className="flex-row items-center justify-between">
                    <Text className="field-label">Body type</Text>
                    <Text className="list-meta">Optional</Text>
                  </View>
                  <View className="radio-grid">
                    {BODY_TYPES.map((type) => (
                      <RadioCard key={type} label={type} selected={form.bodyType === type} onPress={() => set("bodyType", type)} />
                    ))}
                  </View>
                </View>
              </View>
            </ScrollView>

            <View className="pb-2 pt-2">
              <AppButton label={onboarded ? "Save profile" : "Continue"} onPress={handleContinue} disabled={!valid} />
              <Text className="footer-note">Your pace, your starting point. Edit anytime.</Text>
            </View>
          </>
        ) : (
          <>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerClassName="pb-6">
              <View className="flex-row items-center justify-between">
                <Pressable
                  onPress={() => (editingPlaques ? router.back() : setStep(1))}
                  className="back-row"
                  accessibilityRole="button"
                  accessibilityLabel="Back"
                >
                  <Ionicons name={icons.back} size={18} color={colors.foreground} />
                  <Text className="back-text">Back</Text>
                </Pressable>
                <Text className="list-meta">Step 2 of 2</Text>
              </View>

              <Text className="detail-title mt-6">Pick your plaques.</Text>
              <Text className="detail-copy mb-5">The ones you select appear on your Today page.</Text>

              <View className="gap-3">
                {availableRoutines.map((routine) => {
                  const selected = selectedIds.includes(routine.id);
                  return (
                    <Pressable
                      key={routine.id}
                      onPress={() =>
                        setSelectedIds((current) =>
                          current.includes(routine.id) ? current.filter((id) => id !== routine.id) : [...current, routine.id],
                        )
                      }
                      className={clsx("plaque-card", selected && "plaque-card-active")}
                      accessibilityRole="checkbox"
                      accessibilityState={{ checked: selected }}
                      accessibilityLabel={`${selected ? "Remove" : "Select"} ${routine.title}`}
                    >
                      <View className="routine-copy">
                        <Text className="routine-title">{routine.title}</Text>
                        <Text className="routine-meta">
                          {routine.minutes} min{routine.exercises.length ? ` · ${routine.exercises.length} exercises` : ""}
                        </Text>
                      </View>
                      <Checkbox checked={selected} />
                    </Pressable>
                  );
                })}

                <Pressable className="plaque-add" onPress={() => setModalVisible(true)} accessibilityRole="button">
                  <Ionicons name={icons.add} size={20} color={colors.primary} />
                  <Text className="routine-status text-base">Add your own plaque</Text>
                </Pressable>
              </View>
            </ScrollView>

            <View className="pb-2 pt-2">
              <Text className="footer-note mb-2 mt-0">
                {selectedIds.length} {selectedIds.length === 1 ? "plaque" : "plaques"} selected
              </Text>
              <AppButton label={onboarded ? "Save plaques" : "Start my streak"} onPress={handleContinue} disabled={selectedIds.length === 0} />
            </View>
          </>
        )}
      </KeyboardAvoidingView>
      <AddRoutineModal visible={modalVisible} onClose={() => setModalVisible(false)} onAdd={addPlaque} />
    </SafeAreaView>
  );
};

export default Onboarding;
