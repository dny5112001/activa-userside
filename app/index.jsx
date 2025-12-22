import { Button, StyleSheet, Text, View } from "react-native";
import React from "react";
import { useRouter } from "expo-router";

const index = () => {
  const router = useRouter();
  return (
    <View className="flex-1">
      <Text className="text-[20px] font-bold text-blue-500">landing</Text>
    </View>
  );
};

export default index;

const styles = StyleSheet.create({});
