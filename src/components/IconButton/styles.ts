import { StyleSheet } from "react-native";
import { normalize } from "../../utils/normalize";

export const styles = StyleSheet.create({
  icon: {
    height: normalize(24),
    width: normalize(24),
  },
  iconView: {
    // minHeight: normalize(35),
    // minWidth: normalize(35),
    justifyContent: "center",
    alignItems: "center",
  },
});
