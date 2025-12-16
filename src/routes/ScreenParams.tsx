import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { ProfileProps } from "../types";

export const StackNavigationScreen = Object.freeze({
  AddressInfoScreen: "AddressInfoScreen",
  BasicInfoScreen: "BasicInfoScreen",
  HomeScreen: "HomeScreen",
  SummaryScreen: "SummaryScreen",
});
export type RootStackParamList = {
  AddressInfoScreen: {
    item?: ProfileProps;
  };
  BasicInfoScreen: {
    isFromEdit?: boolean;
    item?: ProfileProps;
  };
  HomeScreen: undefined;
  SummaryScreen: {
    item?: ProfileProps;
  };
};
export type RootStackProps<T extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, T>;
