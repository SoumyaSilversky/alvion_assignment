import { FlatList, TouchableOpacity, View } from "react-native";
import React, { useState } from "react";
import { styles } from "./styles";
import { CustomText500 } from "../../components/Typography";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  RootStackProps,
  StackNavigationScreen,
} from "../../routes/ScreenParams";
const data = [
  { id: 1, name: "John Doe" },
  { id: 2, name: "Jane Smith" },
  { id: 3, name: "Alice Johnson" },
  // { id: 4, name: 'Bob Brown' },
  // { id: 5, name: 'Charlie Davis' },
];
const HomeScreen = ({ navigation }: RootStackProps<"HomeScreen">) => {
  const [employeeData, _] = useState(data);
  return (
    <SafeAreaView style={styles.root}>
      <View style={styles.header}>
        <CustomText500>Employee List</CustomText500>
        <View style={styles.headerRightContainer}>
          <TouchableOpacity
            style={styles.button}
            onPress={() =>
              navigation.navigate(StackNavigationScreen.BasicInfoScreen)
            }
          >
            <CustomText500>+</CustomText500>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button}>
            <CustomText500>/\</CustomText500>
          </TouchableOpacity>
        </View>
      </View>
      <FlatList
        data={employeeData}
        keyExtractor={(_, index) => index.toString()}
        numColumns={2}
        contentContainerStyle={styles.flatListContainer}
        renderItem={({ item }) => {
          return (
            <View style={styles.flatList}>
              <View style={styles.flatListItem} />
              <View style={styles.row}>
                <CustomText500>{item.id}</CustomText500>
                <CustomText500>{item.name}</CustomText500>
              </View>
            </View>
          );
        }}
      />
    </SafeAreaView>
  );
};

export default HomeScreen;
