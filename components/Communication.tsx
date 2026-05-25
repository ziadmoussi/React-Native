import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Linking,
  Alert,
  ScrollView,
  TextInput,
  Modal,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

type ActionType = 'call' | 'sms' | 'email' | null;

const Communication = () => {
  const [activeAction, setActiveAction] = useState<ActionType>(null);
  const [inputValue, setInputValue] = useState('');
  const [message, setMessage] = useState('Bonjour, je vous contacte depuis mon application React Native !');

  const openActionInput = (type: ActionType) => {
    setActiveAction(type);
    setInputValue(''); // Reset input when opening
  };

  const handleConfirm = () => {
    if (!inputValue) {
      Alert.alert('Erreur', 'Veuillez remplir le champ requis.');
      return;
    }

    try {
      if (activeAction === 'call') {
        Linking.openURL(`tel:${inputValue}`);
      } else if (activeAction === 'sms') {
        Linking.openURL(`sms:${inputValue}?body=${encodeURIComponent(message)}`);
      } else if (activeAction === 'email') {
        const subject = 'Contact depuis App';
        Linking.openURL(`mailto:${inputValue}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`);
      }
      setActiveAction(null); // Close modal after action
    } catch (error) {
      Alert.alert('Erreur', 'Impossible d\'ouvrir l\'application correspondante.');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Communication</Text>
      
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Choisissez une action</Text>
        
        <TouchableOpacity 
          style={[styles.button, styles.callButton]} 
          onPress={() => openActionInput('call')}
        >
          <View style={styles.iconCircle}>
            <Icon name="phone" size={30} color="#4CAF50" />
          </View>
          <View style={styles.buttonTextContainer}>
            <Text style={styles.buttonTitle}>Appel Téléphonique</Text>
            <Text style={styles.buttonSub}>Entrer le numéro après clic</Text>
          </View>
          <Icon name="chevron-right" size={24} color="#ccc" />
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.button, styles.smsButton]} 
          onPress={() => openActionInput('sms')}
        >
          <View style={styles.iconCircle}>
            <Icon name="message-text" size={30} color="#2196F3" />
          </View>
          <View style={styles.buttonTextContainer}>
            <Text style={styles.buttonTitle}>Envoyer un SMS</Text>
            <Text style={styles.buttonSub}>Entrer le numéro après clic</Text>
          </View>
          <Icon name="chevron-right" size={24} color="#ccc" />
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.button, styles.emailButton]} 
          onPress={() => openActionInput('email')}
        >
          <View style={styles.iconCircle}>
            <Icon name="email" size={30} color="#F44336" />
          </View>
          <View style={styles.buttonTextContainer}>
            <Text style={styles.buttonTitle}>Envoyer un Email</Text>
            <Text style={styles.buttonSub}>Entrer l'adresse après clic</Text>
          </View>
          <Icon name="chevron-right" size={24} color="#ccc" />
        </TouchableOpacity>
      </View>

      {/* MODAL POUR LA SAISIE */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={activeAction !== null}
        onRequestClose={() => setActiveAction(null)}
      >
        <View style={styles.modalOverlay}>
          <KeyboardAvoidingView 
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.modalContent}
          >
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {activeAction === 'call' && 'Passer un Appel'}
                {activeAction === 'sms' && 'Envoyer un SMS'}
                {activeAction === 'email' && 'Envoyer un Email'}
              </Text>
              <TouchableOpacity onPress={() => setActiveAction(null)}>
                <Icon name="close" size={24} color="#666" />
              </TouchableOpacity>
            </View>

            <View style={styles.modalBody}>
              <View style={styles.inputWrapper}>
                <Icon 
                  name={activeAction === 'email' ? 'email-outline' : 'phone-outline'} 
                  size={20} 
                  color="#666" 
                  style={styles.inputIcon} 
                />
                <TextInput
                  style={styles.input}
                  placeholder={activeAction === 'email' ? 'Adresse Email' : 'Numéro de téléphone'}
                  keyboardType={activeAction === 'email' ? 'email-address' : 'phone-pad'}
                  autoFocus={true}
                  value={inputValue}
                  onChangeText={setInputValue}
                />
              </View>

              {(activeAction === 'sms' || activeAction === 'email') && (
                <View style={[styles.inputWrapper, { height: 100, alignItems: 'flex-start', paddingTop: 10 }]}>
                  <Icon name="message-outline" size={20} color="#666" style={styles.inputIcon} />
                  <TextInput
                    style={[styles.input, { height: 80 }]}
                    placeholder="Votre message"
                    multiline
                    value={message}
                    onChangeText={setMessage}
                  />
                </View>
              )}

              <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
                <Text style={styles.confirmButtonText}>Valider et Continuer</Text>
                <Icon name="check" size={20} color="#fff" style={{ marginLeft: 10 }} />
              </TouchableOpacity>
            </View>
          </KeyboardAvoidingView>
        </View>
      </Modal>

      <View style={styles.infoBox}>
        <Icon name="information-outline" size={20} color="#666" />
        <Text style={styles.infoText}>
          Ces actions ouvriront les applications natives de votre téléphone.
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#f0f2f5',
  },
  header: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1a1a1a',
    marginBottom: 25,
    textAlign: 'center',
  },
  inputCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 15,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    marginBottom: 20,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#eee',
    marginBottom: 12,
    paddingHorizontal: 15,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    height: 50,
    color: '#333',
    fontSize: 15,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 15,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#444',
    marginBottom: 15,
    marginLeft: 5,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 15,
    marginBottom: 12,
    backgroundColor: '#f8f9fa',
    borderWidth: 1,
    borderColor: '#eee',
  },
  callButton: {
    borderLeftWidth: 5,
    borderLeftColor: '#4CAF50',
  },
  smsButton: {
    borderLeftWidth: 5,
    borderLeftColor: '#2196F3',
  },
  emailButton: {
    borderLeftWidth: 5,
    borderLeftColor: '#F44336',
  },
  iconCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
  },
  buttonTextContainer: {
    flex: 1,
    marginLeft: 15,
  },
  buttonTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
  },
  buttonSub: {
    fontSize: 13,
    color: '#777',
    marginTop: 2,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 25,
    minHeight: 350,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1a1a1a',
  },
  modalBody: {
    marginTop: 10,
  },
  confirmButton: {
    backgroundColor: '#333',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 18,
    borderRadius: 15,
    marginTop: 20,
    elevation: 3,
  },
  confirmButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 30,
    padding: 15,
    backgroundColor: '#e3f2fd',
    borderRadius: 12,
  },
  infoText: {
    flex: 1,
    marginLeft: 10,
    fontSize: 13,
    color: '#555',
    lineHeight: 18,
  },
});

export default Communication;
