import AsyncStorage from "@react-native-async-storage/async-storage";
import { useIsFocused } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import { Alert, FlatList, Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { IconSymbol } from "../../components/ui/icon-symbol";

interface Workout {
  id: string;
  exercise: string;
  weight: string;
  date: string;
}

export default function History() {
  const isFocused = useIsFocused();
  const [workouts, setWorkouts] = useState<Workout[]>([]);

  const loadWorkouts = async () => {
    try {
      const stored = await AsyncStorage.getItem("workouts");
      if (stored) {
        const parsedWorkouts = JSON.parse(stored);
        if (Array.isArray(parsedWorkouts)) {
          // Ensure all workouts have a unique ID
          const workoutsWithIds = parsedWorkouts.map((w, idx) => ({
            ...w,
            id: w.id || `${Date.now()}-${idx}`,
          }));
          // Store in chronological order (Oldest -> Newest)
          setWorkouts(workoutsWithIds); 
        } else {
          setWorkouts([]);
        }
      } else {
        setWorkouts([]);
      }
    } catch (error) {
      setWorkouts([]);
    }
  };

  const performDelete = async (idToDelete: string) => {
    try {
      // 1. Filter the list
      const updatedWorkouts = workouts.filter((w) => w.id !== idToDelete);
      
      // 2. Update state immediately
      setWorkouts(updatedWorkouts);

      // 3. Save to storage WITHOUT reversing. Maintain chronological order.
      await AsyncStorage.setItem("workouts", JSON.stringify(updatedWorkouts));
    } catch (error) {
      Alert.alert("Error", "Could not delete workout.");
    }
  };

  const handleDelete = (idToDelete: string) => {
    if (Platform.OS === 'web') {
      if (window.confirm("Are you sure you want to remove this item?")) {
        performDelete(idToDelete);
      }
    } else {
      Alert.alert("Delete Workout", "Are you sure you want to remove this item?", [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => performDelete(idToDelete),
        },
      ]);
    }
  };

  useEffect(() => {
    if (isFocused) loadWorkouts();
  }, [isFocused]);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>History</Text>

      <FlatList
        // Reverse the array for display purposes only, without changing the state.
        data={[...workouts].reverse()}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardContent}>
              <View>
                <Text style={styles.exerciseTitle}>{item.exercise}</Text>
                <Text style={styles.date}>{item.date}</Text>
              </View>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 16 }}>
                <View style={styles.weightBadge}>
                  <Text style={styles.weightText}>
                    {item.weight} <Text style={styles.unit}>kg</Text>
                  </Text>
                </View>
                <Pressable
                  onPress={() => handleDelete(item.id)}
                  style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1, padding: 8 }]}
                  hitSlop={20}
                >
                  <IconSymbol name="trash.fill" size={24} color="#FF453A" />
                </Pressable>
              </View>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              No workouts logged yet. Use the 'Add' tab to get started!
            </Text>
          </View>
        }
        contentContainerStyle={{ paddingBottom: 100 }}
      />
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
    color: "#fff",
    fontSize: 32,
    marginBottom: 20,
    fontWeight: "bold",
  },
  card: {
    backgroundColor: "#1C1C1E",
    padding: 20,
    borderRadius: 16,
    marginBottom: 12,
  },
  cardContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  exerciseTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 4,
  },
  date: {
    color: "#666",
    fontSize: 14,
  },
  weightBadge: {
    backgroundColor: "#2C2C2E",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  weightText: {
    color: "#64D2FF",
    fontWeight: "bold",
    fontSize: 16,
  },
  unit: {
    fontSize: 12,
    color: "#64D2FF",
  },
  emptyContainer: {
    marginTop: 50,
    alignItems: "center",
  },
  emptyText: {
    color: "#888",
    fontSize: 16,
    textAlign: "center",
  },
});