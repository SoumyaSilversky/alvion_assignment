import { StyleSheet, TextInput, View } from "react-native";
import React, { useRef, useState } from "react";
import CustomTextInput from "../../components/CustomTextInput";
import { strings, validationStrings } from "../../config/strings";
import CustomButton from "../../components/CustomButton";
import CommonHeader from "../../components/CommonHeader";
// import { icons } from "../../config/images";
import { normalize } from "../../utils/normalize";
import validations from "../../utils/validations";
import {
  RootStackProps,
  StackNavigationScreen,
} from "../../routes/ScreenParams";
import { colors } from "../../config/colors";
import { icons } from "../../config/images";
import { appLoaderRef } from "../../../App";

const BasicInfoScreen = ({
  navigation,
  route,
}: RootStackProps<"BasicInfoScreen">) => {
  const { isFromEdit } = route.params || {};
  const fullNameRef = useRef<TextInput>(null);
  const emailRef = useRef<TextInput>(null);
  const ageRef = useRef<TextInput>(null);
  const [formValues, setFormValues] = useState({
    fullName: "",
    email: "",
    age: "",
  });

  const [errorForm, setErrorForm] = useState({
    submitted: false,
    fullNameErrorMessage: "",
    emailErrorMessage: "",
    ageErrorMessage: "",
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
    const fullName = formValues.fullName.trim();
    const emailText = formValues.email.trim();
    handleErrorChange("submitted", true);

    let valid = true;
    if (fullName === "") {
      handleErrorChange("fullNameErrorMessage", validationStrings.nameRequired);
      valid = false;
    } else if (fullName.length < 3) {
      handleErrorChange("fullNameErrorMessage", validationStrings.nameTooShort);
      valid = false;
    } else if (emailText === "") {
      handleErrorChange("emailErrorMessage", validationStrings.emailRequired);
      valid = false;
    } else if (!validations.isValidEmail(emailText)) {
      handleErrorChange(
        "emailErrorMessage",
        validationStrings.emailInvalidFormat
      );
      valid = false;
    } else if (formValues.age === "") {
      handleErrorChange("ageErrorMessage", validationStrings.ageRequired);
      valid = false;
    }

    if (!valid) return false;
    appLoaderRef.current?.start();
    setTimeout(() => {
      navigation.navigate(StackNavigationScreen.AddressInfoScreen,{
        item: formValues,
      });

      appLoaderRef.current?.stop();
    }, 2000);
  };

  return (
    <View style={styles.root}>
      <CommonHeader
        title={"Basic Informations"}
        icon={isFromEdit && icons.ic_back}
        onPress={() => navigation.goBack()}
      />
      <View style={styles.innerContainer}>
        <CustomTextInput
          label={strings.fullName}
          placeholder={strings.namePlaceholder}
          ref={fullNameRef}
          onSubmitEditing={() => emailRef?.current?.focus()}
          errorMessage={errorForm.fullNameErrorMessage}
          setParam={(val: string) => {
            handleFormChange("fullName", val);
            if (errorForm.submitted) {
              handleErrorChange(
                "fullNameErrorMessage",
                val ? validationStrings.empty : validationStrings.nameRequired
              );
            }
          }}
        />
        <CustomTextInput
          label={strings.email}
          placeholder={strings.namePlaceholder}
          onSubmitEditing={() => ageRef?.current?.focus()}
          ref={emailRef}
          errorMessage={errorForm.emailErrorMessage}
          setParam={(val: string) => {
            handleFormChange("email", val);
            if (errorForm.submitted) {
              handleErrorChange(
                "emailErrorMessage",
                val ? validationStrings.empty : validationStrings.emailRequired
              );
            }
          }}
        />

        <CustomTextInput
          label={strings.age}
          placeholder={strings.namePlaceholder}
          ref={ageRef}
          errorMessage={errorForm.ageErrorMessage}
          setParam={(val: string) => {
            handleFormChange("age", val);
            if (errorForm.submitted) {
              handleErrorChange(
                "ageErrorMessage",
                val ? validationStrings.empty : validationStrings.ageRequired
              );
            }
          }}
        />
        <CustomButton title={strings.next} onPress={handleNextPress} />
      </View>
    </View>
  );
};

export default BasicInfoScreen;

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
