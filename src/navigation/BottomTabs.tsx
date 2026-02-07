import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import SecondScreen from "../screens/SecondScreen";
import FirstScreen from "../screens/FirstScreen";
import ThirdScreen from "../screens/ThirdScreen";
import { Ionicons } from "@expo/vector-icons";
import AntDesign from "@expo/vector-icons/AntDesign";

const Tab = createBottomTabNavigator();

export default function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarLabelStyle: {
          fontSize: 15,
          fontWeight: "bold",
          color: "black",
        },
        tabBarStyle: {
          backgroundColor: "white",
        },
        tabBarActiveTintColor: "green",
        tabBarInactiveTintColor: "red",
        tabBarIcon: ({ focused, color, size }) => {
          return <AntDesign name="home" size={size} color={color} />;
        },
      }}
    >
      <Tab.Screen
        name="MyFirstScreen"
        component={FirstScreen}
        options={{
          title: "First Sc.",
          tabBarIcon: ({ color, size }) => (
            <AntDesign name="home" size={size} color={color} />
          ),
        }}
      />

      <Tab.Screen
        name="MySecondScreen"
        component={SecondScreen}
        options={{
          title: "Second Sc.",
          tabBarIcon: ({ color, size }) => (
            <AntDesign name="profile" size={size} color={color} />
          ),
        }}
      />

      <Tab.Screen
        name="MyThirdScreen"
        component={ThirdScreen}
        options={{
          title: "Third Sc.",
          tabBarIcon: ({ color, size }) => (
            <AntDesign name="setting" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
