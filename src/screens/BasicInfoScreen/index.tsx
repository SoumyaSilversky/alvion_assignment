import { StyleSheet, TextInput, View } from "react-native";
import React, { useRef, useState } from "react";
import CustomTextInput from "../../components/CustomTextInput";
import { strings, validationStrings } from "../../config/strings";
import CustomButton from "../../components/CustomButton";
import CommonHeader from "../../components/CommonHeader";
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
  const { isFromEdit, item } = route.params || {};
  const fullNameRef = useRef<TextInput>(null);
  const emailRef = useRef<TextInput>(null);
  const ageRef = useRef<TextInput>(null);
  const [formValues, setFormValues] = useState({
    fullName: item?.fullName ?? "",
    email: item?.email ?? "",
    age: item?.age ?? "",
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

  const validate = () => {
    let isValid = true;

    const name = formValues.fullName.trim();
    const email = formValues.email.trim();
    const age = formValues?.age?.toString().trim();

    if (!name) {
      handleErrorChange("fullNameErrorMessage", validationStrings.nameRequired);
      isValid = false;
    } else if (name.length < 3 || name.length > 50) {
      handleErrorChange("fullNameErrorMessage", "Name must be 3–50 characters");
      isValid = false;
    } else if (!/^[a-zA-Z ]+$/.test(name)) {
      handleErrorChange(
        "fullNameErrorMessage",
        "Name can contain only letters"
      );
      isValid = false;
    }

    if (!email) {
      handleErrorChange("emailErrorMessage", validationStrings.emailRequired);
      isValid = false;
    } else if (email.length > 254) {
      handleErrorChange("emailErrorMessage", "Email is too long");
      isValid = false;
    } else if (!validations.isValidEmail(email)) {
      handleErrorChange(
        "emailErrorMessage",
        validationStrings.emailInvalidFormat
      );
      isValid = false;
    }

    if (!age) {
      handleErrorChange("ageErrorMessage", validationStrings.ageRequired);
      isValid = false;
    } else if (!Number.isInteger(Number(age))) {
      handleErrorChange("ageErrorMessage", validationStrings.ageMustBeNumber);
      isValid = false;
    } else if (Number(age) < 1 || Number(age) > 120) {
      handleErrorChange("ageErrorMessage", "Age must be between 1 and 120");
      isValid = false;
    }

    return isValid;
  };

  const handleNextPress = async () => {
    handleErrorChange("submitted", true);
    if (!validate()) return false;
    appLoaderRef.current?.start();
    setTimeout(() => {
      navigation.navigate(StackNavigationScreen.AddressInfoScreen, {
        item: { ...item, ...formValues },
      });
      appLoaderRef.current?.stop();
    }, 500);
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
          value={formValues.fullName}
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
          value={formValues.email}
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
          value={formValues.age.toString()}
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
