/**
 * EXPO WRAPPER CODE
 * 
 * Copy this content into your Expo project's App.js file to run this 
 * web application as a native iOS/Android app.
 * 
 * Prerequisites:
 * 1. npx create-expo-app my-dog-app
 * 2. cd my-dog-app
 * 3. npm install react-native-webview expo-status-bar
 */

import React from 'react';
import { StyleSheet, SafeAreaView, Platform, StatusBar as RNStatusBar } from 'react-native';
import { WebView } from 'react-native-webview';
import { StatusBar } from 'expo-status-bar';

// Replace this with the URL where you deployed your web app (e.g., Vercel, Netlify)
const WEB_APP_URL = 'YOUR_DEPLOYED_WEB_APP_URL_HERE';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" backgroundColor="#102216" />
      <WebView 
        source={{ uri: WEB_APP_URL }} 
        style={styles.webview}
        // Enable mobile-specific features
        javaScriptEnabled={true}
        domStorageEnabled={true}
        startInLoadingState={true}
        scalesPageToFit={true}
        allowsBackForwardNavigationGestures={true}
        // Remove white flash on load
        backgroundColor="#102216"
        // Handle mixed content if needed
        mixedContentMode="compatibility"
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#102216', // Match app background
    paddingTop: Platform.OS === 'android' ? RNStatusBar.currentHeight : 0,
  },
  webview: {
    flex: 1,
    backgroundColor: '#102216',
  },
});