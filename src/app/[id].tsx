import { useObject } from "@realm/react";
import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";
import { Task } from "../models/Task";
import { BSON } from "realm";

const TaskDetails = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const task = useObject<Task>(Task, new BSON.ObjectId(id));
  console.log(task);

  if (!task) {
    return <Text>Not found</Text>;
  }

  return (
    <View style={{ flex: 1, padding: 10, backgroundColor: "black" }}>
      <Text style={{ color: "white", fontSize: 20 }}>{task.description}</Text>
    </View>
  );
};

export default TaskDetails;
