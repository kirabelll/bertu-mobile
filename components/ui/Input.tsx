import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TextInput, TextInputProps, TouchableOpacity, View } from 'react-native';
import Animated, {
    interpolateColor,
    useAnimatedStyle,
    useSharedValue,
    withSpring
} from 'react-native-reanimated';

interface InputProps extends TextInputProps {
  label?: string;
  icon?: keyof typeof Ionicons.glyphMap;
  isPassword?: boolean;
  showPassword?: boolean;
  onTogglePassword?: () => void;
  error?: string;
  helperText?: string;
  variant?: 'default' | 'filled' | 'outlined';
  size?: 'sm' | 'md' | 'lg';
}

export default function Input({
  label,
  icon,
  isPassword = false,
  showPassword = false,
  onTogglePassword,
  error,
  helperText,
  variant = 'default',
  size = 'md',
  className = '',
  ...textInputProps
}: InputProps) {
  const focusAnim = useSharedValue(0);

  const animatedContainerStyle = useAnimatedStyle(() => {
    const borderColor = interpolateColor(
      focusAnim.value,
      [0, 1],
      [error ? '#EF4444' : '#E5E7EB', error ? '#EF4444' : '#3B82F6']
    );

    const backgroundColor = interpolateColor(
      focusAnim.value,
      [0, 1],
      ['#FFFFFF', '#F8FAFC']
    );

    return {
      borderColor,
      backgroundColor: variant === 'filled' ? backgroundColor : '#FFFFFF',
      transform: [{ scale: withSpring(1 + focusAnim.value * 0.005) }],
    };
  });

  const handleFocus = () => {
    focusAnim.value = withSpring(1);
  };

  const handleBlur = () => {
    focusAnim.value = withSpring(0);
  };

  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'px-3 py-2';
      case 'md':
        return 'px-4 py-4';
      case 'lg':
        return 'px-5 py-5';
      default:
        return 'px-4 py-4';
    }
  };

  const getTextSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'text-sm';
      case 'md':
        return 'text-base';
      case 'lg':
        return 'text-lg';
      default:
        return 'text-base';
    }
  };

  const getVariantClasses = () => {
    switch (variant) {
      case 'filled':
        return 'bg-gray-50 border border-gray-200';
      case 'outlined':
        return 'bg-transparent border-2 border-gray-300';
      default:
        return 'bg-white border border-gray-200';
    }
  };

  return (
    <View className={`space-y-2 ${className}`}>
      {label && (
        <Text className={`text-gray-700 font-medium ${getTextSizeClasses()}`}>
          {label}
        </Text>
      )}
      
      <Animated.View 
        style={animatedContainerStyle}
        className={`
          flex-row items-center rounded-xl shadow-sm
          ${getSizeClasses()}
          ${getVariantClasses()}
          ${error ? 'border-red-500' : ''}
        `}
      >
        {icon && (
          <Ionicons 
            name={icon} 
            size={size === 'sm' ? 18 : size === 'lg' ? 22 : 20} 
            color={error ? '#EF4444' : '#9CA3AF'} 
          />
        )}
        
        <TextInput
          className={`
            flex-1 text-gray-800
            ${icon ? 'ml-3' : ''}
            ${getTextSizeClasses()}
          `}
          onFocus={handleFocus}
          onBlur={handleBlur}
          secureTextEntry={isPassword && !showPassword}
          placeholderTextColor={error ? '#FCA5A5' : '#9CA3AF'}
          {...textInputProps}
        />
        
        {isPassword && (
          <TouchableOpacity 
            onPress={onTogglePassword} 
            className="p-1 ml-2"
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons 
              name={showPassword ? "eye-outline" : "eye-off-outline"} 
              size={size === 'sm' ? 18 : size === 'lg' ? 22 : 20} 
              color={error ? '#EF4444' : '#9CA3AF'} 
            />
          </TouchableOpacity>
        )}
      </Animated.View>
      
      {(error || helperText) && (
        <Text className={`text-sm ${error ? 'text-red-500' : 'text-gray-500'}`}>
          {error || helperText}
        </Text>
      )}
    </View>
  );
}