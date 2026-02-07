import React from 'react';
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />

      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <ImageBackground
          source={{
            uri: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200',
          }}
          style={styles.topSection}
          resizeMode="cover"
        >
          <View style={styles.overlay} />

          <View style={styles.topContent}>
            <Text style={styles.appName}>REHomes</Text>
            <Text style={styles.title}>
              Discover Elite{'\n'}Dream Homes
            </Text>
          </View>
        </ImageBackground>

        {/* Bottom section with buttons */}
        <View style={styles.bottomSection}>
          {/* Primary Buttons */}
          <View style={styles.primaryButtons}>
            <TouchableOpacity style={styles.loginBtn} 
              onPress={() => navigation.navigate('Login')}
            >
              <Text style={styles.loginText}>Login</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.signupBtn} 
              onPress={() => navigation.navigate('Signup')}
            >
              <Text style={styles.signupText}>Sign Up</Text>
            </TouchableOpacity>
          </View>

          {/* Divider */}
          <Text style={styles.dividerText}>or sign in with</Text>

          {/* Social Buttons */}
          <View style={styles.socialButtons}>
            <TouchableOpacity style={styles.socialBtn}>
              <Text style={styles.socialText}>Continue with Google</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.socialBtn}>
              <Text style={styles.socialText}>Continue with Facebook</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  topSection: {
    height: 350, 
    justifyContent: 'center',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  topContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  appName: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  title: {
    color: '#fff',
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  bottomSection: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 30,
    backgroundColor: '#111',
  },
  primaryButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  loginBtn: {
    flex: 1,
    marginRight: 10,
    backgroundColor: '#fff',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  signupBtn: {
    flex: 1,
    marginLeft: 10,
    backgroundColor: '#1E90FF',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  loginText: {
    color: '#000',
    fontWeight: 'bold',
  },
  signupText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  dividerText: {
    color: '#fff',
    textAlign: 'center',
    marginBottom: 20,
  },
  socialButtons: {
    gap: 10,
  },
  socialBtn: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  socialText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
