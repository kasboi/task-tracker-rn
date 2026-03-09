import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { FilterMode } from "../types";

const FILTERS: { label: string; value: FilterMode }[] = [
  { label: "All", value: "all" },
  { label: "Active", value: "active" },
  { label: "Completed", value: "completed" },
];

interface FilterBarProps {
  current: FilterMode;
  onChange: (filter: FilterMode) => void;
}

export function FilterBar({ current, onChange }: FilterBarProps) {
  return (
    <View style={styles.container}>
      {FILTERS.map(({ label, value }) => (
        <TouchableOpacity
          key={value}
          style={[styles.tab, current === value && styles.tabActive]}
          onPress={() => onChange(value)}
        >
          <Text
            style={[styles.tabText, current === value && styles.tabTextActive]}
          >
            {label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    marginBottom: 16,
    backgroundColor: "#f0f0f0",
    borderRadius: 10,
    padding: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: "center",
    borderRadius: 8,
  },
  tabActive: {
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  tabText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#888",
  },
  tabTextActive: {
    color: "#007AFF",
    fontWeight: "600",
  },
});
