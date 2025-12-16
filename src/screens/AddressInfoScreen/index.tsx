import { StyleSheet, TextInput, View } from "react-native";
import React, { useRef, useState } from "react";
import CustomTextInput from "../../components/CustomTextInput";
import { strings, validationStrings } from "../../config/strings";
import CustomButton from "../../components/CustomButton";
import CommonHeader from "../../components/CommonHeader";
import { icons } from "../../config/images";
import { normalize } from "../../utils/normalize";
import {
  RootStackProps,
  StackNavigationScreen,
} from "../../routes/ScreenParams";
import { colors } from "../../config/colors";
import { appLoaderRef } from "../../../App";

const AddressInfoScreen = ({
  navigation,
  route,
}: RootStackProps<"AddressInfoScreen">) => {
  const cityRef = useRef<TextInput>(null);
  const stateRef = useRef<TextInput>(null);
  const countryRef = useRef<TextInput>(null);
  const { item } = route.params || {};
  const [formValues, setFormValues] = useState({
    city: item?.city ?? "",
    state: item?.state ?? "",
    country: item?.country ?? "",
  });

  const [errorForm, setErrorForm] = useState({
    submitted: false,
    cityErrorMessage: "",
    stateErrorMessage: "",
    countryErrorMessage: "",
  });

  const handleFormChange = (name: keyof typeof formValues, value: string) => {
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleErrorChange = (
    name: keyof typeof errorForm,
    value: string | boolean
  ) => {
    setErrorForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleNextPress = async () => {
    let valid = true;

    const city = formValues.city.trim();
    const stateText = formValues.state.trim();
    const country = formValues.country.trim();
    handleErrorChange("submitted", true);

    if (city === "") {
      handleErrorChange("cityErrorMessage", validationStrings.cityRequired);
      valid = false;
    } else if (city.length < 2 || city.length > 50) {
      handleErrorChange(
        "cityErrorMessage",
        "City must be between 2 and 50 characters"
      );
      valid = false;
    }

    if (stateText === "") {
      handleErrorChange("stateErrorMessage", validationStrings.stateRequired);
      valid = false;
    } else if (stateText.length < 2 || stateText.length > 50) {
      handleErrorChange(
        "stateErrorMessage",
        "State must be between 2 and 50 characters"
      );
      valid = false;
    }

    if (country === "") {
      handleErrorChange(
        "countryErrorMessage",
        validationStrings.countryRequired
      );
      valid = false;
    } else if (country.length < 2 || country.length > 56) {
      handleErrorChange(
        "countryErrorMessage",
        "Country must be between 2 and 56 characters"
      );
      valid = false;
    }

    if (!valid) return false;
    appLoaderRef.current?.start();
    setTimeout(() => {
      navigation.navigate(StackNavigationScreen.SummaryScreen, {
        item: { ...item, ...formValues },
      });
      appLoaderRef.current?.stop();
    }, 500);
  };

  return (
    <View style={styles.root}>
      <CommonHeader
        title={"Address Informations"}
        icon={icons.ic_back}
        onPress={() => navigation.goBack()}
      />
      <View style={styles.innerContainer}>
        <CustomTextInput
          value={formValues.city}
          label={strings.city}
          placeholder={strings.namePlaceholder}
          ref={cityRef}
          onSubmitEditing={() => stateRef?.current?.focus()}
          errorMessage={errorForm.cityErrorMessage}
          setParam={(val: string) => {
            handleFormChange("city", val);
            if (errorForm.submitted) {
              handleErrorChange(
                "cityErrorMessage",
                val ? validationStrings.empty : validationStrings.nameRequired
              );
            }
          }}
        />
        <CustomTextInput
          value={formValues.state}
          label={strings.state}
          placeholder={strings.namePlaceholder}
          onSubmitEditing={() => countryRef?.current?.focus()}
          ref={stateRef}
          errorMessage={errorForm.stateErrorMessage}
          setParam={(val: string) => {
            handleFormChange("state", val);
            if (errorForm.submitted) {
              handleErrorChange(
                "stateErrorMessage",
                val ? validationStrings.empty : validationStrings.stateRequired
              );
            }
          }}
        />

        <CustomTextInput
          value={formValues.country}
          label={strings.country}
          placeholder={strings.namePlaceholder}
          ref={countryRef}
          errorMessage={errorForm.countryErrorMessage}
          setParam={(val: string) => {
            handleFormChange("country", val);
            if (errorForm.submitted) {
              handleErrorChange(
                "countryErrorMessage",
                val
                  ? validationStrings.empty
                  : validationStrings.countryRequired
              );
            }
          }}
        />
        <CustomButton title={strings.next} onPress={handleNextPress} />
      </View>
    </View>
  );
};

export default AddressInfoScreen;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.white,
  },
  innerContainer: {
    flex: 1,
    paddingHorizontal: normalize(16),
    paddingTop: normalize(24),
  },
});
