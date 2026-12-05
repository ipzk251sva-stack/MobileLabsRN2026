import { useCallback, useEffect, useMemo, useState } from "react";
import { Redirect } from "expo-router";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { useAuth } from "../context/AuthContext";

export default function Index() {
  const { user, loading } = useAuth();
  if (loading) return <View style={styles.loading}><ActivityIndicator size="large" color="#3157c8" /></View>;
  return <Redirect href={user ? "/(app)" : "/(auth)/login"} />;
}

const styles = StyleSheet.create({ loading: { flex: 1, alignItems: "center", justifyContent: "center" } });
