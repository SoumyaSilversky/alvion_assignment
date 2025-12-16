import {
  forwardRef,
  memo,
  useCallback,
  useEffect,
  useImperativeHandle,
  useState,
} from "react";
import { ActivityIndicator, Modal, StyleSheet, View } from "react-native";
import { colors } from "../../config/colors";
import { normalize } from "../../utils/normalize";
import { CustomText400 } from "../Typography";

export type LoaderRef = {
  start: () => void;
  stop: () => void;
};

type LoaderProps = {
  isLoading?: boolean;
};

const Loader = forwardRef<LoaderRef, LoaderProps>(
  ({ isLoading = false }, ref) => {
    const [isVisible, setIsVisible] = useState(false);

    const showLoading = useCallback(() => {
      setIsVisible(true);
    }, []);

    const stopLoading = useCallback(() => {
      setTimeout(() => {
        setIsVisible(false);
      }, 500);
    }, []);

    useEffect(() => {
      if (isLoading) {
        showLoading();
      } else {
        stopLoading();
      }
    }, [isLoading, showLoading, stopLoading]);

    useImperativeHandle(
      ref,
      () => {
        return {
          start: showLoading,
          stop: stopLoading,
        };
      },
      [stopLoading, showLoading]
    );

    return (
      <Modal
        visible={isVisible}
        animationType="fade"
        statusBarTranslucent
        transparent
      >
        <View style={styles.loaderBackdrop}>
          <View style={styles.loader}>
            <ActivityIndicator color={colors.primary} size={"large"} />
            <CustomText400 style={styles.messageText}>Loading...</CustomText400>
          </View>
        </View>
      </Modal>
    );
  }
);
const styles = StyleSheet.create({
  loader: {
    height: normalize(100),
    width: normalize(90),
    backgroundColor: colors.white,
    borderRadius: normalize(10),
    alignItems: "center",
    justifyContent: "center",
  },
  loaderBackdrop: {
    flex: 1,
    width: "100%",
    height: "100%",
    backgroundColor: colors.black + "60",
    alignItems: "center",
    justifyContent: "center",
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  messageText: {
    marginTop: normalize(10),
    color: colors.black,
    fontSize: normalize(14, "height"),
    textAlign: "center",
  },
});

export default memo(Loader);
