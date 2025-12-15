import { memo } from 'react';
import {
  ColorValue,
  Image,
  ImageSourcePropType,
  ImageStyle,
  Pressable,
  StyleProp,
  ViewProps,
} from 'react-native';

import { styles } from './styles';

type IconProps = {
  icon: ImageSourcePropType;
  iconStyle?: StyleProp<ImageStyle> | undefined;
  style?: ViewProps['style'];
  tint?: ColorValue;
  onPress?: () => void;
};
const IconButton = ({ icon, style, iconStyle, tint, onPress }: IconProps) => {
  return (
    <Pressable style={[styles.iconView, style]} onPress={onPress}>
      <Image
        source={icon}
        style={[styles.icon, iconStyle]}
        tintColor={tint && tint}
      />
    </Pressable>
  );
};

export default memo(IconButton);
