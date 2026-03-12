import { useRouter } from "expo-router";
import React from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { IconSymbol } from "../../components/ui/icon-symbol";
import { useWorkout } from "../../contexts/WorkoutContext";

const workoutPlans = [
  {
    id: '1',
    name: 'Push Day - Chest & Shoulders',
    exercises: ['Bench Press', 'Overhead Press', 'Dips'],
  },
  {
    id: '2',
    name: 'Leg Day - Lower Body',
    exercises: ['Squat', 'Deadlift', 'Lunge'],
  },
  {
    id: '3',
    name: 'Pull Day - Back & Biceps',
    exercises: ['Barbell Row', 'Pull Up', 'Bicep Curl'],
  },
];

export default function WorkoutScreen() {
  const { setActivePlan } = useWorkout();
  const router = useRouter();

  const handleStartWorkout = (plan: typeof workoutPlans[0]) => {
    setActivePlan(plan);
    router.push('/(tabs)/add');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Workout Plans</Text>
      <Text style={styles.subHeader}>Create and manage your routines.</Text>

      <FlatList
        data={workoutPlans}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{item.name}</Text>
            <Text style={styles.cardSubtitle}>Exercises:</Text>
            <Text style={styles.cardText}>{item.exercises.join(', ')}</Text>
            <TouchableOpacity style={styles.startButton} onPress={() => handleStartWorkout(item)}>
              <Text style={styles.startButtonText}>Start This Workout</Text>
            </TouchableOpacity>
          </View>
        )}
        contentContainerStyle={{ paddingBottom: 100 }}
      />

      <TouchableOpacity style={styles.fab}>
        <IconSymbol name="plus.circle.fill" size={24} color="#000" />
        <Text style={styles.fabText}>Create Plan</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#101010",
    padding: 20,
    paddingTop: 60,
  },
  header: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#fff",
  },
  subHeader: {
    fontSize: 16,
    color: "#888",
    marginBottom: 30,
  },
  card: {
    backgroundColor: "#1C1C1E",
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#2C2C2E',
  },
  cardTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 4,
  },
  cardSubtitle: {
    color: '#888',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 10,
    marginBottom: 4,
  },
  cardText: {
    color: "#A1A1A6",
    fontSize: 16,
    lineHeight: 24,
  },
  startButton: {
    marginTop: 20,
    backgroundColor: '#2C2C2E',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  startButtonText: {
    color: '#64D2FF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 20,
    backgroundColor: '#64D2FF',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 30,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    elevation: 8,
  },
  fabText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 16,
  },
});