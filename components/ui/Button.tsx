import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, TouchableOpacityProps, View } from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withSpring
} from 'react-native-reanimated';

const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity);

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  loadingText?: string;
  icon?: keyof typeof Ionicons.glyphMap;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
}

export default function Button({
  title,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  loadingText = 'Loading...',
  icon,
  iconPosition = 'left',
  fullWidth = true,
  onPress,
  disabled,
  className = '',
  ...props
}: ButtonProps) {
  const scale = useSharedValue(1);
  const rotation = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: scale.value },
      { rotate: `${rotation.value}deg` }
    ],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.95);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1);
  };

  const handlePress = (event: any) => {
    if (isLoading || disabled) return;
    onPress?.(event);
  };

  React.useEffect(() => {
    if (isLoading) {
      rotation.value = withSpring(360, { duration: 1000 }, () => {
        rotation.value = 0;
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
      case 'ghost':
        return 'bg-transparent';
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
    let colorClasses = '';
    
    switch (variant) {
      case 'outline':
        colorClasses = 'text-blue-500';
        break;
      case 'ghost':
        colorClasses = 'text-gray-700';
        break;
      default:
        colorClasses = 'text-white';
    }
    
    const sizeClasses = size === 'sm' ? 'text-sm' : size === 'lg' ? 'text-xl' : 'text-lg';
    return `${baseClasses} ${colorClasses} ${sizeClasses}`;
  };

  const getIconColor = () => {
    switch (variant) {
      case 'outline':
        return '#3B82F6';
      case 'ghost':
        return '#374151';
      default:
        return 'white';
    }
  };

  const getIconSize = () => {
    return size === 'sm' ? 16 : size === 'lg' ? 24 : 20;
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
        ${fullWidth ? 'w-full' : ''}
        ${disabled || isLoading ? 'opacity-50' : ''}
        ${className}
      `}
      {...props}
    >
      <View className="flex-row items-center justify-center space-x-2">
        {isLoading && (
          <Animated.View style={{ transform: [{ rotate: `${rotation.value}deg` }] }}>
            <Ionicons 
              name="refresh" 
              size={getIconSize()} 
              color={getIconColor()} 
            />
          </Animated.View>
        )}
        
        {!isLoading && icon && iconPosition === 'left' && (
          <Ionicons 
            name={icon} 
            size={getIconSize()} 
            color={getIconColor()} 
          />
        )}
        
        <Text className={getTextClasses()}>
          {isLoading ? loadingText : title}
        </Text>
        
        {!isLoading && icon && iconPosition === 'right' && (
          <Ionicons 
            name={icon} 
            size={getIconSize()} 
            color={getIconColor()} 
          />
        )}
      </View>
    </AnimatedTouchableOpacity>
  );
}