import { createStackNavigator } from "@react-navigation/stack";
import FirstScreen from "../screens/FirstScreen";
import SecondScreen from "../screens/SecondScreen";
import ThirdScreen from "../screens/ThirdScreen";

const Stack = createStackNavigator();

function MainStackNavigator() {
  return (
    <Stack.Navigator screenOptions={{headerShown: false, animation: "default"}}>
      <Stack.Screen name="MySecondScreen" component={SecondScreen} />
      <Stack.Screen name="MyFirstScreen" component={FirstScreen} />
      <Stack.Screen options={{headerShown: true, title:"Third"}} name="MyThirdScreen" component={ThirdScreen} />
    </Stack.Navigator>
  );
}

export default MainStackNavigator;
