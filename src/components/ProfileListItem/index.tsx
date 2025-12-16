import { StyleSheet, Text, View } from "react-native";
import React, { memo } from "react";
import { CustomText400, CustomText500, CustomText600 } from "../Typography";
import CustomButton from "../CustomButton";
import { normalize } from "../../utils/normalize";
import { colors } from "../../config/colors";

type ProfileListProps = {
  item: any;
  onPressEdit: () => void;
  onPressDelete: () => void;
};
const ProfileListItem: React.FC<ProfileListProps> = ({
  item,
  onPressDelete,
  onPressEdit,
}) => {
  return (
    <View style={styles.root}>
      <CustomText600>{item?.fullName}</CustomText600>
      <CustomText500>{item?.email}</CustomText500>
      <CustomText400>{item?.age}</CustomText400>
      <View style={styles.rowContainer}>
        <CustomText400>{item?.city}</CustomText400>
        <CustomText400>{item?.state}</CustomText400>
        <CustomText400>{item?.country}</CustomText400>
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
    backgroundColor: "#FF4D4D",
  },
  buttonTextStyle: {
    color: colors.white,
  },
  rowContainer: {
    flexDirection: "row",
    gap: normalize(12),
    marginVertical: normalize(6),
  },
});
