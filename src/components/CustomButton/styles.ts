import { StyleSheet } from "react-native";
import { normalize } from "../../utils/normalize";
import { colors } from "../../config/colors";

export const styles = StyleSheet.create({
  container: {
    height: normalize(40),
    backgroundColor: colors.primary,
    justifyContent: "center",
    borderRadius: normalize(12),
  },
  textStyle: {
    fontSize: normalize(14, "height"),
    color: colors.white,
    textAlign: "center",
  },
});
