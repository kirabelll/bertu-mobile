import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, TouchableOpacityProps, View } from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withSpring
} from 'react-native-reanimated';

const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity);

interface AnimatedButtonProps extends TouchableOpacityProps {
  title: string;
  isLoading?: boolean;
  loadingText?: string;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  icon?: keyof typeof Ionicons.glyphMap;
  loadingIcon?: keyof typeof Ionicons.glyphMap;
}

export default function AnimatedButton({
  title,
  isLoading = false,
  loadingText = 'Loading...',
  variant = 'primary',
  size = 'md',
  icon,
  loadingIcon = 'refresh',
  onPress,
  disabled,
  ...touchableProps
}: AnimatedButtonProps) {
  const scale = useSharedValue(1);
  const loadingRotation = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const animatedLoadingStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${loadingRotation.value}deg` }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.95);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1);
  };

  const handlePress = (event: any) => {
    if (isLoading) return;
    onPress?.(event);
  };

  React.useEffect(() => {
    if (isLoading) {
      loadingRotation.value = withSpring(360, { duration: 1000 }, () => {
        loadingRotation.value = 0;
      });
    }
  }, [isLoading]);

  const getVariantClasses = () => {
    switch (variant) {
      case 'primary':
        return 'bg-blue-500 active:bg-blue-600';
      case 'secondary':
        return 'bg-purple-500 active:bg-purple-600';
      case 'outline':
        return 'border-2 border-blue-500 bg-transparent';
      default:
        return 'bg-blue-500 active:bg-blue-600';
    }
  };

  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'py-2 px-4';
      case 'md':
        return 'py-4 px-6';
      case 'lg':
        return 'py-5 px-8';
      default:
        return 'py-4 px-6';
    }
  };

  const getTextClasses = () => {
    const baseClasses = 'font-semibold text-center';
    const colorClasses = variant === 'outline' ? 'text-blue-500' : 'text-white';
    const sizeClasses = size === 'sm' ? 'text-sm' : size === 'lg' ? 'text-xl' : 'text-lg';
    return `${baseClasses} ${colorClasses} ${sizeClasses}`;
  };

  return (
    <AnimatedTouchableOpacity
      style={animatedStyle}
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled || isLoading}
      className={`
        ${getVariantClasses()} 
        ${getSizeClasses()} 
        rounded-xl shadow-lg
        ${disabled || isLoading ? 'opacity-50' : ''}
      `}
      {...touchableProps}
    >
      <View className="flex-row items-center justify-center space-x-2">
        {isLoading && (
          <Animated.View style={animatedLoadingStyle}>
            <Ionicons 
              name={loadingIcon} 
              size={size === 'sm' ? 16 : size === 'lg' ? 24 : 20} 
              color={variant === 'outline' ? '#3B82F6' : 'white'} 
            />
          </Animated.View>
        )}
        {!isLoading && icon && (
          <Ionicons 
            name={icon} 
            size={size === 'sm' ? 16 : size === 'lg' ? 24 : 20} 
            color={variant === 'outline' ? '#3B82F6' : 'white'} 
          />
        )}
        <Text className={getTextClasses()}>
          {isLoading ? loadingText : title}
        </Text>
      </View>
    </AnimatedTouchableOpacity>
  );
}