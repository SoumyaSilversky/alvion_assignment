import { StyleSheet, TextProps, View } from "react-native";
import React, { memo } from "react";
import { CustomText400, CustomText500 } from "../Typography";
import { colors } from "../../config/colors";
import { normalize } from "../../utils/normalize";
import { fonts } from "../../config/fonts";

interface CustomTextProps extends TextProps {
  label: string;
  value?: string | number;
}
const SummaryCard: React.FC<CustomTextProps> = ({ label, value }) => {
  return (
    <View style={styles.root}>
      <CustomText400 style={styles.label}>{label}</CustomText400>
      <View style={styles.container}>
        <CustomText500 style={styles.input}>{value}</CustomText500>
      </View>
    </View>
  );
};

export default memo(SummaryCard);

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
    paddingVertical: normalize(12),
    justifyContent: "center",
  },
  label: {
    fontSize: normalize(14),
    color: colors.black,
  },
  input: {
    fontSize: normalize(15),
    fontFamily: fonts.regular400,
    color: colors.black,
  },
});
