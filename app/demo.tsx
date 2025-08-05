import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import React, { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function DemoScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleDemo = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 2000);
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="flex-1 px-6 py-8">
        {/* Header */}
        <View className="mb-8">
          <Text className="text-3xl font-bold text-gray-900 mb-2">
            Tailwind CSS Demo
          </Text>
          <Text className="text-gray-600 text-base">
            Showcasing animated components with Tailwind CSS styling
          </Text>
        </View>

        {/* Input Components */}
        <View className="mb-8">
          <Text className="text-xl font-semibold text-gray-800 mb-4">
            Input Components
          </Text>
          
          <View className="space-y-4">
            <Input
              label="Default Input"
              icon="mail-outline"
              placeholder="Enter your email"
              value={email}
              onChangeText={setEmail}
              variant="default"
            />

            <Input
              label="Filled Input"
              icon="person-outline"
              placeholder="Enter your name"
              variant="filled"
            />

            <Input
              label="Outlined Input"
              icon="call-outline"
              placeholder="Enter your phone"
              variant="outlined"
            />

            <Input
              label="Password Input"
              icon="lock-closed-outline"
              placeholder="Enter your password"
              value={password}
              onChangeText={setPassword}
              isPassword
              showPassword={showPassword}
              onTogglePassword={() => setShowPassword(!showPassword)}
            />

            <Input
              label="Error State"
              icon="alert-circle-outline"
              placeholder="This has an error"
              error="This field is required"
            />

            <Input
              label="With Helper Text"
              icon="information-circle-outline"
              placeholder="Enter some text"
              helperText="This is some helpful information"
            />
          </View>
        </View>

        {/* Button Components */}
        <View className="mb-8">
          <Text className="text-xl font-semibold text-gray-800 mb-4">
            Button Components
          </Text>
          
          <View className="space-y-4">
            <Button
              title="Primary Button"
              variant="primary"
              onPress={handleDemo}
            />

            <Button
              title="Secondary Button"
              variant="secondary"
              onPress={handleDemo}
            />

            <Button
              title="Outline Button"
              variant="outline"
              onPress={handleDemo}
            />

            <Button
              title="Ghost Button"
              variant="ghost"
              onPress={handleDemo}
            />

            <Button
              title="Button with Icon"
              icon="rocket"
              variant="primary"
              onPress={handleDemo}
            />

            <Button
              title="Loading Button"
              isLoading={isLoading}
              loadingText="Processing..."
              variant="primary"
              onPress={handleDemo}
            />

            <View className="flex-row space-x-4">
              <Button
                title="Small"
                size="sm"
                variant="primary"
                onPress={handleDemo}
                fullWidth={false}
                className="flex-1"
              />
              <Button
                title="Medium"
                size="md"
                variant="secondary"
                onPress={handleDemo}
                fullWidth={false}
                className="flex-1"
              />
              <Button
                title="Large"
                size="lg"
                variant="outline"
                onPress={handleDemo}
                fullWidth={false}
                className="flex-1"
              />
            </View>
          </View>
        </View>

        {/* Tailwind Utility Classes Demo */}
        <View className="mb-8">
          <Text className="text-xl font-semibold text-gray-800 mb-4">
            Tailwind Utility Classes
          </Text>
          
          <View className="space-y-4">
            {/* Colors */}
            <View className="bg-blue-100 p-4 rounded-lg border border-blue-200">
              <Text className="text-blue-800 font-medium">Blue Background</Text>
            </View>

            <View className="bg-green-100 p-4 rounded-lg border border-green-200">
              <Text className="text-green-800 font-medium">Green Background</Text>
            </View>

            <View className="bg-red-100 p-4 rounded-lg border border-red-200">
              <Text className="text-red-800 font-medium">Red Background</Text>
            </View>

            {/* Spacing and Layout */}
            <View className="flex-row space-x-2">
              <View className="flex-1 bg-purple-200 p-3 rounded">
                <Text className="text-purple-800 text-center text-sm">Flex 1</Text>
              </View>
              <View className="flex-2 bg-purple-300 p-3 rounded">
                <Text className="text-purple-800 text-center text-sm">Flex 2</Text>
              </View>
              <View className="flex-1 bg-purple-200 p-3 rounded">
                <Text className="text-purple-800 text-center text-sm">Flex 1</Text>
              </View>
            </View>

            {/* Typography */}
            <View className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <Text className="text-xs text-gray-500 mb-1">Extra Small Text</Text>
              <Text className="text-sm text-gray-600 mb-1">Small Text</Text>
              <Text className="text-base text-gray-700 mb-1">Base Text</Text>
              <Text className="text-lg text-gray-800 mb-1">Large Text</Text>
              <Text className="text-xl text-gray-900 mb-1">Extra Large Text</Text>
              <Text className="text-2xl font-bold text-gray-900">2XL Bold Text</Text>
            </View>

            {/* Shadows and Borders */}
            <View className="flex-row space-x-4">
              <View className="flex-1 bg-white p-4 rounded shadow-sm">
                <Text className="text-center text-sm">Shadow SM</Text>
              </View>
              <View className="flex-1 bg-white p-4 rounded shadow-md">
                <Text className="text-center text-sm">Shadow MD</Text>
              </View>
              <View className="flex-1 bg-white p-4 rounded shadow-lg">
                <Text className="text-center text-sm">Shadow LG</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}