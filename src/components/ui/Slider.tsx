import React, { useRef, useState } from "react";
import { View, StyleSheet, PanResponder, LayoutChangeEvent } from "react-native";
import { useTheme } from "../../theme/ThemeProvider";

interface SliderProps {
  value: number;
  max?: number;
  min?: number;
  step?: number;
  onChange: (v: number) => void;
  fillColor?: string;
}

const THUMB = 22;

// Lightweight tap + drag slider (no native slider dependency).
// Larger track + thumb and a generous hit area make precise values easy to set.
export function Slider({ value, max = 10, min = 0, step = 1, onChange, fillColor }: SliderProps) {
  const { c } = useTheme();
  const fill = fillColor ?? c.orange;
  const [width, setWidth] = useState(0);
  const widthRef = useRef(0);
  const lastRef = useRef(value);
  lastRef.current = value;

  const setFromX = (x: number) => {
    const w = widthRef.current;
    if (w <= 0) return;
    const ratio = Math.max(0, Math.min(1, x / w));
    const raw = min + ratio * (max - min);
    const v = Math.round(raw / step) * step;
    const clamped = Math.max(min, Math.min(max, v));
    if (clamped !== lastRef.current) onChange(clamped);
  };

  const responder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: (e) => setFromX(e.nativeEvent.locationX),
      onPanResponderMove: (e) => setFromX(e.nativeEvent.locationX),
    }),
  ).current;

  const onLayout = (e: LayoutChangeEvent) => {
    const w = e.nativeEvent.layout.width;
    widthRef.current = w;
    setWidth(w);
  };

  const pct = max === min ? 0 : ((value - min) / (max - min)) * 100;

  return (
    <View style={styles.hit} {...responder.panHandlers}>
      <View style={[styles.track, { backgroundColor: c.overlay2 }]} onLayout={onLayout}>
        <View style={[styles.fill, { width: `${pct}%`, backgroundColor: fill }]} />
        {width > 0 ? (
          <View
            style={[
              styles.thumb,
              { backgroundColor: c.white, left: Math.max(0, Math.min(width - THUMB, (pct / 100) * width - THUMB / 2)), borderColor: fill },
            ]}
          />
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hit: { paddingVertical: 12, flex: 1, justifyContent: "center" },
  track: { height: 7, borderRadius: 4, justifyContent: "center" },
  fill: { height: 7, borderRadius: 4 },
  thumb: {
    position: "absolute",
    width: THUMB,
    height: THUMB,
    borderRadius: THUMB / 2,
    borderWidth: 3,
    top: -(THUMB - 7) / 2,
  },
});
