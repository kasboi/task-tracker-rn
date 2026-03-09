import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { Stack } from "expo-router";
import { useTasks } from "../hooks/useTasks";
import { TaskInput } from "../components/TaskInput";
import { TaskItem } from "../components/TaskItem";
import { FilterBar } from "../components/FilterBar";

export default function HomeScreen() {
  const { tasks, filter, setFilter, addTask, toggleTask, isLoading } =
    useTasks();

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  const emptyMessage =
    filter === "all"
      ? "No tasks yet. Add one above!"
      : filter === "active"
        ? "No active tasks"
        : "No completed tasks";

  return (
    <>
      <Stack.Screen options={{ title: "Task Tracker" }} />
      <View style={styles.container}>
        <TaskInput onAdd={addTask} />
        <FilterBar current={filter} onChange={setFilter} />
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TaskItem task={item} onToggle={toggleTask} />
          )}
          ListEmptyComponent={
            <Text style={styles.emptyText}>{emptyMessage}</Text>
          }
          contentContainerStyle={
            tasks.length === 0 ? styles.emptyList : undefined
          }
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f8f9fa",
  },
  emptyText: {
    textAlign: "center",
    color: "#999",
    fontSize: 16,
    marginTop: 32,
  },
  emptyList: {
    flexGrow: 1,
  },
});
