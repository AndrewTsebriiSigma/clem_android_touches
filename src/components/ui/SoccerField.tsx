import React from "react";
import { View, StyleSheet, ViewStyle } from "react-native";
import Svg, { Rect, Line, Circle } from "react-native-svg";

/**
 * Static soccer-pitch markings, stretched to fill the parent. Pass `fill` to
 * paint the grass, or leave it transparent to overlay lines on an existing
 * colored surface (e.g. the home hero).
 */
export function SoccerField({
  stroke = "rgba(255,255,255,0.16)",
  strokeWidth = 1.4,
  fill = "none",
  style,
}: {
  stroke?: string;
  strokeWidth?: number;
  fill?: string;
  style?: ViewStyle;
}) {
  return (
    <View style={[StyleSheet.absoluteFill, style]} pointerEvents="none">
      <Svg width="100%" height="100%" viewBox="0 0 320 180" preserveAspectRatio="none">
        {fill !== "none" ? <Rect x="0" y="0" width="320" height="180" fill={fill} /> : null}
        <Rect x="6" y="6" width="308" height="168" fill="none" stroke={stroke} strokeWidth={strokeWidth} rx="6" />
        <Line x1="160" y1="6" x2="160" y2="174" stroke={stroke} strokeWidth={strokeWidth} />
        <Circle cx="160" cy="90" r="30" fill="none" stroke={stroke} strokeWidth={strokeWidth} />
        <Circle cx="160" cy="90" r="2.5" fill={stroke} />
        {/* Penalty boxes */}
        <Rect x="6" y="48" width="46" height="84" fill="none" stroke={stroke} strokeWidth={strokeWidth} />
        <Rect x="268" y="48" width="46" height="84" fill="none" stroke={stroke} strokeWidth={strokeWidth} />
        {/* Goal boxes */}
        <Rect x="6" y="68" width="18" height="44" fill="none" stroke={stroke} strokeWidth={strokeWidth} />
        <Rect x="296" y="68" width="18" height="44" fill="none" stroke={stroke} strokeWidth={strokeWidth} />
      </Svg>
    </View>
  );
}
