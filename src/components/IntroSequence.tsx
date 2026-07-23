import React, { useEffect, useRef, useState } from "react";
import { View, Image, StyleSheet, Pressable, Animated, Easing, StatusBar as RNStatusBar } from "react-native";
import { AppText } from "./ui/AppText";

const LOGO = require("../../assets/touches-mark.png");
const BG = "#E8470A"; // FA brand orange — same as shehroze IntroSequence

/**
 * Animated brand intro shown before the app loads.
 * Ported 1:1 (in spirit) from the web app's framer-motion IntroSequence:
 *  - two screens, each ~3s, tap to advance/skip
 *  - a spring scale-in icon with two continuously pulsing rings behind it
 *  - a "tap to continue/enter" label and a fading caption underneath
 */
export function IntroSequence({ onComplete }: { onComplete: () => void }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (step === 0) setStep(1);
      else onComplete();
    }, 3000);
    return () => clearTimeout(timer);
  }, [step, onComplete]);

  const advance = () => {
    if (step === 0) setStep(1);
    else onComplete();
  };

  return (
    <Pressable style={styles.fill} onPress={advance}>
      <RNStatusBar barStyle="light-content" backgroundColor={BG} />
      <View style={styles.shine} />
      {step === 0 ? (
        <Screen
          key="screen-1"
          caption="FOOTBALLER ATHLETICS"
          tapLabel="tap to continue"
          captionBold="FOOTBALLER"
        />
      ) : (
        <Screen key="screen-2" caption="FOR THE PLAYERS" tapLabel="tap to enter" />
      )}
    </Pressable>
  );
}

function Screen({
  caption,
  captionBold,
  tapLabel,
}: {
  caption: string;
  captionBold?: string;
  tapLabel: string;
}) {
  const enter = useRef(new Animated.Value(0)).current; // 0 -> 1 entrance
  const ringA = useRef(new Animated.Value(0)).current;
  const ringB = useRef(new Animated.Value(0)).current;
  const captionFade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(enter, { toValue: 1, friction: 6, tension: 80, useNativeDriver: true }).start();
    Animated.timing(captionFade, {
      toValue: 1,
      duration: 700,
      delay: 500,
      easing: Easing.out(Easing.quad),
      useNativeDriver: true,
    }).start();

    const loop = (v: Animated.Value, delay: number) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(v, { toValue: 1, duration: 2800, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
          Animated.timing(v, { toValue: 0, duration: 0, useNativeDriver: true }),
        ]),
      );
    const a = loop(ringA, 0);
    const b = loop(ringB, 500);
    a.start();
    b.start();
    return () => {
      a.stop();
      b.stop();
    };
  }, [enter, ringA, ringB, captionFade]);

  const ringStyle = (v: Animated.Value, size: number) => ({
    position: "absolute" as const,
    width: size,
    height: size,
    borderRadius: size / 2,
    backgroundColor: "rgba(255,255,255,0.12)",
    opacity: v.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0.5, 0, 0.5] }),
    transform: [{ scale: v.interpolate({ inputRange: [0, 0.5, 1], outputRange: [1, 1.22, 1] }) }],
  });

  const iconScale = enter.interpolate({ inputRange: [0, 1], outputRange: [0, 1] });

  return (
    <View style={styles.screen}>
      <View style={styles.iconWrap}>
        <Animated.View style={ringStyle(ringA, 230)} />
        <Animated.View style={ringStyle(ringB, 200)} />
        <Animated.View style={{ transform: [{ scale: iconScale }], opacity: enter }}>
          <View style={styles.badge}>
            <Image source={LOGO} style={styles.logo} resizeMode="contain" />
          </View>
        </Animated.View>
        <Animated.View style={{ opacity: captionFade, marginTop: 22 }}>
          <AppText size={10} spacing={4} uppercase color="rgba(255,255,255,0.65)" center>
            {tapLabel}
          </AppText>
        </Animated.View>
      </View>

      <Animated.View style={{ opacity: captionFade, alignItems: "center", paddingBottom: 56 }}>
        {captionBold ? (
          <View style={{ flexDirection: "row" }}>
            <AppText variant="condensedBlack" size={18} spacing={3} uppercase color="#fff">
              {captionBold}{" "}
            </AppText>
            <AppText size={18} spacing={3} uppercase color="#fff">
              {caption.replace(captionBold, "").trim()}
            </AppText>
          </View>
        ) : (
          <AppText variant="condensedBlack" size={13} spacing={5} uppercase color="#fff" center>
            {caption}
          </AppText>
        )}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 9999,
    backgroundColor: BG,
  },
  shine: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 160,
    backgroundColor: "rgba(255,255,255,0.06)",
  },
  screen: { flex: 1, alignItems: "center", justifyContent: "center" },
  iconWrap: { flex: 1, alignItems: "center", justifyContent: "center" },
  badge: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 10,
  },
  logo: { width: 138, height: 138 },
});
