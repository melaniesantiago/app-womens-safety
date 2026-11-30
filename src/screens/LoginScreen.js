import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

export default function LoginScreen({ onLogin, onNavigateToRegister }) {
  // 'welcome' = pantalla inicial con los 2 botones | 'login' = formulario de inicio de sesión
  const [step, setStep] = useState('welcome');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [lockSeconds, setLockSeconds] = useState(0);

  useEffect(() => {
    if (lockSeconds <= 0) return;
    const timer = setInterval(() => {
      setLockSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [lockSeconds]);

  const registerFailedAttempt = () => {
    const next = failedAttempts + 1;
    setFailedAttempts(next);
    if (next >= 3) {
      setLockSeconds(30);
      setFailedAttempts(0);
      Alert.alert(
        'Acceso bloqueado temporalmente',
        'Has superado el límite de intentos. Espera 30 segundos para volver a intentar.'
      );
    } else {
      Alert.alert(
        'Datos incorrectos',
        `Correo o contraseña incorrectos. Intento ${next} de 3.`
      );
    }
  };

  const handleLoginPress = () => {
    if (lockSeconds > 0) {
      Alert.alert('Espera un momento', `Podrás intentar nuevamente en ${lockSeconds} segundos.`);
      return;
    }

    if (!email.trim() || !email.includes('@') || password.length < 8) {
      registerFailedAttempt();
      return;
    }

    setFailedAttempts(0);
    if (onLogin) {
      onLogin({ email: email.trim().toLowerCase() });
    }
  };

  // =========================================================
  // VISTA 1: PORTADA DE BIENVENIDA (Iniciar sesión / Crear cuenta)
  // =========================================================
  if (step === 'welcome') {
    return (
      <View style={styles.welcomeRoot}>
        <SafeAreaView style={styles.welcomeSafe}>
          {/* Parte superior con identidad de la app */}
          <View style={styles.welcomeTop}>
            <View style={styles.welcomeLogoCircle}>
              <MaterialCommunityIcons name="watch-variant" size={44} color="#521841" />
              <View style={styles.welcomeShield}>
                <Ionicons name="shield-checkmark" size={18} color="#FFFFFF" />
              </View>
            </View>

            <Text style={styles.welcomeTitle}>Tu seguridad,{'\n'}siempre contigo</Text>
            <Text style={styles.welcomeSubtitle}>
              Conecta tu pulsera inteligente, comparte tu ubicación en tiempo real y mantén cerca a tu red de confianza.
            </Text>
          </View>

          {/* Parte inferior con las 2 opciones claras */}
          <View style={styles.welcomeBottom}>
            <Pressable
              style={({ pressed }) => [
                styles.welcomePrimaryBtn,
                pressed && { opacity: 0.88 },
              ]}
              onPress={() => setStep('login')}
            >
              <Text style={styles.welcomePrimaryText}>Iniciar sesión</Text>
              <Ionicons name="arrow-forward" size={20} color="#521841" style={{ marginLeft: 8 }} />
            </Pressable>

            <Pressable
              style={({ pressed }) => [
                styles.welcomeSecondaryBtn,
                pressed && { backgroundColor: 'rgba(255,255,255,0.16)' },
              ]}
              onPress={() => {
                if (typeof onNavigateToRegister === 'function') {
                  onNavigateToRegister();
                }
              }}
            >
              <Text style={styles.welcomeSecondaryText}>Crear cuenta</Text>
            </Pressable>
          </View>
        </SafeAreaView>
      </View>
    );
  }

  // =========================================================
  // VISTA 2: FORMULARIO DE INICIAR SESIÓN
  // =========================================================
  return (
    <View style={styles.root}>
      {/* Cabecera curva guinda */}
      <View style={styles.topHeaderBanner}>
        <SafeAreaView edges={['top']} style={styles.bannerInner}>
          <Pressable
            onPress={() => setStep('welcome')}
            style={styles.backBtn}
            hitSlop={12}
          >
            <Ionicons name="chevron-back" size={22} color="#FFFFFF" />
            <Text style={styles.backBtnText}>Inicio</Text>
          </Pressable>

          <View style={styles.logoBadge}>
            <MaterialCommunityIcons name="watch-variant" size={30} color="#521841" />
            <View style={styles.miniShield}>
              <Ionicons name="shield-checkmark" size={13} color="#FFFFFF" />
            </View>
          </View>
          <Text style={styles.headerTitle}>Bienvenida de nuevo</Text>
          <Text style={styles.headerSubtitle}>
            Ingresa tus datos para acceder a tu cuenta
          </Text>
        </SafeAreaView>
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.formScroll}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="always"
        >
          <View style={styles.card}>
            <Text style={styles.cardHeading}>Iniciar sesión</Text>

            <Text style={styles.label}>Correo electrónico</Text>
            <View style={styles.inputWrapper}>
              <Ionicons name="mail-outline" size={19} color="#521841" style={styles.icon} />
              <TextInput
                style={styles.input}
                placeholder="tu.correo@ejemplo.com"
                placeholderTextColor="#94A3B8"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                value={email}
                onChangeText={setEmail}
              />
            </View>

            <Text style={styles.label}>Contraseña</Text>
            <View style={styles.inputWrapper}>
              <Ionicons name="lock-closed-outline" size={19} color="#521841" style={styles.icon} />
              <TextInput
                style={styles.input}
                placeholder="••••••••"
                placeholderTextColor="#94A3B8"
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                autoCorrect={false}
                value={password}
                onChangeText={setPassword}
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Ionicons
                  name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                  size={20}
                  color="#64748B"
                />
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={[styles.primaryBtn, lockSeconds > 0 && { opacity: 0.6 }]}
              activeOpacity={0.88}
              onPress={handleLoginPress}
              disabled={lockSeconds > 0}
            >
              <Text style={styles.primaryBtnText}>
                {lockSeconds > 0 ? `Bloqueado (${lockSeconds}s)` : 'Entrar'}
              </Text>
              {lockSeconds === 0 && (
                <Ionicons name="arrow-forward" size={19} color="#FFFFFF" style={{ marginLeft: 8 }} />
              )}
            </TouchableOpacity>

            <Pressable
              style={styles.switchPromptRow}
              hitSlop={14}
              onPress={() => {
                if (typeof onNavigateToRegister === 'function') {
                  onNavigateToRegister();
                }
              }}
            >
              <Text style={styles.switchPromptText}>¿Aún no tienes cuenta? </Text>
              <Text style={styles.switchPromptLink}>Créala aquí</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  // Estilos de la Portada Inicial
  welcomeRoot: {
    flex: 1,
    backgroundColor: '#521841',
  },
  welcomeSafe: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 28,
    paddingVertical: 32,
  },
  welcomeTop: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  welcomeLogoCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 26,
    elevation: 6,
  },
  welcomeShield: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#0D7A68',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  welcomeTitle: {
    fontSize: 30,
    fontWeight: '900',
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: 36,
    marginBottom: 14,
  },
  welcomeSubtitle: {
    fontSize: 14,
    color: '#F3E8F0',
    textAlign: 'center',
    lineHeight: 21,
    paddingHorizontal: 8,
  },
  welcomeBottom: {
    gap: 14,
    paddingBottom: 10,
  },
  welcomePrimaryBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    paddingVertical: 16,
    elevation: 3,
  },
  welcomePrimaryText: {
    color: '#521841',
    fontSize: 16,
    fontWeight: '900',
  },
  welcomeSecondaryBtn: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
    borderRadius: 18,
    paddingVertical: 15,
  },
  welcomeSecondaryText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },

  // Estilos del Formulario de Login
  root: { flex: 1, backgroundColor: '#F9F8F6' },
  topHeaderBanner: {
    backgroundColor: '#521841',
    borderBottomLeftRadius: 34,
    borderBottomRightRadius: 34,
    paddingHorizontal: 24,
    paddingBottom: 28,
    paddingTop: 10,
  },
  bannerInner: { alignItems: 'center' },
  backBtn: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  backBtnText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700', marginLeft: 2 },
  logoBadge: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    elevation: 4,
  },
  miniShield: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#0D7A68',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  headerTitle: { fontSize: 23, fontWeight: '900', color: '#FFFFFF', textAlign: 'center' },
  headerSubtitle: { fontSize: 13, color: '#F3E8F0', textAlign: 'center', marginTop: 4 },
  formScroll: { paddingHorizontal: 20, paddingTop: 24, paddingBottom: 36 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 26,
    padding: 22,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    elevation: 2,
  },
  cardHeading: { fontSize: 19, fontWeight: '800', color: '#0F172A', marginBottom: 18, textAlign: 'center' },
  label: { fontSize: 12, fontWeight: '700', color: '#380E2B', marginBottom: 6, marginLeft: 2 },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 50,
    marginBottom: 16,
  },
  icon: { marginRight: 10 },
  input: { flex: 1, fontSize: 14, fontWeight: '600', color: '#0F172A' },
  primaryBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#521841',
    borderRadius: 16,
    paddingVertical: 15,
    marginTop: 6,
    elevation: 2,
  },
  primaryBtnText: { color: '#FFFFFF', fontSize: 15, fontWeight: '800' },
  switchPromptRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 20 },
  switchPromptText: { fontSize: 13, color: '#64748B', fontWeight: '500' },
  switchPromptLink: { fontSize: 13, color: '#521841', fontWeight: '800' },
});