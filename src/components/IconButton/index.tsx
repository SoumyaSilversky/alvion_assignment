import { memo } from "react";
import { Pressable, Image } from "react-native";
import { styles } from "./styles";
import { colors } from "../../config/colors";
import { IconProps } from "../../types";

const IconButton = ({ icon, style, iconStyle, tint, onPress }: IconProps) => {
  return (
    <Pressable style={[styles.iconView, style]} onPress={onPress}>
      <Image
        source={icon}
        style={[styles.icon, iconStyle]}
        tintColor={colors.black}
      />
    </Pressable>
  );
};

export default memo(IconButton);
