import {
  NavigationProp,
  Route,
  RouteProp,
  useNavigation,
  useRoute,
} from "@react-navigation/native";
import {
  Button,
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { OPENSANS_REGULAR } from "../../utils/constant";
import iconStar from "../../assets/star.png";
import background from "../../assets/react-native.png";

const styles = StyleSheet.create({
  review: {
    fontFamily: OPENSANS_REGULAR,
    fontSize: 30,
    color: "#FFF",
  },
  reviewDetail: {
    fontFamily: OPENSANS_REGULAR,
    fontSize: 25,
    margin: 5,
    color: "#FFF",
  },
  reviewStar: {
    height: 50,
    width: 50,
  },
  background: {
    flex: 1,
  },
});

const Detail = () => {
  const navigation: NavigationProp<RootStackParamList> = useNavigation();
  const route: RouteProp<RootStackParamList, "Detail"> = useRoute();

  return (
    <ImageBackground style={styles.background} source={background}>
      <View>
        <Text style={styles.review}>Review Detail</Text>
        <Text style={styles.reviewDetail}>Id: {route.params?.id}</Text>
        <Text style={styles.reviewDetail}>Tiêu đề: {route.params?.title}</Text>
        <Text style={styles.reviewDetail}>Sao: {route.params?.star}</Text>
        <View>
          <Image style={styles.reviewStar} source={iconStar} />
        </View>
        {/* <Button title="Go home" onPress={() => navigation.navigate("Home")} /> */}
      </View>
    </ImageBackground>
  );
};

export default Detail;
