import { FlatList, View } from "react-native";
import React, { useCallback } from "react";
import { styles } from "./styles";
import {
  RootStackProps,
  StackNavigationScreen,
} from "../../routes/ScreenParams";
import ProfileListItem from "../../components/ProfileListItem";
import { appLoaderRef, appPopUpRef } from "../../../App";
import CommonHeader from "../../components/CommonHeader";
import { icons } from "../../config/images";
import { useDispatch, useSelector } from "react-redux";
import { deleteEmployee, UserState } from "../../store/UserSlice";
import { CustomText500 } from "../../components/Typography";

const HomeScreen = ({ navigation }: RootStackProps<"HomeScreen">) => {
  const employeeData = useSelector(UserState);
  const dispatch = useDispatch();
  const renderItem = useCallback(
    ({ item }: any) => (
      <ProfileListItem
        item={item}
        onPressEdit={() =>
          navigation.navigate(StackNavigationScreen.BasicInfoScreen, {
            isFromEdit: true,
            item: item,
          })
        }
        onPressDelete={() =>
          appPopUpRef.current?.show({
            title: "Delete?",
            message: "Are you sure you want to delete this profile?",
            onSubmit: () => {
              appLoaderRef.current?.start();
              setTimeout(() => {
                dispatch(deleteEmployee(item?.id));
                appLoaderRef.current?.stop();
              }, 2000);
            },
            submitText: "Delete",
            cancelText: "Cancel",
          })
        }
      />
    ),
    []
  );
  return (
    <View style={styles.root}>
      <CommonHeader
        title={"Home Screen"}
        rightIcon={icons.ic_add}
        onPressRightIcon={() =>
          navigation.navigate(StackNavigationScreen.BasicInfoScreen, {
            isFromEdit: true,
          })
        }
      />
      <FlatList
        data={employeeData}
        keyExtractor={(_, index) => index.toString()}
        contentContainerStyle={styles.flatListContainer}
        renderItem={renderItem}
        ListEmptyComponent={
          <View style={styles.emptyListContainer}>
            <CustomText500>
              {` No Items are there “+ Add Profile” starts new entry.`}
            </CustomText500>
          </View>
        }
      />
    </View>
  );
};

export default HomeScreen;
