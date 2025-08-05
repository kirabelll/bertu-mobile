import Button from "@/components/ui/Button";
import { Ionicons } from "@expo/vector-icons";
import { Link } from "expo-router";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
} from "react-native-reanimated";
const AnimatedTouchableOpacity =
  Animated.createAnimatedComponent(TouchableOpacity);

export default function WelcomeScreen() {
  // Animation values
  const fadeAnim = useSharedValue(0);
  const slideAnim = useSharedValue(100);
  const scaleAnim = useSharedValue(0.8);
  const buttonSlideAnim = useSharedValue(50);

  React.useEffect(() => {
    // Staggered animations
    fadeAnim.value = withTiming(1, { duration: 1000 });
    scaleAnim.value = withSpring(1, { damping: 15 });
    slideAnim.value = withDelay(300, withSpring(0, { damping: 15 }));
    buttonSlideAnim.value = withDelay(600, withSpring(0, { damping: 15 }));
  }, []);

  const animatedHeaderStyle = useAnimatedStyle(() => ({
    opacity: fadeAnim.value,
    transform: [{ scale: scaleAnim.value }, { translateY: slideAnim.value }],
  }));

  const animatedButtonsStyle = useAnimatedStyle(() => ({
    opacity: interpolate(buttonSlideAnim.value, [50, 0], [0, 1]),
    transform: [{ translateY: buttonSlideAnim.value }],
  }));

  return (
    <View className="flex-1 bg-indigo-500">
      {/* Background Pattern */}
      <View className="absolute inset-0 opacity-10">
        <View className="absolute top-20 left-10 w-32 h-32 bg-white rounded-full" />
        <View className="absolute top-40 right-16 w-24 h-24 bg-white rounded-full" />
        <View className="absolute bottom-32 left-20 w-40 h-40 bg-white rounded-full" />
        <View className="absolute bottom-20 right-8 w-28 h-28 bg-white rounded-full" />
      </View>

      <View className="flex-1 justify-center items-center px-8">
        {/* Header Section */}
        <Animated.View
          style={animatedHeaderStyle}
          className="items-center space-y-8 mb-16"
        >
          {/* App Icon */}
          <View className="w-32 h-32 bg-white rounded-3xl items-center justify-center shadow-2xl">
            <Ionicons name="rocket" size={64} color="#8B5CF6" />
          </View>

          {/* App Name & Tagline */}
          <View className="items-center space-y-4">
            <Text className="text-4xl font-bold text-white">Bertu Mobile</Text>
            <Text className="text-xl text-white/80 text-center leading-relaxed">
              Your journey starts here.{"\n"}Connect, explore, and grow.
            </Text>
          </View>
        </Animated.View>

        {/* Action Buttons */}
        <Animated.View
          style={animatedButtonsStyle}
          className="w-full space-y-4"
        >
          {/* Sign Up Button */}
          <Link href="/auth/signup" asChild>
            <Button
              title="Create Account"
              icon="person-add"
              variant="outline"
              size="lg"
              className="bg-white border-0"
            />
          </Link>

          {/* Sign In Button */}
          <Link href="/auth/login" asChild>
            <Button
              title="Sign In"
              icon="log-in"
              variant="outline"
              size="lg"
              className="border-2 border-white bg-transparent"
            />
          </Link>

          {/* Guest Access */}
          <Link href="/(tabs)" asChild>
            <TouchableOpacity className="py-4 px-6 active:opacity-70">
              <Text className="text-white/70 text-center font-medium text-base">
                Continue as Guest
              </Text>
            </TouchableOpacity>
          </Link>

          {/* Tailwind Test Link */}
          <Link href="/tailwind-test" asChild>
            <TouchableOpacity className="py-2 px-6 active:opacity-70">
              <Text className="text-white/50 text-center font-medium text-sm">
                🧪 Test Tailwind CSS
              </Text>
            </TouchableOpacity>
          </Link>
        </Animated.View>

        {/* Footer */}
        <View className="absolute bottom-8 items-center">
          <Text className="text-white/60 text-sm">
            By continuing, you agree to our Terms & Privacy Policy
          </Text>
        </View>
      </View>
    </View>
  );
}
