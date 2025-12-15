import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { RootStackParamList, StackNavigationScreen } from "./ScreenParams";
import SummaryScreen from "../screens/SummaryScreen";
import HomeScreen from "../screens/HomeScreen";
import AddressInfoScreen from "../screens/AddressInfoScreen";
import BasicInfoScreen from "../screens/BasicInfoScreen";
const AppNavigator = () => {
  const Stack = createNativeStackNavigator<RootStackParamList>();
  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false }}
      initialRouteName={StackNavigationScreen.BasicInfoScreen}
    >
      <Stack.Screen
        name={StackNavigationScreen.BasicInfoScreen}
        component={BasicInfoScreen}
      />
      <Stack.Screen
        name={StackNavigationScreen.AddressInfoScreen}
        component={AddressInfoScreen}
      />
      <Stack.Screen
        name={StackNavigationScreen.SummaryScreen}
        component={SummaryScreen}
      />
      <Stack.Screen
        name={StackNavigationScreen.HomeScreen}
        component={HomeScreen}
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;
