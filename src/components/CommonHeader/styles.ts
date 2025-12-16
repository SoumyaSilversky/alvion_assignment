import { StyleSheet } from "react-native";
import { normalize } from "../../utils/normalize";
import { colors } from "../../config/colors";

export const styles = StyleSheet.create({
  rootContainer: {
    width: "100%",
    paddingBottom: normalize(12),
  },
  titleText: {
    color: colors.black,
    fontSize: normalize(18, "height"),
    flexShrink: 1,
    textAlign: "center",
  },
  titleView: {
    flex: 1,
    flexDirection: "column",
    flexShrink: 1,
    alignSelf: "center",
  },
  iconStyle: {
    height: normalize(20),
    width: normalize(20),
    alignItems: "center",
    justifyContent: "center",
    resizeMode: "contain",
    tintColor: colors.black,
    zIndex: 99,
  },
  rootView: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  mainView: {
    flexDirection: "row",
    alignItems: "center",
    gap: normalize(10),
    marginHorizontal: normalize(12),
    flexShrink: 1,
  },
});
