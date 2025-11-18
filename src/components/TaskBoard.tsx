import { StyleSheet, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import TaskList from "./TaskList";
import { SafeAreaView } from "react-native-safe-area-context";

export default function TaskBoard() {
  return (
    <SafeAreaView style={{ padding: 10, flex: 1 }}>
      <LinearGradient
        colors={["#8711C1", "#2472FC"]}
        style={StyleSheet.absoluteFill}
      />
      <TaskList />
    </SafeAreaView>
  );
}
