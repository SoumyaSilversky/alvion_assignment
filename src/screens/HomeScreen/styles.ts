import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  root: {
    flex: 1,
    gap: 10,
    backgroundColor: "white",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 10,
    borderWidth: 1,
    borderRadius: 10,
  },
  headerRightContainer: {
    flexDirection: "row",
    gap: 10,
  },
  emptyListContainer: {
    justifyContent: "center",
    alignItems: "center",
  },
  flatListContainer: {
    flexGrow: 1,
    paddingHorizontal: 10,
    gap: 12,
    justifyContent: "space-between",
  },
});
