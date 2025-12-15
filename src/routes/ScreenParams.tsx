import { NativeStackScreenProps } from "@react-navigation/native-stack";

export const StackNavigationScreen = Object.freeze({
  AddressInfoScreen: "AddressInfoScreen",
  BasicInfoScreen: "BasicInfoScreen",
  HomeScreen: "HomeScreen",
  SummaryScreen: "SummaryScreen",
});
export type RootStackParamList = {
  AddressInfoScreen: undefined;
  BasicInfoScreen: undefined;
  HomeScreen: undefined;
  SummaryScreen: undefined;
};
export type RootStackProps<T extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, T>;
