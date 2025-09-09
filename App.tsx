import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  Alert,
  Button,
  FlatList,
  Keyboard,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import Flex from "./components/Flex";
import AntDesign from "@expo/vector-icons/AntDesign";
interface ITodo {
  id: number;
  name: string;
}

export default function App() {
  const [todo, setTodo] = useState("");
  const [listTodo, setListTodo] = useState<ITodo[]>([]);

  const randomNumber = (min: number, max: number) => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  };

  const handleAddTodo = () => {
    if (!todo) {
      Alert.alert("Lỗi", "Không được để trống", [
        { text: "Huỷ", onPress: () => Keyboard.dismiss },
        { text: "Xác nhận", onPress: () => console.log() },
      ]);
      return;
    }

    setListTodo([...listTodo, { id: randomNumber(2, 200000), name: todo }]);
    setTodo("");
  };

  const handleDeleteTodo = (id: number) => {
    const newTodo = listTodo.filter((item) => item.id !== id);
    setListTodo(newTodo);
  };
  return (
    <TouchableWithoutFeedback onPress={() => Keyboard.dismiss}>
      <View style={styles.container}>
        <Text style={styles.header}>Todos App</Text>
        <View style={styles.form}>
          <TextInput
            value={todo}
            style={styles.todoInputs}
            onChangeText={(value) => setTodo(value)}
          />
          <Button onPress={handleAddTodo} title="Add todo" />
        </View>
        <View style={styles.todo}>
          {/* <Text style={styles.body}>List Todo</Text> */}
          <FlatList
            data={listTodo}
            keyExtractor={(item) => item.id + ""}
            renderItem={({ item }) => {
              return (
                <Pressable
                  style={({ pressed }) => ({ opacity: pressed ? 0.5 : 1 })}
                  onPress={() => handleDeleteTodo(item.id)}
                >
                  <View style={styles.itemGroup}>
                    <Text style={styles.todoItems}>{item.name}</Text>
                    <AntDesign name="close" size={24} color="black" />
                  </View>
                </Pressable>
              );
            }}
          />
        </View>
        {/* <StatusBar style="auto" /> */}
      </View>
    </TouchableWithoutFeedback>
    // <Flex></Flex>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: "pink",
    textAlign: "center",
    paddingHorizontal: 20,
    fontSize: 40,
    flex: 1,
  },
  container: {
    paddingTop: 50,
    flex: 1,
    backgroundColor: "#fff",
    // alignItems: 'center',
    // justifyContent: 'center',
  },
  todoInputs: {
    borderBottomWidth: 1,
    borderBottomColor: "red",
    padding: 10,
    margin: 15,
    marginTop: 15,
  },
  body: {
    paddingHorizontal: 15,
    // marginBottom: 20,
    flex: 1,
  },
  todoItems: {
    fontSize: 20,
    marginBottom: 10,
    // padding: 10,
  },
  itemGroup: {
    borderWidth: 1,
    borderStyle: "dashed",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 15,
    padding: 10,
  },
  todo: {
    flex: 8,
    marginHorizontal: 15,
  },
  form: {
    flex: 2,
    marginHorizontal: 15,
  },
});
