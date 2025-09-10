import { StyleSheet, Text, View } from "react-native";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { NavigationProp, useNavigation } from "@react-navigation/native";
const styles = StyleSheet.create({
  container: {
    // marginTop: 50,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 5,
    paddingVertical: 10,
    backgroundColor: "pink",
    // paddingTop: 10,
  },
  headerText: {
    // marginLeft: 0,
    flex: 1,
    // width: "100%",
    textAlign: "center",
    fontSize: 25,
    // fontWeight: 600,
  },
});

const AppHeader = () => {
  const navigation: any = useNavigation();

  return (
    <View style={styles.container}>
      <MaterialIcons
        name="menu"
        size={24}
        color="black"
        onPress={() => navigation.openDrawer()}
      />
      <Text style={styles.headerText}>App</Text>
    </View>
  );
};

export default AppHeader;
