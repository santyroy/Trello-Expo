import { Realm, useObject, useRealm } from "@realm/react";
import { useLocalSearchParams } from "expo-router";
import { Text, View, TextInput } from "react-native";
import { useState } from "react";
import { Task } from "../models/Task";

const TaskDetails = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const task = useObject<Task>(Task, new Realm.BSON.ObjectId(id));
  const [updatedDescription, setUpdatedDescription] = useState(
    task?.description
  );
  const realm = useRealm();
  const updateDescription = () => {
    if (!task) {
      return;
    }
    realm.write(() => {
      if (updatedDescription) {
        task.description = updatedDescription;
      }
    });
  };

  if (!task) {
    return <Text>Not found</Text>;
  }

  return (
    <View style={{ flex: 1, padding: 10, backgroundColor: "black" }}>
      <TextInput
        value={updatedDescription}
        onChangeText={setUpdatedDescription}
        onEndEditing={updateDescription}
        style={{
          color: "white",
          fontSize: 20,
          borderWidth: 1,
          borderColor: "gray",
          borderRadius: 5,
          paddingHorizontal: 10,
        }}
      />
    </View>
  );
};

export default TaskDetails;
