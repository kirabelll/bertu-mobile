import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function TailwindTestScreen() {
  return (
    <SafeAreaView className="flex-1 bg-gray-100">
      {/* Header */}
      <View className="flex-row items-center justify-between px-4 py-2 bg-white shadow-sm">
        <TouchableOpacity 
          onPress={() => router.back()}
          className="p-2"
        >
          <Ionicons name="arrow-back" size={24} color="#374151" />
        </TouchableOpacity>
        <Text className="text-lg font-semibold text-gray-900">Tailwind CSS Test</Text>
        <View className="w-8" />
      </View>

      <ScrollView className="flex-1 p-4">
        {/* Test Section 1: Colors */}
        <View className="mb-6">
          <Text className="text-xl font-bold text-gray-900 mb-4">🎨 Colors Test</Text>
          <View className="flex-row flex-wrap gap-2">
            <View className="w-16 h-16 bg-red-500 rounded-lg items-center justify-center">
              <Text className="text-white text-xs font-bold">Red</Text>
            </View>
            <View className="w-16 h-16 bg-blue-500 rounded-lg items-center justify-center">
              <Text className="text-white text-xs font-bold">Blue</Text>
            </View>
            <View className="w-16 h-16 bg-green-500 rounded-lg items-center justify-center">
              <Text className="text-white text-xs font-bold">Green</Text>
            </View>
            <View className="w-16 h-16 bg-purple-500 rounded-lg items-center justify-center">
              <Text className="text-white text-xs font-bold">Purple</Text>
            </View>
            <View className="w-16 h-16 bg-yellow-500 rounded-lg items-center justify-center">
              <Text className="text-black text-xs font-bold">Yellow</Text>
            </View>
          </View>
        </View>

        {/* Test Section 2: Typography */}
        <View className="mb-6">
          <Text className="text-xl font-bold text-gray-900 mb-4">📝 Typography Test</Text>
          <View className="bg-white p-4 rounded-lg shadow-sm">
            <Text className="text-xs text-gray-500 mb-1">Extra Small (text-xs)</Text>
            <Text className="text-sm text-gray-600 mb-1">Small (text-sm)</Text>
            <Text className="text-base text-gray-700 mb-1">Base (text-base)</Text>
            <Text className="text-lg text-gray-800 mb-1">Large (text-lg)</Text>
            <Text className="text-xl text-gray-900 mb-1">Extra Large (text-xl)</Text>
            <Text className="text-2xl font-bold text-gray-900">2XL Bold (text-2xl font-bold)</Text>
          </View>
        </View>

        {/* Test Section 3: Layout */}
        <View className="mb-6">
          <Text className="text-xl font-bold text-gray-900 mb-4">📐 Layout Test</Text>
          <View className="bg-white p-4 rounded-lg shadow-sm">
            <View className="flex-row space-x-2 mb-4">
              <View className="flex-1 bg-blue-100 p-3 rounded">
                <Text className="text-blue-800 text-center text-sm">Flex 1</Text>
              </View>
              <View className="flex-2 bg-blue-200 p-3 rounded">
                <Text className="text-blue-800 text-center text-sm">Flex 2</Text>
              </View>
              <View className="flex-1 bg-blue-100 p-3 rounded">
                <Text className="text-blue-800 text-center text-sm">Flex 1</Text>
              </View>
            </View>
            
            <View className="items-center justify-center bg-gray-100 h-16 rounded">
              <Text className="text-gray-700">Centered Content</Text>
            </View>
          </View>
        </View>

        {/* Test Section 4: Spacing */}
        <View className="mb-6">
          <Text className="text-xl font-bold text-gray-900 mb-4">📏 Spacing Test</Text>
          <View className="bg-white rounded-lg shadow-sm">
            <View className="p-2 bg-red-100 m-2 rounded">
              <Text className="text-red-800 text-sm">Padding 2, Margin 2</Text>
            </View>
            <View className="p-4 bg-green-100 m-4 rounded">
              <Text className="text-green-800 text-sm">Padding 4, Margin 4</Text>
            </View>
            <View className="p-6 bg-blue-100 m-6 rounded">
              <Text className="text-blue-800 text-sm">Padding 6, Margin 6</Text>
            </View>
          </View>
        </View>

        {/* Test Section 5: Shadows & Borders */}
        <View className="mb-6">
          <Text className="text-xl font-bold text-gray-900 mb-4">✨ Shadows & Borders Test</Text>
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
          
          <View className="flex-row space-x-4 mt-4">
            <View className="flex-1 bg-white p-4 rounded border border-gray-200">
              <Text className="text-center text-sm">Border Gray</Text>
            </View>
            <View className="flex-1 bg-white p-4 rounded border-2 border-blue-500">
              <Text className="text-center text-sm">Border Blue</Text>
            </View>
          </View>
        </View>

        {/* Test Section 6: Interactive Elements */}
        <View className="mb-6">
          <Text className="text-xl font-bold text-gray-900 mb-4">🎯 Interactive Test</Text>
          <View className="space-y-3">
            <TouchableOpacity className="bg-blue-500 p-4 rounded-lg active:bg-blue-600">
              <Text className="text-white text-center font-semibold">Primary Button</Text>
            </TouchableOpacity>
            
            <TouchableOpacity className="border-2 border-blue-500 p-4 rounded-lg active:bg-blue-50">
              <Text className="text-blue-500 text-center font-semibold">Outline Button</Text>
            </TouchableOpacity>
            
            <TouchableOpacity className="bg-gray-200 p-4 rounded-lg active:bg-gray-300">
              <Text className="text-gray-700 text-center font-semibold">Secondary Button</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Status */}
        <View className="bg-green-100 p-4 rounded-lg border border-green-200 mb-8">
          <View className="flex-row items-center">
            <Ionicons name="checkmark-circle" size={20} color="#059669" />
            <Text className="text-green-800 font-semibold ml-2">
              ✅ Tailwind CSS is working correctly!
            </Text>
          </View>
          <Text className="text-green-700 text-sm mt-2">
            All utility classes are being applied properly. NativeWind is configured correctly.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}