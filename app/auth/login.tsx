import { Ionicons } from '@expo/vector-icons';
import { Link, router } from 'expo-router';
import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withSpring,
    withTiming
} from 'react-native-reanimated';

export default function LoginScreen() {
  const [email, setEmail] = useState('kirubel@gmail.com');
  const [password, setPassword] = useState('password');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Animation values
  const fadeAnim = useSharedValue(0);
  const slideAnim = useSharedValue(20);

  React.useEffect(() => {
    fadeAnim.value = withTiming(1, { duration: 500 });
    slideAnim.value = withSpring(0, { damping: 12 });
  }, []);

  const animatedContainerStyle = useAnimatedStyle(() => ({
    opacity: fadeAnim.value,
    transform: [{ translateY: slideAnim.value }],
  }));

  const handleLogin = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      router.push('/(tabs)');
    }, 1200);
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-white"
    >
      {/* Back Button */}
      <View className="pt-12 px-5">
        <TouchableOpacity 
          onPress={() => router.back()}
          className="w-8 h-8 items-center justify-center"
        >
          <Ionicons name="chevron-back" size={24} color="#374151" />
        </TouchableOpacity>
      </View>

      <View className="flex-1 px-5 pt-8">
        <Animated.View style={animatedContainerStyle}>
          {/* Title */}
          <Text className="text-2xl font-semibold text-black mb-8">Sign In</Text>

          {/* Email Input */}
          <View className="mb-5">
            <Text className="text-gray-400 text-sm mb-2">Email Address</Text>
            <View className="flex-row items-center border-b border-gray-200 pb-3">
              <Ionicons name="mail-outline" size={18} color="#9CA3AF" />
              <TextInput
                className="flex-1 ml-3 text-black text-base"
                placeholder=""
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
          </View>

          {/* Password Input */}
          <View className="mb-8">
            <Text className="text-gray-400 text-sm mb-2">Password</Text>
            <View className="flex-row items-center border-b border-gray-200 pb-3">
              <Ionicons name="lock-closed-outline" size={18} color="#9CA3AF" />
              <TextInput
                className="flex-1 ml-3 text-black text-base"
                placeholder=""
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
              />
              <TouchableOpacity 
                onPress={() => setShowPassword(!showPassword)}
                className="p-1"
              >
                <Ionicons 
                  name={showPassword ? "eye-outline" : "eye-off-outline"} 
                  size={18} 
                  color="#9CA3AF" 
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Sign In Button */}
          <TouchableOpacity
            onPress={handleLogin}
            disabled={isLoading}
            className={`bg-blue-500 rounded-xl py-4 mb-6 ${isLoading ? 'opacity-70' : ''}`}
          >
            <Text className="text-white font-medium text-base text-center">
              {isLoading ? 'Signing In...' : 'Sign In'}
            </Text>
          </TouchableOpacity>

          {/* Sign Up Link */}
          <View className="items-start">
            <Text className="text-gray-400 text-sm">I'm a new user.</Text>
            <Link href="/auth/signup" asChild>
              <TouchableOpacity className="mt-1">
                <Text className="text-blue-500 font-medium text-sm">Sign Up</Text>
              </TouchableOpacity>
            </Link>
          </View>
        </Animated.View>
      </View>
    </KeyboardAvoidingView>
  );
}