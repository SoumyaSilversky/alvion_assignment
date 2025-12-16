import { StyleSheet, View } from "react-native";
import React, { memo } from "react";
import { CustomText400, CustomText500, CustomText600 } from "../Typography";
import CustomButton from "../CustomButton";
import { normalize } from "../../utils/normalize";
import { colors } from "../../config/colors";
import { ProfileListProps } from "../../types";

const ProfileListItem: React.FC<ProfileListProps> = ({
  item,
  onPressDelete,
  onPressEdit,
}) => {
  return (
    <View style={styles.root}>
      <CustomText600 style={styles.boldText}>
        {"Name : "}
        {item?.fullName}
      </CustomText600>
      <CustomText500 style={styles.boldText}>
        {"e-mail : "}
        {item?.email}
      </CustomText500>
      <CustomText400 style={styles.boldText}>
        {"Age : "}
        {item?.age}
      </CustomText400>
      <View style={styles.rowContainer}>
        <CustomText400 style={styles.commonText}>
          {"Address : "}
          {item?.city},
        </CustomText400>
        <CustomText400 style={styles.commonText}>{item?.state},</CustomText400>
        <CustomText400 style={styles.commonText}>{item?.country}</CustomText400>
      </View>
      <View style={styles.buttonContainer}>
        <CustomButton
          style={styles.buttonStyle}
          title="Edit"
          onPress={onPressEdit}
        />
        <CustomButton
          style={[styles.buttonStyle, styles.deleteButton]}
          title="Delete"
          onPress={onPressDelete}
          titleStyle={styles.buttonTextStyle}
        />
      </View>
    </View>
  );
};

export default memo(ProfileListItem);

const styles = StyleSheet.create({
  root: {
    flex: 1,
    borderWidth: 1,
    borderRadius: normalize(8),
    padding: normalize(12),
    gap: normalize(4),
    borderColor: colors.border,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: normalize(10),
    width: "100%",
  },
  buttonStyle: {
    width: "48%",
  },
  deleteButton: {
    backgroundColor: colors.red,
  },
  buttonTextStyle: {
    color: colors.white,
  },
  rowContainer: {
    flexDirection: "row",
    gap: normalize(12),
    marginVertical: normalize(6),
    flexShrink: 1,
  },
  boldText: {
    fontSize: normalize(17, "height"),
    flexShrink: 1,
    color: colors.black,
  },
  commonText: {
    fontSize: normalize(15, "height"),
    flexShrink: 1,
    color: colors.black,
  },
});
