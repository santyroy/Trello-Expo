import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

const TaskDetails = () => {
  const { id } = useLocalSearchParams();

  return (
    <View style={{ flex: 1, padding: 10, backgroundColor: "black" }}>
      <Text style={{ color: "white", fontSize: 20 }}>Id: {id}</Text>
    </View>
  );
};

export default TaskDetails;
