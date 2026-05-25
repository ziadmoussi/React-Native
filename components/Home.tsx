import React, { useState } from 'react';
import { Text, View, StyleSheet, TouchableOpacity, SafeAreaView, StatusBar, ScrollView } from 'react-native';

function Home({ navigation }: { navigation: any }) {

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 30 }}>
        <View style={styles.header}>
          <Text style={styles.title}>Dashboard</Text>
          <Text style={styles.subtitle}>Bienvenue dans votre application</Text>
        </View>

        <View style={styles.menuGrid}>
          
          <TouchableOpacity 
            style={[styles.card, { borderLeftColor: '#4CAF50' }]} 
            onPress={() => navigation.navigate('calculs')}
            activeOpacity={0.7}
          >
            <View style={styles.iconContainer}>
              <Text style={styles.emoji}>🧮</Text>
            </View>
            <View>
              <Text style={styles.cardTitle}>Calculs</Text>
              <Text style={styles.cardSub}>Outils de mathématiques</Text>
            </View>
          </TouchableOpacity>

          {/* SECTION MISE À JOUR : Icône cohérente avec le formulaire de Login */}
          <TouchableOpacity 
            style={[styles.card, { borderLeftColor: '#2196F3' }]} 
            onPress={() => navigation.navigate('ui1')}
            activeOpacity={0.7}
          >
            <View style={styles.iconContainer}>
              <Text style={styles.emoji}>🔐</Text> 
            </View>
            <View>
              <Text style={styles.cardTitle}>Connexion</Text>
              <Text style={styles.cardSub}>Accéder à votre compte</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.card, { borderLeftColor: '#FF9800' }]} 
            onPress={() => navigation.navigate('list')}
            activeOpacity={0.7}
          >
            <View style={styles.iconContainer}>
              <Text style={styles.emoji}>📋</Text>
            </View>
            <View>
              <Text style={styles.cardTitle}>Liste</Text>
              <Text style={styles.cardSub}>Gestion des données</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.card, { borderLeftColor: '#E91E63' }]} 
            onPress={() => navigation.navigate('media')}
            activeOpacity={0.7}
          >
            <View style={styles.iconContainer}>
              <Text style={styles.emoji}>🖼️</Text>
            </View>
            <View>
              <Text style={styles.cardTitle}>Images</Text>
              <Text style={styles.cardSub}>Galerie multimédia</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.card, { borderLeftColor: '#00BCD4' }]} 
            onPress={() => navigation.navigate('weather')}
            activeOpacity={0.7}
          >
            <View style={styles.iconContainer}>
              <Text style={styles.emoji}>🌤️</Text>
            </View>
            <View>
              <Text style={styles.cardTitle}>Météo</Text>
              <Text style={styles.cardSub}>Consulter la météo</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.card, { borderLeftColor: '#673AB7' }]} 
            onPress={() => navigation.navigate('capture')}
            activeOpacity={0.7}
          >
            <View style={styles.iconContainer}>
              <Text style={styles.emoji}>📸</Text>
            </View>
            <View>
              <Text style={styles.cardTitle}>Capture</Text>
              <Text style={styles.cardSub}>Prendre photo/vidéo</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.card, { borderLeftColor: '#009688' }]} 
            onPress={() => navigation.navigate('comm')}
            activeOpacity={0.7}
          >
            <View style={styles.iconContainer}>
              <Text style={styles.emoji}>💬</Text>
            </View>
            <View>
              <Text style={styles.cardTitle}>Contact</Text>
              <Text style={styles.cardSub}>Appel, SMS, Email</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.card, { borderLeftColor: '#FFC107' }]} 
            onPress={() => navigation.navigate('animations')}
            activeOpacity={0.7}
          >
            <View style={styles.iconContainer}>
              <Text style={styles.emoji}>✨</Text>
            </View>
            <View>
              <Text style={styles.cardTitle}>Animations</Text>
              <Text style={styles.cardSub}>Zoom, Fade, Rotation</Text>
            </View>
          </TouchableOpacity>
          
        </View>
      </ScrollView>

    </SafeAreaView>
  );
}

export default Home;

const styles = StyleSheet.create({
  // container: {
  //   alignItems: 'center',
  //   marginTop: 40,
  // },
  // txt: {
  //   fontSize: 25,
  //   color: 'blue',
  //   marginBottom: 10,
  // },
  // view: {
  //   margin: 5,
  //   width: '60%',
  // },

  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    paddingHorizontal: 25,
    paddingTop: 40,
    paddingBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1A1A1A',
  },
  subtitle: {
    fontSize: 16,
    color: '#7A7A7A',
    marginTop: 5,
  },
  menuGrid: {
    paddingHorizontal: 20,
    marginTop: 10,
  },
  card: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderRadius: 20,
    marginVertical: 10,
    borderLeftWidth: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },
  iconContainer: {
    width: 50,
    height: 50,
    backgroundColor: '#F0F0F0',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 20,
  },
  emoji: {
    fontSize: 24,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
  },
  cardSub: {
    fontSize: 14,
    color: '#999',
    marginTop: 2,
  },
  container1: {
    margin: 10,
  },
});