import { useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
import {
    ActivityIndicator,
    Image,
    ImageBackground,
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

export default function DiceScreen({ navigation }: { navigation: any }) {
  const router = useRouter();
  const [diceNumber, setDiceNumber] = useState(1);
  const [rollCount, setRollCount] = useState(0);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isRolling, setIsRolling] = useState(false);
  const [displayNumber, setDisplayNumber] = useState(1);
  const [selectedCharacter, setSelectedCharacter] = useState('Mike Wheeler');
  const rollIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  
  const strangerthingsCharacters = [
    'Mike Wheeler',
    'Dustin Henderson',
    'Lucas Sinclair',
    'Will Byers',
    'Nancy Wheeler',
    'Jonathan Byers',
    'Karen Wheeler',
    'Hopper',
    'Joyce Byers',
    'Eleven',
    'Max Mayfield',
    'Robin Buckley',
    'Steve Harrington',
    'Barb Holland',
  ];
  
  const getRandomCharacter = () => {
    return strangerthingsCharacters[
      Math.floor(Math.random() * strangerthingsCharacters.length)
    ];
  };
  
  const diceImages = {
    1: 'https://file.garden/aW8tcOuOhVaBsuSh/dice1.png',
    2: 'https://file.garden/aW8tcOuOhVaBsuSh/dice2.png',
    3: 'https://file.garden/aW8tcOuOhVaBsuSh/dice3.png',
    4: 'https://file.garden/aW8tcOuOhVaBsuSh/dice4.png',
    5: 'https://file.garden/aW8tcOuOhVaBsuSh/dice5.png',
    6: 'https://file.garden/aW8tcOuOhVaBsuSh/dice6.png',
  };
  
  const rollDice = () => {
    if (isRolling) return;
    
    setIsRolling(true);
    setImageLoaded(false);
    
    const finalNumber = Math.floor(Math.random() * 6) + 1;
    
    let rolls = 0;
    const maxRolls = 12;
    
    rollIntervalRef.current = setInterval(() => {
      rolls++;
      const randomDice = Math.floor(Math.random() * 6) + 1;
      setDisplayNumber(randomDice);
      
      if (rolls >= maxRolls) {
        clearInterval(rollIntervalRef.current!);
        setDiceNumber(finalNumber);
        setDisplayNumber(finalNumber);
        setSelectedCharacter(getRandomCharacter());
        setRollCount(prev => prev + 1);
        setIsRolling(false);
        setImageLoaded(false);
      }
    }, 100);
  };

  return (
    <ImageBackground
      source={{ uri: 'https://file.garden/aW8tcOuOhVaBsuSh/images.jpg' }}
      style={styles.containerWrapper}
      imageStyle={styles.backgroundImage}
    >
      <View style={styles.overlay} />
      <SafeAreaView style={styles.container}>
      <TouchableOpacity 
        style={styles.backButton}
        onPress={() => router.push('/')}
      >
        <Text style={styles.backButtonText}>← Home</Text>
      </TouchableOpacity>
      
      <View style={styles.content}>
        <Text style={styles.title}>Dice Roller</Text>
        
        <View style={styles.diceContainer}>
          {!imageLoaded && (
            <ActivityIndicator 
              size="large" 
              color="#4cc9f0" 
              style={styles.loader}
            />
          )}
          <Image 
            source={{ uri: diceImages[displayNumber as keyof typeof diceImages] }}
            style={[
              styles.diceImage,
              { opacity: !isRolling && imageLoaded ? 1 : isRolling ? 1 : 0 }
            ]}
            resizeMode="contain"
            onLoad={() => setImageLoaded(true)}
            onError={(error) => {
              console.log('Image load error:', error.nativeEvent.error);
              setImageLoaded(true);
            }}
          />
        </View>
        
        {imageLoaded && (
          <View style={styles.resultContainer}>
            <Text style={styles.diceFallback}>Dice: {diceNumber}</Text>
            <Text style={styles.characterName}>{selectedCharacter}</Text>
          </View>
        )}
        
        <Text style={styles.rollCount}>Rolls: {rollCount}</Text>
        
        <TouchableOpacity 
          style={[
            styles.rollButton,
            { opacity: isRolling ? 0.5 : 1 }
          ]}
          onPress={rollDice}
          disabled={isRolling}
        >
          <Text style={styles.rollButtonText}>{isRolling ? 'ROLLING...' : 'ROLL!'}</Text>
        </TouchableOpacity>
        
        <Text style={styles.hint}>Tap ROLL! to roll the dice</Text>
      </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  containerWrapper: {
    flex: 1,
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
  container: {
    flex: 1,
    zIndex: 1,
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    zIndex: 10,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButtonText: {
    color: '#00f5ff',
    fontSize: 18,
    marginLeft: 5,
    fontWeight: '600',
    textShadowColor: '#00f5ff',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 5,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#ff006e',
    marginBottom: 40,
    textAlign: 'center',
    textShadowColor: '#ff006e',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
    letterSpacing: 2,
  },
  diceContainer: {
    width: 200,
    height: 200,
    backgroundColor: 'white',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    elevation: 15,
    shadowColor: '#ff006e',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 20,
    overflow: 'hidden',
    borderWidth: 3,
    borderColor: '#ff006e',
  },
  diceImage: {
    width: 180,
    height: 180,
    position: 'absolute',
  },
  loader: {
    position: 'absolute',
  },
  resultContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  diceFallback: {
    fontSize: 20,
    color: '#ff006e',
    marginBottom: 10,
    fontWeight: '600',
    textShadowColor: '#ff006e',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 5,
  },
  characterName: {
    fontSize: 18,
    color: '#00f5ff',
    fontWeight: '600',
    fontStyle: 'italic',
    textShadowColor: '#00f5ff',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 5,
  },
  rollCount: {
    fontSize: 20,
    color: '#00f5ff',
    marginBottom: 40,
    textShadowColor: '#00f5ff',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 5,
  },
  rollButton: {
    backgroundColor: '#ff006e',
    paddingHorizontal: 60,
    paddingVertical: 20,
    borderRadius: 30,
    marginBottom: 20,
    elevation: 15,
    shadowColor: '#ff006e',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 15,
    borderWidth: 2,
    borderColor: '#00f5ff',
  },
  rollButtonText: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
    letterSpacing: 2,
    textShadowColor: '#ff006e',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 5,
  },
  hint: {
    color: '#ff006e',
    fontSize: 16,
    marginTop: 20,
    textAlign: 'center',
    fontStyle: 'italic',
    textShadowColor: '#ff006e',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 5,
  },
});