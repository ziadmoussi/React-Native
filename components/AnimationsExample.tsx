import React, { useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const { width } = Dimensions.get('window');

const AnimationsExample = () => {
  // Existing values
  const zoomAnim = useRef(new Animated.Value(1)).current;
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;

  // New values
  const seqScale = useRef(new Animated.Value(1)).current;
  const seqRotate = useRef(new Animated.Value(0)).current;
  
  const parScale = useRef(new Animated.Value(1)).current;
  const parOpacity = useRef(new Animated.Value(1)).current;

  const stagAnims = [
    useRef(new Animated.Value(0)).current,
    useRef(new Animated.Value(0)).current,
    useRef(new Animated.Value(0)).current,
  ];

  const shakeAnim = useRef(new Animated.Value(0)).current;

  // Existing functions... (kept for context in file, but I'll only show new ones if needed)
  const handleZoomIn = () => Animated.spring(zoomAnim, { toValue: 1.5, useNativeDriver: true }).start();
  const handleZoomOut = () => Animated.spring(zoomAnim, { toValue: 0.5, useNativeDriver: true }).start();
  const resetZoom = () => Animated.spring(zoomAnim, { toValue: 1, useNativeDriver: true }).start();
  const handleFade = () => {
    Animated.sequence([
      Animated.timing(fadeAnim, { toValue: 0, duration: 500, useNativeDriver: true }),
      Animated.timing(fadeAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
    ]).start();
  };
  const handleRotate = () => {
    Animated.timing(rotateAnim, { toValue: 1, duration: 1000, useNativeDriver: true }).start(() => rotateAnim.setValue(0));
  };
  const handleSlide = () => {
    Animated.sequence([
      Animated.timing(slideAnim, { toValue: 100, duration: 500, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, friction: 4, useNativeDriver: true }),
    ]).start();
  };

  // New Animation Functions
  const handleSequence = () => {
    Animated.sequence([
      Animated.timing(seqScale, { toValue: 1.5, duration: 500, useNativeDriver: true }),
      Animated.timing(seqRotate, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.timing(seqScale, { toValue: 1, duration: 500, useNativeDriver: true }),
    ]).start(() => seqRotate.setValue(0));
  };

  const handleParallel = () => {
    Animated.parallel([
      Animated.spring(parScale, { toValue: 1.5, useNativeDriver: true }),
      Animated.timing(parOpacity, { toValue: 0.2, duration: 800, useNativeDriver: true }),
    ]).start(() => {
      Animated.parallel([
        Animated.spring(parScale, { toValue: 1, useNativeDriver: true }),
        Animated.timing(parOpacity, { toValue: 1, duration: 800, useNativeDriver: true }),
      ]).start();
    });
  };

  const handleStagger = () => {
    stagAnims.forEach(anim => anim.setValue(0));
    Animated.stagger(200, stagAnims.map(anim => 
      Animated.spring(anim, { toValue: 1, friction: 3, useNativeDriver: true })
    )).start();
  };

  const handleShake = () => {
    Animated.sequence([
      Animated.timing(shakeAnim, { toValue: 10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 0, duration: 50, useNativeDriver: true }),
    ]).start();
  };

  const rotation = rotateAnim.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });
  const seqRotation = seqRotate.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>React Native Animations</Text>

      {/* 1. ZOOM BOX */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>1. Zoom In & Out</Text>
        <View style={styles.animationArea}>
          <Animated.View style={[styles.box, { transform: [{ scale: zoomAnim }], backgroundColor: '#FF5722' }]}>
            <Icon name="magnify" size={40} color="#fff" />
          </Animated.View>
        </View>
        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.animButton} onPress={handleZoomIn}><Text style={styles.buttonText}>Zoom In</Text></TouchableOpacity>
          <TouchableOpacity style={styles.animButton} onPress={handleZoomOut}><Text style={styles.buttonText}>Zoom Out</Text></TouchableOpacity>
          <TouchableOpacity style={[styles.animButton, styles.resetBtn]} onPress={resetZoom}><Text style={styles.buttonText}>Reset</Text></TouchableOpacity>
        </View>
      </View>

      {/* 2. FADE BOX */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>2. Fade Animation</Text>
        <View style={styles.animationArea}>
          <Animated.View style={[styles.box, { opacity: fadeAnim, backgroundColor: '#4CAF50' }]}>
            <Icon name="eye-off" size={40} color="#fff" />
          </Animated.View>
        </View>
        <TouchableOpacity style={styles.fullButton} onPress={handleFade}><Text style={styles.buttonText}>Lancer le Fade</Text></TouchableOpacity>
      </View>

      {/* 3. ROTATE BOX */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>3. Rotation Animation</Text>
        <View style={styles.animationArea}>
          <Animated.View style={[styles.box, { transform: [{ rotate: rotation }], backgroundColor: '#2196F3' }]}>
            <Icon name="autorenew" size={40} color="#fff" />
          </Animated.View>
        </View>
        <TouchableOpacity style={styles.fullButton} onPress={handleRotate}><Text style={styles.buttonText}>Lancer la Rotation</Text></TouchableOpacity>
      </View>

      {/* 4. SLIDE BOX */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>4. Slide & Bounce</Text>
        <View style={styles.animationArea}>
          <Animated.View style={[styles.box, { transform: [{ translateX: slideAnim }], backgroundColor: '#9C27B0' }]}>
            <Icon name="arrow-right-bold" size={40} color="#fff" />
          </Animated.View>
        </View>
        <TouchableOpacity style={styles.fullButton} onPress={handleSlide}><Text style={styles.buttonText}>Lancer le Slide</Text></TouchableOpacity>
      </View>

      {/* 5. SEQUENCE BOX */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>5. Sequence (Zoom -> Rotate -> Back)</Text>
        <View style={styles.animationArea}>
          <Animated.View style={[styles.box, { transform: [{ scale: seqScale }, { rotate: seqRotation }], backgroundColor: '#FFC107' }]}>
            <Icon name="playlist-play" size={40} color="#fff" />
          </Animated.View>
        </View>
        <TouchableOpacity style={styles.fullButton} onPress={handleSequence}><Text style={styles.buttonText}>Lancer la Séquence</Text></TouchableOpacity>
      </View>

      {/* 6. PARALLEL BOX */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>6. Parallel (Fade + Scale)</Text>
        <View style={styles.animationArea}>
          <Animated.View style={[styles.box, { opacity: parOpacity, transform: [{ scale: parScale }], backgroundColor: '#E91E63' }]}>
            <Icon name="layers" size={40} color="#fff" />
          </Animated.View>
        </View>
        <TouchableOpacity style={styles.fullButton} onPress={handleParallel}><Text style={styles.buttonText}>Lancer en Parallèle</Text></TouchableOpacity>
      </View>

      {/* 7. STAGGER BOX */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>7. Stagger (Effet Cascade)</Text>
        <View style={[styles.animationArea, { flexDirection: 'row', justifyContent: 'space-around' }]}>
          {stagAnims.map((anim, i) => (
            <Animated.View key={i} style={[styles.smallBox, { transform: [{ scale: anim }], opacity: anim }]}>
              <Text style={{ color: '#fff', fontWeight: 'bold' }}>{i + 1}</Text>
            </Animated.View>
          ))}
        </View>
        <TouchableOpacity style={styles.fullButton} onPress={handleStagger}><Text style={styles.buttonText}>Lancer le Stagger</Text></TouchableOpacity>
      </View>

      {/* 8. SHAKE BOX */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>8. Shake Animation (Erreur)</Text>
        <View style={styles.animationArea}>
          <Animated.View style={[styles.box, { transform: [{ translateX: shakeAnim }], backgroundColor: '#f44336' }]}>
            <Icon name="alert-circle" size={40} color="#fff" />
          </Animated.View>
        </View>
        <TouchableOpacity style={styles.fullButton} onPress={handleShake}><Text style={styles.buttonText}>Lancer le Shake</Text></TouchableOpacity>
      </View>

    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  header: {
    fontSize: 26,
    fontWeight: '800',
    color: '#333',
    textAlign: 'center',
    marginBottom: 30,
  },
  section: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    marginBottom: 25,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#444',
    marginBottom: 15,
  },
  animationArea: {
    height: 150,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fafafa',
    borderRadius: 15,
    marginBottom: 15,
  },
  box: {
    width: 80,
    height: 80,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  smallBox: {
    width: 50,
    height: 50,
    borderRadius: 15,
    backgroundColor: '#00BCD4',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  animButton: {
    flex: 0.3,
    backgroundColor: '#333',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  resetBtn: {
    backgroundColor: '#999',
  },
  fullButton: {
    backgroundColor: '#333',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
});

export default AnimationsExample;
