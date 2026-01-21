import { Pressable, StyleSheet, Text, TextInput, View, FlatList } from "react-native";
import React, { useState } from "react";

export default function Index() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState<string[]>([]);

  const handleAddTask = () => {
    if (task.trim()) {
      setTasks([...tasks, task]);
      setTask("");
    }
  };

  const handleDeleteTask = (index: number) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <View style={styles.body}>
      <Text style={styles.title}>To Do List</Text>

      <View style={styles.todolist}>
        <View style={styles.header}>
          <TextInput
            style={styles.input}
            value={task}
            onChangeText={setTask}
            placeholder="Enter todo"
            placeholderTextColor="#666"
          />

          <Pressable style={styles.addButton} onPress={handleAddTask}>
            <Text style={styles.addText}>Add</Text>
          </Pressable>
        </View>

        <FlatList
          data={tasks}
          keyExtractor={(_, index) => index.toString()}
          renderItem={({ item, index }) => (
            <View style={styles.item}>
              <Text style={styles.itemText}>{item}</Text>

              <Pressable onPress={() => handleDeleteTask(index)}>
                <Text style={styles.deleteText}>Hapus</Text>
              </Pressable>
            </View>
          )}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  body: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 28,
    color: "#000",
    marginBottom: 10,
  },
  todolist: {
    width: 350,
    padding: 10,
    backgroundColor: "#fff",
    borderRadius: 8,
  },
  header: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 10,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    padding: 8,
    color: "#000",
    backgroundColor: "#fff",
  },
  addButton: {
    backgroundColor: "#007bff",
    paddingHorizontal: 16,
    justifyContent: "center",
    borderRadius: 5,
  },
  addText: {
    color: "#fff",
    fontWeight: "bold",
  },
  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderColor: "#ddd",
  },
  itemText: {
    color: "#000",
    fontSize: 18,
  },
  deleteText: {
    color: "red",
    fontWeight: "bold",
  },
});
