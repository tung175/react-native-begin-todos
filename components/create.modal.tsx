import {
  Alert,
  Button,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { AntDesign } from "@expo/vector-icons";
import { TextInput } from "react-native-gesture-handler";
import { useState } from "react";

interface IProps {
  modalVisible: boolean;
  setModalVisible: (value: boolean) => void;
  addNewReview: (value: any) => void;
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: "#fff",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomColor: "#ccc",
    borderBottomWidth: 1,
    paddingVertical: 10,
    marginBottom: 20,
  },

  groupInput: {
    marginBottom: 15,
  },

  text: {
    fontSize: 20,
    fontWeight: "400",
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    marginVertical: 10,
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 5,
  },
});

const CreateModal = (props: IProps) => {
  const { setModalVisible, modalVisible, addNewReview } = props;

  const [title, setTitle] = useState<string>("");
  const [star, setStar] = useState<string>("");

  const handleSubmit = () => {
    if (!title) {
      Alert.alert("Loi", "Noi dung ko duoc de trong");
      return;
    }

    Alert.alert("Thanh Cong", "Them moi thanh cong");

    addNewReview({ id: 3, title: title, star: star });
    setModalVisible(false);
    setStar("");
    setTitle("");
  };

  return (
    <>
      <Modal animationType="slide" transparent={true} visible={modalVisible}>
        <View style={styles.container}>
          {/* header */}
          <View style={styles.header}>
            <Text style={{ fontSize: 25 }}>Create a review</Text>
            <AntDesign
              onPress={() => {
                setModalVisible(false);
                setStar("");
                setTitle("");
              }}
              name="close"
              size={24}
              color="black"
            />
          </View>

          {/* body */}
          <View>
            <View style={styles.groupInput}>
              <Text style={styles.text}>Nội dung</Text>
              <TextInput
                style={styles.input}
                value={title}
                onChangeText={(v) => setTitle(v)}
              />
            </View>
            <View>
              <Text style={styles.text}>Rating</Text>
              <TextInput
                keyboardType="numeric"
                style={styles.input}
                value={star}
                onChangeText={(v) => setStar(v)}
              />
            </View>
          </View>
          {/* footer */}
          <View style={{ marginTop: 20 }}>
            <Button onPress={() => handleSubmit()} title="Add" />
          </View>
        </View>
      </Modal>
    </>
  );
};

export default CreateModal;
