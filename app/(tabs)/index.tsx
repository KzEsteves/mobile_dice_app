import { Link } from 'expo-router';
import { Image, ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  
  return (
    <ImageBackground
      source={{ uri: 'https://file.garden/aW8tcOuOhVaBsuSh/images.jpg' }}
      style={styles.container}
      imageStyle={styles.backgroundImage}
    >
      <View style={styles.overlay} />
      <View style={styles.content}>
      <Image
        source={{ uri: 'https://file.garden/aW8tcOuOhVaBsuSh/diceapplogo' }}
        style={styles.logo}
        resizeMode="contain"
      />
      
      <Text style={styles.appName}>Mind Flayer's Dice</Text>
      
      <Text style={styles.subtitle}>An Extra-Dimensional Probability Engine</Text>
      
      <Link href="/dice" asChild>
        <TouchableOpacity style={styles.startButton}>
          <Text style={styles.startButtonText}>PRESS START</Text>
        </TouchableOpacity>
      </Link>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    padding: 20,
  },
  backgroundImage: {
    resizeMode: 'cover',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(10, 0, 20, 0.6)',
  },
  content: {
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 30,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: '#ff006e',
    shadowColor: '#ff006e',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 15,
    elevation: 20,
  },
  appName: { 
    fontSize: 48, 
    fontWeight: 'bold', 
    color: '#ff006e', 
    marginBottom: 10,
    textAlign: 'center',
    textShadowColor: '#ff006e',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
    letterSpacing: 3,
  },
  subtitle: { 
    fontSize: 16, 
    color: '#00f5ff', 
    marginBottom: 60, 
    fontStyle: 'italic',
    textAlign: 'center',
    paddingHorizontal: 20,
    textShadowColor: '#00f5ff',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 8,
  },
  startButton: { 
    backgroundColor: '#ff006e', 
    paddingHorizontal: 60, 
    paddingVertical: 30,
    borderRadius: 100,
    marginTop: 30,
    borderWidth: 2,
    borderColor: '#00f5ff',
    shadowColor: '#ff006e',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 20,
    elevation: 20,
  },
  startButtonText: { 
    color: '#0a0014', 
    fontSize: 22, 
    fontWeight: 'bold',
    textAlign: 'center',
    letterSpacing: 2,
  },
});