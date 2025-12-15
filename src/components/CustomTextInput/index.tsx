import {
  Platform,
  StyleSheet,
  TextInput,
  View,
  TextInputProps,
} from "react-native";
import React, { memo } from "react";
import { CustomText400 } from "../Typography";
import { colors } from "../../config/colors";
import { normalize } from "../../utils/normalize";
import { fonts } from "../../config/fonts";

interface CustomTextInputProps extends TextInputProps {
  label: string;
  value?: string;
  ref?: any;
  setParam: (val: string) => void;
  errorMessage?: string;
}
const TextInputField: React.FC<CustomTextInputProps> = ({
  label,
  placeholder,
  onSubmitEditing,
  ref,
  setParam,
  errorMessage,
}) => {
  return (
    <View style={styles.root}>
      <CustomText400 style={styles.label}>{label}</CustomText400>
      <View style={styles.container}>
        <TextInput
          autoCapitalize={label.includes("Name") ? "words" : "none"}
          onSubmitEditing={onSubmitEditing}
          ref={ref}
          style={styles.input}
          placeholder={placeholder}
          numberOfLines={1}
          keyboardType={label.includes("Email") ? "email-address" : "default"}
          placeholderTextColor={colors.border}
          onChangeText={setParam}
          returnKeyType={"next"}
        />
      </View>
      {errorMessage ? (
        <CustomText400 style={styles.errorText}>{errorMessage}</CustomText400>
      ) : null}
    </View>
  );
};

export default memo(TextInputField);

const styles = StyleSheet.create({
  root: {
    marginBottom: normalize(18),
    gap: normalize(6),
  },
  container: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
    borderRadius: normalize(12),
    paddingHorizontal: normalize(16),
    height: normalize(44),
    flexDirection: "row",
  },
  label: {
    fontSize: normalize(14),
    color: colors.black,
  },
  input: {
    flex: 1,
    fontSize: normalize(15),
    fontFamily: fonts.regular400,
    color: colors.black,
    right: Platform.OS === "ios" ? 0 : normalize(5),
  },
  errorText: {
    fontSize: 12,
    color: colors.red,
  },
});
