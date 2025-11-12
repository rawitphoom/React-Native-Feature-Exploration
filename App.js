import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import {
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  Keyboard,
  Platform,
} from 'react-native';

//Import the Speech module from Expo to use Text-to-Speech functionality
import * as Speech from 'expo-speech';
//this will provide Speech.speak() and Speech.stop()

export default function App() {
  const [text, setText] = useState(''); //store user input text
  const [isSpeaking, setIsSpeaking] = useState(false); //to track whether the app is currently speaking

  //State variable to control speaking speed (rate)
  //1.0 = normal speed
  const [rate, setRate] = useState(1.0);

  //Function that runs when the user presses the "Speak" button
  const handleSpeak = () => {
    if (!text.trim()) return; //dont speak if input is empty
    if (isSpeaking) Speech.stop(); // prevent overlapping voices

    //Use Expo Speech API to make the phone speak the input text
    Speech.speak(text, {
      rate: 1.0, //normal speed (0.5-2.0)
      pitch: 1.0, //normal pitch
      volume: 1.0, //Controls volume of speech (1.0 is max volume)
      onDone: () => setIsSpeaking(false), //Callback when speech is finished
      onStopped: () => setIsSpeaking(false), //Callback when speech is stopped
    });
    setIsSpeaking(true); //Update state to show that the app is now speaking
  };

  //Function that runs when the user presses the "Stop" button
  const handleStop = () => {
    Speech.stop(); //Stop any ongoing speech
    setIsSpeaking(false); //Update state to show that the app is no longer speaking
  };

  return (
    // Moves content up when keyboard opens
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {/* Dismiss keyboard when you tap anywhere outside */}
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.container}>
          <Text style={styles.title}>Speak My Note</Text>

          {/* Text input where user types the sentence to be spoken */}
          <TextInput
            style={styles.input}
            multiline
            placeholder="Type something for me to say..."
            value={text}
            onChangeText={setText}
          />

          {/* Shows current app status: either "Speaking..." or "Ready" */}
          <Text style={styles.status}>
            {isSpeaking ? 'Speaking…' : 'Ready to speak'}
          </Text>

          <View style={styles.buttonRow}>
            {/* Container that holds the Speak and Stop buttons side by side */}
            <View style={styles.buttonContainer}>
              {/* Speak button triggers handleSpeak function */}
              <Button
                title="Speak"
                onPress={handleSpeak}
                disabled={isSpeaking || !text.trim()} //disabled if empty or already speaking
              />
            </View>

            <View style={[styles.buttonContainer, styles.stopBorder]}>
              {/* Stop button triggers handleStop function */}
              <Button
                title="Stop"
                onPress={handleStop}
                disabled={!isSpeaking} //disabled if not speaking
                color="red"
              />
            </View>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#000',
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 20,
    color: '#fff',
  },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 10,
    padding: 10,
    fontSize: 18,
    height: 120,
    textAlignVertical: 'top',
    color: '#fff',

  },
  status: {
    textAlign: 'center',
    fontSize: 16,
    marginVertical: 10,
    color: '#555',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 10,
  },
  buttonContainer: {
    borderWidth: 2,
    // borderColor: '#1E90FF',
    borderRadius: 10,
    padding: 5,
    width: 150,
  },

  stopBorder: {
    // borderColor: 'red',
  },

});
