import { StyleSheet } from "react-native";
import { normalize } from "../../utils/normalize";
import { colors } from "../../config/colors";
export const styles = StyleSheet.create({
  root: {
    flex: 1,
    paddingHorizontal: normalize(12),
    justifyContent: "center",
    backgroundColor: colors.white,
  },
  titleText: {
    fontSize: normalize(18, "height"),
    color: colors.black,
  },
  buttonContainer: {
    gap: normalize(12),
    flexDirection: "row",
    width: "100%",
    marginTop: "auto",
    paddingTop: normalize(20),
  },
  buttonStyle: {
    width: "48%",
  },
});
