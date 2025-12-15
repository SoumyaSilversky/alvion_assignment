import { View } from "react-native";
import React from "react";
import CustomButton from "../../components/CustomButton";
import { CustomText700 } from "../../components/Typography";
import {
  RootStackProps,
  StackNavigationScreen,
} from "../../routes/ScreenParams";
import { styles } from "./styles";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { normalize } from "../../utils/normalize";
import CommonHeader from "../../components/CommonHeader";

const SummaryScreen = ({ navigation }: RootStackProps<"SummaryScreen">) => {
  const { bottom } = useSafeAreaInsets();
  return (
    <View style={styles.root}>
      <CommonHeader title={"Summary"} />
      <CustomText700 style={styles.titleText}>
        Review Screen Summary
      </CustomText700>
      <View
        style={[
          styles.buttonContainer,
          { marginBottom: bottom + normalize(12) },
        ]}
      >
        <CustomButton
          title="Edit"
          onPress={() => navigation.goBack()}
          style={styles.buttonStyle}
        />
        <CustomButton
          style={styles.buttonStyle}
          title="Submit"
          onPress={() => navigation.navigate(StackNavigationScreen.HomeScreen)}
        />
      </View>
    </View>
  );
};

export default SummaryScreen;
