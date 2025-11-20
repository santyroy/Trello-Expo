import {
  Text,
  View,
  FlatList,
  TextInput,
  Button,
  StyleSheet,
} from "react-native";
import TaskListItem from "./TaskListItem";
import { Task } from "../models/Task";
import { useState } from "react";
import { useQuery, useRealm } from "@realm/react";

export default function TaskList() {
  const realm = useRealm();
  const tasks = useQuery(Task);
  const [newTask, setNewTask] = useState("");

  const handleCreateTask = () => {
    realm.write(() => {
      realm.create(Task, Task.generate(newTask, "123"));
    });

    setNewTask("");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Todo</Text>

      {/* List of tasks */}
      <FlatList
        data={tasks}
        contentContainerStyle={{ gap: 5 }}
        renderItem={({ item }) => <TaskListItem task={item} />}
        keyExtractor={(item) => item._id.toString()}
      />

      {/* New task input */}
      <TextInput
        value={newTask}
        onChangeText={setNewTask}
        placeholder="New task"
        placeholderTextColor={"gray"}
        style={styles.input}
      />
      <Button title="Add task" onPress={handleCreateTask} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#101112",
    padding: 10,
    borderRadius: 5,
    gap: 5,
  },
  title: {
    color: "white",
    fontWeight: "bold",
    fontSize: 20,
    marginVertical: 10,
  },
  input: {
    color: "white",
    padding: 15,
    backgroundColor: "#1D2125",
    borderRadius: 5,
  },
});
