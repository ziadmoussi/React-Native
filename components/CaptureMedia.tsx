import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  Alert,
  Dimensions,
  ScrollView,
  PermissionsAndroid,
  Platform,
} from 'react-native';
import { launchCamera, PhotoQuality, Asset } from 'react-native-image-picker';
import Video from 'react-native-video';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const { width } = Dimensions.get('window');

const CaptureMedia = () => {
  const [media, setMedia] = useState<Asset | null>(null);

  const requestPermissions = async (type: 'photo' | 'video') => {
    if (Platform.OS === 'android') {
      try {
        const grants = await PermissionsAndroid.requestMultiple([
          PermissionsAndroid.PERMISSIONS.CAMERA,
          PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
        ]);

        if (
          grants['android.permission.CAMERA'] === PermissionsAndroid.RESULTS.GRANTED &&
          (type === 'photo' || grants['android.permission.RECORD_AUDIO'] === PermissionsAndroid.RESULTS.GRANTED)
        ) {
          return true;
        } else {
          Alert.alert('Permission Denied', 'You need to grant camera and audio permissions to use this feature.');
          return false;
        }
      } catch (err) {
        console.warn(err);
        return false;
      }
    }
    return true;
  };

  const takePhoto = async () => {
    const hasPermission = await requestPermissions('photo');
    if (!hasPermission) return;

    launchCamera(
      {
        mediaType: 'photo',
        quality: 1,
        saveToPhotos: true,
      },
      (response) => {
        if (response.didCancel) {
          console.log('User cancelled image picker');
        } else if (response.errorCode) {
          Alert.alert('Error', response.errorMessage || 'An error occurred');
        } else if (response.assets && response.assets.length > 0) {
          setMedia(response.assets[0]);
        }
      }
    );
  };

  const recordVideo = async () => {
    const hasPermission = await requestPermissions('video');
    if (!hasPermission) return;

    launchCamera(
      {
        mediaType: 'video',
        videoQuality: 'high',
        durationLimit: 30, // seconds
        saveToPhotos: true,
      },
      (response) => {
        if (response.didCancel) {
          console.log('User cancelled video recording');
        } else if (response.errorCode) {
          Alert.alert('Error', response.errorMessage || 'An error occurred');
        } else if (response.assets && response.assets.length > 0) {
          setMedia(response.assets[0]);
        }
      }
    );
  };

  const deleteMedia = () => {
    setMedia(null);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Capture Media</Text>
      
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={[styles.button, styles.photoButton]} onPress={takePhoto}>
          <Icon name="camera" size={30} color="#fff" />
          <Text style={styles.buttonText}>Take Photo</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, styles.videoButton]} onPress={recordVideo}>
          <Icon name="video" size={30} color="#fff" />
          <Text style={styles.buttonText}>Record Video</Text>
        </TouchableOpacity>
      </View>

      {media ? (
        <View style={styles.previewContainer}>
          <View style={styles.previewHeader}>
            <Text style={styles.previewTitle}>
              {media.type?.includes('video') ? 'Video Preview' : 'Photo Preview'}
            </Text>
            <TouchableOpacity onPress={deleteMedia} style={styles.deleteButton}>
              <Icon name="delete-outline" size={24} color="#ff4d4d" />
            </TouchableOpacity>
          </View>

          {media.type?.includes('video') ? (
            <Video
              source={{ uri: media.uri }}
              style={styles.mediaPreview}
              controls={true}
              resizeMode="contain"
            />
          ) : (
            <Image
              source={{ uri: media.uri }}
              style={styles.mediaPreview}
              resizeMode="contain"
            />
          )}
          
          <TouchableOpacity 
            style={styles.retakeButton} 
            onPress={media.type?.includes('video') ? recordVideo : takePhoto}
          >
            <Icon name="refresh" size={20} color="#fff" />
            <Text style={styles.retakeText}>Retake</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.emptyState}>
          <Icon name="image-plus" size={80} color="#ccc" />
          <Text style={styles.emptyText}>No media captured yet</Text>
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#f8f9fa',
  },
  header: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1a1a1a',
    marginBottom: 30,
    textAlign: 'center',
    letterSpacing: 1,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  button: {
    flex: 0.48,
    height: 120,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  photoButton: {
    backgroundColor: '#4A90E2',
  },
  videoButton: {
    backgroundColor: '#F5A623',
  },
  buttonText: {
    color: '#fff',
    marginTop: 10,
    fontWeight: '700',
    fontSize: 16,
  },
  previewContainer: {
    backgroundColor: '#fff',
    borderRadius: 25,
    padding: 15,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  previewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  previewTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#444',
  },
  deleteButton: {
    padding: 5,
  },
  mediaPreview: {
    width: '100%',
    height: 350,
    borderRadius: 15,
    backgroundColor: '#000',
  },
  retakeButton: {
    flexDirection: 'row',
    backgroundColor: '#333',
    padding: 12,
    borderRadius: 12,
    marginTop: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  retakeText: {
    color: '#fff',
    marginLeft: 8,
    fontWeight: '600',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 50,
    opacity: 0.6,
  },
  emptyText: {
    fontSize: 16,
    color: '#888',
    marginTop: 15,
  },
});

export default CaptureMedia;
