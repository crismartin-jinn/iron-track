import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useWorkout } from "../../contexts/WorkoutContext";

const EXERCISE_GROUPS = {
  Legs: ["Squat", "Deadlift", "Lunge"],
  Chest: ["Bench Press", "Dips"],
  Back: ["Barbell Row", "Pull Up"],
  Shoulders: ["Overhead Press"],
};

export default function AddWorkout() {
  const { activePlan, setActivePlan } = useWorkout();
  const router = useRouter();
  const [exercise, setExercise] = useState("");
  const [weight, setWeight] = useState("");

  useEffect(() => setExercise(""), [activePlan]);

  const handleSaveWorkout = async () => {
    if (!exercise.trim() || !weight.trim()) {
      Alert.alert("Error", "Please fill in both exercise and weight.");
      return;
    }

    const weightNumber = parseFloat(weight);
    if (isNaN(weightNumber) || weightNumber <= 0) {
      Alert.alert("Invalid Input", "Please enter a valid, positive number for weight.");
      return;
    }

    const newWorkout = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`, // More robust unique ID
      exercise,
      weight,
      date: new Date().toLocaleDateString(),
    };

    try {
      const existingWorkoutsJSON = await AsyncStorage.getItem("workouts");
      const existingWorkouts = existingWorkoutsJSON ? JSON.parse(existingWorkoutsJSON) : [];
      const updatedWorkouts = [...existingWorkouts, newWorkout];
      await AsyncStorage.setItem("workouts", JSON.stringify(updatedWorkouts));

      Alert.alert("Success", "Workout saved successfully!");
      setExercise("");
      setWeight("");
      
      // Navigate to History so user sees the new item immediately
      router.push("/(tabs)/history");
    } catch (error) {
      console.error("Failed to save workout", error);
      Alert.alert("Error", "Failed to save workout.");
    }
  };

  const handleEndWorkout = () => {
    setActivePlan(null);
    setExercise("");
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Text style={styles.header}>New Entry</Text>
      <Text style={styles.subHeader}>Log your latest achievement</Text>

      <View style={styles.form}>
        <Text style={styles.label}>Exercise</Text>
        <TextInput
          placeholder="Type or select an exercise"
          placeholderTextColor="#555"
          style={styles.input}
          value={exercise}
          onChangeText={setExercise}
        />

        {activePlan ? (
          <View>
            <View style={styles.activePlanHeader}>
              <Text style={styles.sectionTitle}>Plan: {activePlan.name}</Text>
              <Pressable onPress={handleEndWorkout}>
                <Text style={styles.endWorkoutText}>End Workout</Text>
              </Pressable>
            </View>
            <View style={styles.chipContainer}>
              {activePlan.exercises.map((ex) => (
                <Pressable
                  key={ex}
                  style={[styles.chip, exercise === ex && styles.chipSelected]}
                  onPress={() => setExercise(ex)}
                >
                  <Text style={[styles.chipText, exercise === ex && styles.chipTextSelected]}>{ex}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        ) : (
          <View>
            <Text style={styles.sectionTitle}>Or Quick Select</Text>
            {Object.entries(EXERCISE_GROUPS).map(([group, exercises]) => (
              <View key={group} style={{ marginBottom: 16 }}>
                <Text style={styles.groupTitle}>{group}</Text>
                <View style={styles.chipContainer}>
                  {exercises.map((ex) => (
                    <Pressable
                      key={ex}
                      style={[styles.chip, exercise === ex && styles.chipSelected]}
                      onPress={() => setExercise(ex)}
                    >
                      <Text style={[styles.chipText, exercise === ex && styles.chipTextSelected]}>{ex}</Text>
                    </Pressable>
                  ))}
                </View>
              </View>
            ))}
          </View>
        )}

        <Text style={styles.label}>Weight</Text>
        <TextInput
          placeholder="0 kg"
          placeholderTextColor="#555"
          keyboardType="numeric"
          style={styles.input}
          value={weight}
          onChangeText={setWeight}
        />

        <Pressable style={styles.button} onPress={handleSaveWorkout}>
          <Text style={styles.buttonText}>Save Workout</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#101010" },
  content: { padding: 24, paddingTop: 60 },
  header: { fontSize: 32, fontWeight: "bold", color: "#fff" },
  subHeader: { fontSize: 16, color: "#888", marginBottom: 40 },
  form: { gap: 24 },
  label: { color: "#ccc", fontSize: 14, marginLeft: 4, marginBottom: -8, zIndex: 1 },
  sectionTitle: { color: "#ccc", fontSize: 14, fontWeight: "600", marginBottom: 12 },
  activePlanHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  endWorkoutText: { color: "#FF453A", fontSize: 14, fontWeight: "600", padding: 4 },
  groupTitle: { color: "#888", fontSize: 14, fontWeight: "600", marginBottom: 12, textTransform: "uppercase" },
  chipContainer: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  chip: { paddingVertical: 12, paddingHorizontal: 16, borderRadius: 20, backgroundColor: "#1C1C1E", borderWidth: 1, borderColor: "#2C2C2E" },
  chipSelected: { backgroundColor: "#64D2FF", borderColor: "#64D2FF" },
  chipText: { color: "#fff", fontSize: 14 },
  chipTextSelected: { color: "#000", fontWeight: "bold" },
  input: { backgroundColor: "#1C1C1E", color: "#fff", padding: 18, borderRadius: 16, fontSize: 16 },
  button: { backgroundColor: "#64D2FF", padding: 16, borderRadius: 16, alignItems: "center", marginTop: 10 },
  buttonText: { color: "#000", fontWeight: "bold", fontSize: 17 },
});