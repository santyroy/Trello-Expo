import { Text, StyleSheet, View } from "react-native";
import { AntDesign } from "@expo/vector-icons";
import { Link } from "expo-router";
import { Task } from "../models/Task";
import { useRealm } from "@realm/react";

type TaskListItemProp = {
  task: Task;
};

export default function TaskListItem({ task }: TaskListItemProp) {
  const realm = useRealm();
  const deleteTask = () => {
    realm.write(() => {
      realm.delete(task);
    });
  };

  return (
    <View style={styles.container}>
      <Link href={`/${task._id}`} asChild>
        <Text style={styles.text}>{task.description}</Text>
      </Link>
      <AntDesign name="close" size={16} color={"gray"} onPress={deleteTask} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#1D2125",
    padding: 15,
    borderRadius: 5,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  text: {
    color: "white",
    fontSize: 16,
    width: "90%",
  },
});
