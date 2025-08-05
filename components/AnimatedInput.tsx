import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TextInput, TextInputProps, TouchableOpacity, View } from 'react-native';
import Animated, {
    interpolateColor,
    useAnimatedStyle,
    useSharedValue,
    withSpring
} from 'react-native-reanimated';

interface AnimatedInputProps extends TextInputProps {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  isPassword?: boolean;
  showPassword?: boolean;
  onTogglePassword?: () => void;
}

export default function AnimatedInput({
  label,
  icon,
  isPassword = false,
  showPassword = false,
  onTogglePassword,
  ...textInputProps
}: AnimatedInputProps) {
  const focusAnim = useSharedValue(0);

  const animatedContainerStyle = useAnimatedStyle(() => {
    const borderColor = interpolateColor(
      focusAnim.value,
      [0, 1],
      ['#E5E7EB', '#3B82F6']
    );

    return {
      borderColor,
      transform: [{ scale: withSpring(1 + focusAnim.value * 0.02) }],
    };
  });

  const handleFocus = () => {
    focusAnim.value = withSpring(1);
  };

  const handleBlur = () => {
    focusAnim.value = withSpring(0);
  };

  return (
    <View className="space-y-2">
      <Text className="text-gray-700 font-medium text-base">{label}</Text>
      <Animated.View 
        style={animatedContainerStyle}
        className="flex-row items-center bg-white rounded-xl px-4 py-4 shadow-sm border border-gray-200"
      >
        <Ionicons name={icon} size={20} color="#9CA3AF" />
        <TextInput
          className="flex-1 ml-3 text-gray-800 text-base"
          onFocus={handleFocus}
          onBlur={handleBlur}
          secureTextEntry={isPassword && !showPassword}
          placeholderTextColor="#9CA3AF"
          {...textInputProps}
        />
        {isPassword && (
          <TouchableOpacity onPress={onTogglePassword} className="p-1">
            <Ionicons 
              name={showPassword ? "eye-outline" : "eye-off-outline"} 
              size={20} 
              color="#9CA3AF" 
            />
          </TouchableOpacity>
        )}
      </Animated.View>
    </View>
  );
}