import { NavigationProp, useNavigation } from "@react-navigation/native";
import { useState } from "react";
import {
  Button,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import CreateModal from "../create.modal";

interface IReview {
  id: number;
  title: string;
  star: number;
}

const styles = StyleSheet.create({
  reviewItems: {
    backgroundColor: "#ccc",
    margin: 15,
    padding: 15,
  },
  reviewText: {
    paddingLeft: 15,
    marginVertical: 10,
    fontSize: 20,
  },
});

const Home = (props: any) => {
  const [reviews, setReview] = useState<IReview[]>([
    { id: 1, title: "aaaaa", star: 4 },
    { id: 2, title: "string", star: 2 },
  ]);
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  //   const { navigation } = props;
  const navigation: NavigationProp<RootStackParamList> = useNavigation();

  const addNewReview = (item: IReview) => {
    setReview([...reviews, item])
  }

  return (
    <View>
      <Text style={styles.reviewText}>List Review:</Text>
      <FlatList
        data={reviews}
        keyExtractor={(item) => item.id + ""}
        renderItem={({ item }) => {
          return (
            <TouchableOpacity
              onPress={() => navigation.navigate("Detail", item)}
            >
              <View>
                <Text style={styles.reviewItems}>{item.title}</Text>
              </View>
            </TouchableOpacity>
          );
        }}
      />
      {/* <Button
        title="View detail"
        onPress={() => navigation.navigate("Detail")}
      /> */}
      <Button title="Add" onPress={() => setModalVisible(true)} />
      <CreateModal
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}
        addNewReview={addNewReview}
      />
    </View>
  );
};

export default Home;
