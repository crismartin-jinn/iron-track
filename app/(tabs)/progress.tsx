import AsyncStorage from "@react-native-async-storage/async-storage";
import { useIsFocused } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import { Dimensions, StyleSheet, Text, View } from "react-native";
import { LineChart } from "react-native-chart-kit";

// Define a type for our workout data for better type safety
interface Workout {
  exercise: string;
  weight: string;
  date: string;
}

// Define the structure for our chart data
interface ChartData {
  labels: string[];
  datasets: {
    data: number[];
  }[];
}

export default function Progress() {
  const [chartData, setChartData] = useState<ChartData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const isFocused = useIsFocused();

  const loadWorkoutData = async () => {
    setIsLoading(true);
    try {
      const storedWorkouts = await AsyncStorage.getItem("workouts");
      if (storedWorkouts) {
        let workouts: Workout[] = JSON.parse(storedWorkouts);

        // Filter for workouts with valid, numeric weights to prevent chart crashes
        workouts = workouts.filter(w => w && w.weight && !isNaN(Number(w.weight)));

        // We need at least two data points to draw a line
        if (workouts.length > 1) {
          // Let's show the last 7 workouts
          const recentWorkouts = workouts.slice(-7);

          const labels = recentWorkouts.map((w) => {
            // Create a shorter date label, e.g., "10/26"
            const dateParts = w.date.split("/");
            return `${dateParts[0]}/${dateParts[1]}`;
          });
          const data = recentWorkouts.map((w) => Number(w.weight));

          setChartData({
            labels,
            datasets: [{ data }],
          });
        } else {
          setChartData(null); // Not enough data to plot
        }
      } else {
        setChartData(null); // No data at all
      }
    } catch (error) {
      console.error("Failed to load workout data for chart", error);
      setChartData(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isFocused) {
      loadWorkoutData();
    }
  }, [isFocused]);

  const renderContent = () => {
    if (isLoading) {
      return <Text style={styles.infoText}>Loading progress...</Text>;
    }

    if (!chartData) {
      return <Text style={styles.infoText}>Log at least two workouts to see your progress.</Text>;
    }

    return (
      <View style={styles.chartContainer}>
        <LineChart
          data={chartData}
          width={Dimensions.get("window").width - 40}
          height={220}
          yAxisSuffix="kg"
          withInnerLines={false}
          withOuterLines={false}
          chartConfig={chartConfig}
          bezier
          style={{ borderRadius: 16 }}
        />
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Progress 📈</Text>
      {renderContent()}
    </View>
  );
}

const chartConfig = {
  backgroundColor: "#1C1C1E",
  backgroundGradientFrom: "#1C1C1E",
  backgroundGradientTo: "#1C1C1E",
  decimalPlaces: 0,
  color: (opacity = 1) => `rgba(100, 210, 255, ${opacity})`,
  labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
  propsForDots: {
    r: "6",
    strokeWidth: "2",
    stroke: "#64D2FF",
  },
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#101010", padding: 20, paddingTop: 60 },
  title: { color: "white", fontSize: 32, marginBottom: 30, fontWeight: "bold" },
  chartContainer: {
    alignItems: 'center',
    borderRadius: 16,
    overflow: 'hidden',
  },
  infoText: {
    color: "#888",
    fontSize: 16,
    textAlign: "center",
    marginTop: 50,
  },
});