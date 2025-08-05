import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { Ionicons } from "@expo/vector-icons";
import { Link } from "expo-router";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
} from "react-native-reanimated";

export default function SignUpScreen() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Animation values
  const fadeAnim = useSharedValue(0);
  const slideAnim = useSharedValue(50);
  const formFieldsAnim = useSharedValue(0);

  React.useEffect(() => {
    fadeAnim.value = withTiming(1, { duration: 800 });
    slideAnim.value = withSpring(0, { damping: 15 });
    formFieldsAnim.value = withDelay(200, withTiming(1, { duration: 600 }));
  }, []);

  const animatedContainerStyle = useAnimatedStyle(() => ({
    opacity: fadeAnim.value,
    transform: [{ translateY: slideAnim.value }],
  }));

  const animatedFormStyle = useAnimatedStyle(() => ({
    opacity: formFieldsAnim.value,
    transform: [{ translateY: (1 - formFieldsAnim.value) * 30 }],
  }));

  const handleSignUp = () => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
    }, 2000);
  };

  const updateFormData = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-purple-50"
    >
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="flex-1 justify-center px-8 py-12">
          <Animated.View style={animatedContainerStyle} className="space-y-8">
            {/* Header */}
            <View className="items-center space-y-4">
              <View className="w-20 h-20 bg-purple-500 rounded-full items-center justify-center shadow-lg">
                <Ionicons name="person-add" size={40} color="white" />
              </View>
              <Text className="text-3xl font-bold text-gray-800">
                Create Account
              </Text>
              <Text className="text-gray-600 text-center">
                Sign up to get started with your account
              </Text>
            </View>

            {/* Form */}
            <Animated.View style={animatedFormStyle} className="space-y-6">
              <Input
                label="Full Name"
                icon="person-outline"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChangeText={(value) => updateFormData("fullName", value)}
                autoCapitalize="words"
              />

              <Input
                label="Email"
                icon="mail-outline"
                placeholder="Enter your email"
                value={formData.email}
                onChangeText={(value) => updateFormData("email", value)}
                keyboardType="email-address"
                autoCapitalize="none"
              />

              <Input
                label="Password"
                icon="lock-closed-outline"
                placeholder="Create a password"
                value={formData.password}
                onChangeText={(value) => updateFormData("password", value)}
                isPassword
                showPassword={showPassword}
                onTogglePassword={() => setShowPassword(!showPassword)}
              />

              <Input
                label="Confirm Password"
                icon="lock-closed-outline"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChangeText={(value) =>
                  updateFormData("confirmPassword", value)
                }
                isPassword
                showPassword={showConfirmPassword}
                onTogglePassword={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
              />

              {/* Terms and Conditions */}
              <View className="flex-row items-start space-x-3 mt-4">
                <View className="w-5 h-5 border-2 border-gray-300 rounded mt-1 bg-white"></View>
                <Text className="flex-1 text-gray-600 text-sm leading-5">
                  By creating an account, you agree to our{" "}
                  <Text className="text-purple-500 font-medium">
                    Terms of Service
                  </Text>{" "}
                  and{" "}
                  <Text className="text-purple-500 font-medium">
                    Privacy Policy
                  </Text>
                </Text>
              </View>
            </Animated.View>

            {/* Sign Up Button */}
            <Button
              title="Create Account"
              onPress={handleSignUp}
              isLoading={isLoading}
              loadingText="Creating Account..."
              variant="secondary"
              size="md"
            />

            {/* Sign In Link */}
            <View className="flex-row justify-center items-center space-x-2">
              <Text className="text-gray-600">Already have an account?</Text>
              <Link href="/auth/login" asChild>
                <TouchableOpacity>
                  <Text className="text-purple-500 font-semibold">Sign In</Text>
                </TouchableOpacity>
              </Link>
            </View>
          </Animated.View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
