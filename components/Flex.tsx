import { View, Text, StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    marginTop: 50,
    flexDirection: "column",
    // justifyContent: "center",
    // alignItems: "center",
    borderWidth: 1,
    borderColor: "red",
    flex: 1,
  },
  Flex1: {
    backgroundColor: "violet",
    padding: 30,
    flex: 2,
  },
  Flex2: {
    backgroundColor: "yellow",
    padding: 30,
    flex: 3,
  },
  Flex3: {
    backgroundColor: "orange",
    padding: 30,
    flex: 4,
  },
  Flex4: {
    backgroundColor: "green",
    padding: 30,
    flex: 5,
  },
});

const Flex = () => {
  return (
    <View style={styles.container}>
      <View style={styles.Flex1}>
        <Text>Flex</Text>
      </View>
      <View style={styles.Flex2}>
        <Text>Flex</Text>
      </View>
      <View style={styles.Flex3}>
        <Text>Flex</Text>
      </View>
      <View style={styles.Flex4}>
        <Text>Flex</Text>
      </View>
    </View>
  );
};

export default Flex;
