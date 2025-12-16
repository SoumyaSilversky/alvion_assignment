import {
  ColorValue,
  ImageSourcePropType,
  ImageStyle,
  StyleProp,
  TextInputProps,
  TextStyle,
  ViewProps,
  ViewStyle,
} from "react-native";

export interface ProfileProps {
  id?: string;
  fullName?: string;
  email?: string;
  age?: string | number;
  city?: string;
  state?: string;
  country?: string;
}

export type PopUpConfig = {
  title: string;
  message: string;
  submitText?: string;
  cancelText?: string;
  onSubmit?: () => void;
  onCancel?: () => void;
};

export type CommonHeaderProps = {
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

export type CustomButtonProps = {
  title: string;
  style?: StyleProp<ViewStyle>;
  titleStyle?: StyleProp<TextStyle>;
  onPress?: () => void;
};

export interface CustomTextInputProps extends TextInputProps {
  label: string;
  ref?: any;
  setParam: (val: string) => void;
  errorMessage?: string;
}

export type IconProps = {
  icon: ImageSourcePropType;
  iconStyle?: StyleProp<ImageStyle> | undefined;
  style?: ViewProps["style"];
  tint?: ColorValue;
  onPress?: () => void;
};

export type ProfileListProps = {
  item: ProfileProps;
  onPressEdit: () => void;
  onPressDelete: () => void;
};
