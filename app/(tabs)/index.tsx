import { ScrollView, StyleSheet, Text, View } from "react-native";
import { IconSymbol } from "../../components/ui/icon-symbol";

export default function Dashboard() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>

      <View style={styles.header}>
        <Text style={styles.greeting}>Hello, Athlete 👋</Text>
        <Text style={styles.title}>Iron Track</Text>
      </View>

      <View style={styles.card}>
        <IconSymbol name="house.fill" size={24} color="#64D2FF" style={{marginBottom: 10}} />
        <Text style={styles.cardTitle}>Today's Motivation</Text>
        <Text style={styles.cardText}>
          "The only bad workout is the one that didn't happen."
        </Text>
      </View>

      <View style={[styles.card, styles.highlightCard]}>
        <IconSymbol name="paperplane.fill" size={24} color="#FFD60A" style={{marginBottom: 10}} />
        <Text style={styles.cardTitle}>Quick Tip</Text>
        <Text style={styles.cardText}>
          Focus on proper form before adding weight.
        </Text>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#101010",
  },
  content: {
    padding: 24,
    paddingTop: 60,
  },
  header: {
    marginBottom: 30,
  },
  greeting: {
    fontSize: 16,
    color: "#64D2FF",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 4,
  },
  title: {
    fontSize: 36,
    color: "#fff",
    fontWeight: "800",
  },
  card: {
    backgroundColor: "#1C1C1E",
    padding: 24,
    borderRadius: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#2C2C2E",
  },
  highlightCard: {
    // backgroundColor: '#212124'
  },
  cardTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 8,
  },
  cardText: {
    color: "#A1A1A6",
    fontSize: 16,
    lineHeight: 24,
  }
});