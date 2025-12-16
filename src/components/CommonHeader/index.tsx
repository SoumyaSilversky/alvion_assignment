import {
  ImageSourcePropType,
  ImageStyle,
  StyleProp,
  TextStyle,
  View,
  ViewStyle,
} from "react-native";
import React from "react";
import { styles } from "./styles";
import { CustomText500 } from "../Typography";
import { normalize } from "../../utils/normalize";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import IconButton from "../IconButton";

type CommonHeaderProps = {
  title: string;
  containerStyle?: StyleProp<ViewStyle>;
  onPress?: () => void;
  onPressRightIcon?: () => void;
  icon?: ImageSourcePropType;
  rightIcon?: ImageSourcePropType;
  iconStyle?: StyleProp<ImageStyle>;
  titleTextStyle?: TextStyle;
  titleViewStyle?: ViewStyle;
};

const CommonHeader: React.FC<CommonHeaderProps> = ({
  title,
  containerStyle,
  onPress,
  onPressRightIcon,
  icon,
  rightIcon,
  titleViewStyle,
  titleTextStyle,
}) => {
  const { top } = useSafeAreaInsets();
  return (
    <View style={styles.rootContainer}>
      <View
        style={[
          styles.rootView,
          containerStyle,
          { marginTop: top + normalize(12) },
        ]}
      >
        <View style={styles.mainView}>
          {icon ? (
            <IconButton
              icon={icon}
              onPress={onPress}
              iconStyle={styles.iconStyle}
            />
          ) : null}
          <View style={[styles.titleView, titleViewStyle]}>
            {title && (
              <CustomText500
                style={[styles.titleText, titleTextStyle]}
                numberOfLines={1}
              >
                {title}
              </CustomText500>
            )}
          </View>
          {rightIcon ? (
            <IconButton
              icon={rightIcon}
              onPress={onPressRightIcon}
              iconStyle={styles.iconStyle}
            />
          ) : null}
        </View>
      </View>
    </View>
  );
};

export default CommonHeader;
