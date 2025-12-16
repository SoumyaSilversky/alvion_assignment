import { ScrollView, View } from "react-native";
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
import { useDispatch } from "react-redux";
import { setUserData } from "../../store/UserSlice";
import SummaryCard from "../../components/SummaryCard";
import { strings } from "../../config/strings";

const SummaryScreen = ({
  navigation,
  route,
}: RootStackProps<"SummaryScreen">) => {
  const dispatch = useDispatch();
  const { bottom } = useSafeAreaInsets();
  const { item } = route.params || {};
  const handleSubmitPress = () => {
    // Handle form submission logic here
    console.log("Submitted Data:", item);
    const data = { ...item, id: Date.now().toString() };
    dispatch(setUserData(data));
    navigation.reset({
      index: 0,
      routes: [{ name: StackNavigationScreen.HomeScreen }],
    });
  };
  return (
    <View style={styles.root}>
      <CommonHeader title={"Summary"} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <SummaryCard label={strings.fullName} value={item?.fullName} />
        <SummaryCard label={strings.email} value={item?.email} />
        <SummaryCard label={strings.age} value={item?.age} />
        <SummaryCard label={strings.city} value={item?.city} />
        <SummaryCard label={strings.state} value={item?.state} />
        <SummaryCard label={strings.country} value={item?.country} />
      </ScrollView>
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
          onPress={handleSubmitPress}
        />
      </View>
    </View>
  );
};

export default SummaryScreen;
