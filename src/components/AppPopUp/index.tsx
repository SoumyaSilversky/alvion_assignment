import { forwardRef, useImperativeHandle, useState } from "react";
import { Modal, StyleSheet, View } from "react-native";
import { colors } from "../../config/colors";
import CustomButton from "../CustomButton";
import { normalize } from "../../utils/normalize";
import { CustomText400, CustomText500 } from "../Typography";
import { PopUpConfig } from "../../types";

export type AppPopUpRef = {
  show: (cfg: PopUpConfig) => void;
  hide: () => void;
};

const AppPopUp = forwardRef((_, ref) => {
  const [visible, setVisible] = useState<boolean>(false);
  const [config, setConfig] = useState<PopUpConfig>({
    title: "",
    message: "",
  });

  useImperativeHandle(ref, () => ({
    show: (cfg: PopUpConfig) => {
      setConfig(cfg);
      setVisible(true);
    },
    hide: () => setVisible(false),
  }));

  const handleOnSubmit = () => {
    setVisible(false);
    config?.onSubmit?.();
  };

  const handleOnCancel = () => {
    setVisible(false);
    config?.onCancel?.();
  };

  return (
    <Modal
      transparent
      visible={visible}
      animationType={"fade"}
      statusBarTranslucent
    >
      <View style={styles.root}>
        <View style={styles.innerView}>
          <CustomText500 style={styles.titleStyle}>
            {config.title}
          </CustomText500>
          <CustomText400 style={styles.message}>{config.message}</CustomText400>
          <View style={styles.buttonContainer}>
            <CustomButton
              title={config.cancelText ?? "Cancel"}
              onPress={handleOnCancel}
              style={styles.buttonStyle}
            />
            <CustomButton
              title={config.submitText ?? "Ok"}
              onPress={handleOnSubmit}
              style={[styles.buttonStyle, styles.cancelButton]}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
});
export default AppPopUp;
const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.black + "60",
    justifyContent: "center",
  },
  innerView: {
    backgroundColor: colors.white,
    padding: normalize(20),
    marginHorizontal: normalize(20),
    borderRadius: normalize(12),
    gap: normalize(12),
  },
  titleStyle: {
    fontSize: normalize(18, "height"),
    textAlign: "center",
  },
  buttonContainer: {
    flexDirection: "row",
    width: "100%",
    gap: normalize(12),
    justifyContent: "center",
  },
  buttonStyle: {
    width: "48%",
  },
  cancelButton: {
    backgroundColor: colors.red,
  },
  message: {
    fontSize: normalize(14, "height"),
    textAlign: "center",
    // color: colors.gray,
  },
});
