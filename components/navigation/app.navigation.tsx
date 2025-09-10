import { createDrawerNavigator } from "@react-navigation/drawer";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Home from "../review/Home";
import Detail from "../review/Detail";
import About from "../review/About";
import AppHeader from "../app.header";

const HomeLayout = () => {
  const Stack = createNativeStackNavigator<RootStackParamList>();

  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Home"
        component={Home}
        options={{ header: () => <AppHeader /> }}
      />
      <Stack.Screen
        name="Detail"
        component={Detail}
        options={{ title: "Chi tiết review" }}
      />
    </Stack.Navigator>
  );
};

const AppNavigation = () => {
  const Drawer = createDrawerNavigator<RootStackParamList>();

  return (
    <Drawer.Navigator 
    // screenOptions={{ headerShown: false }}
    >
      <Drawer.Screen
        name="Home1"
        component={HomeLayout}
        options={{ title: "Trang chu", header: () => <></> }}
      />
      <Drawer.Screen
        name="About"
        component={About}
        options={{ title: "Thong tin", header: () => <AppHeader /> }}
        
      />
    </Drawer.Navigator>
  );
};

export default AppNavigation;
