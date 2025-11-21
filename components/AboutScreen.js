import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Image, Alert } from 'react-native';
import db from '../database';

export default function AboutScreen({ route }) {
  const { username } = route.params;

  const [photo, setPhoto] = useState(null);
  const [bio, setBio] = useState('');
  const [address, setAddress] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');

  // Load user info from DB
  const loadUserInfo = () => {
    const user = db.getFirstSync(
      'SELECT username, photo, bio, address, age, gender FROM users WHERE username = ?',
      [username]
    );

    if (user) {
      setPhoto(user.photo || null);
      setBio(user.bio || '');
      setAddress(user.address || '');
      setAge(user.age ? String(user.age) : ''); // convert to string for input
      setGender(user.gender || '');
    }
  };

  // Save user info
  const saveInfo = () => {
    db.runSync(
      'UPDATE users SET bio = ?, address = ?, age = ?, gender = ? WHERE username = ?',
      [bio, address, age, gender, username]
    );

    Alert.alert('Success', 'Your information has been updated!');
  };

  useEffect(() => {
    loadUserInfo();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>About Your Account</Text>

      {/* Profile Photo */}
      {photo ? (
        <Image source={{ uri: photo }} style={styles.avatar} />
      ) : (
        <View style={styles.defaultAvatar}>
          <Text style={styles.initial}>{username[0].toUpperCase()}</Text>
        </View>
      )}

      <Text style={styles.username}>{username}</Text>

      {/* BIO */}
      <Text style={styles.label}>Bio:</Text>
      <TextInput
        style={styles.input}
        value={bio}
        placeholder="Enter your bio..."
        onChangeText={setBio}
      />

      {/* ADDRESS */}
      <Text style={styles.label}>Address:</Text>
      <TextInput
        style={styles.input}
        value={address}
        placeholder="Enter your address..."
        onChangeText={setAddress}
      />

      {/* AGE */}
      <Text style={styles.label}>Age:</Text>
      <TextInput
        style={styles.input}
        value={age}
        placeholder="Enter your age"
        keyboardType="numeric"
        onChangeText={setAge}
      />

      {/* GENDER */}
      <Text style={styles.label}>Gender:</Text>

      <View style={styles.genderRow}>
        <TouchableOpacity
          style={[styles.genderBtn, gender === 'Male' && styles.genderSelected]}
          onPress={() => setGender('Male')}
        >
          <Text style={styles.genderText}>Male</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.genderBtn, gender === 'Female' && styles.genderSelected]}
          onPress={() => setGender('Female')}
        >
          <Text style={styles.genderText}>Female</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.genderBtn, gender === 'Other' && styles.genderSelected]}
          onPress={() => setGender('Other')}
        >
          <Text style={styles.genderText}>Other</Text>
        </TouchableOpacity>
      </View>

      {/* SAVE BUTTON */}
      <TouchableOpacity style={styles.saveButton} onPress={saveInfo}>
        <Text style={styles.saveText}>Save Information</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, alignItems: 'center' },

  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, color: '#6C63FF' },

  avatar: { width: 100, height: 100, borderRadius: 50, marginBottom: 10 },

  defaultAvatar: {
    width: 100, height: 100, borderRadius: 50,
    backgroundColor: '#6C63FF', justifyContent: 'center', alignItems: 'center',
    marginBottom: 10,
  },

  initial: { fontSize: 40, color: '#fff', fontWeight: 'bold' },

  username: { fontSize: 20, fontWeight: 'bold', marginBottom: 20 },

  label: { alignSelf: 'flex-start', marginTop: 10, fontWeight: 'bold' },

  input: {
    width: '100%', padding: 10,
    borderWidth: 1, borderColor: '#aaa',
    borderRadius: 10, marginTop: 5,
  },

  genderRow: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    marginTop: 10,
  },

  genderBtn: {
    flex: 1,
    padding: 10,
    backgroundColor: '#ddd',
    marginHorizontal: 5,
    borderRadius: 10,
    alignItems: 'center',
  },

  genderSelected: {
    backgroundColor: '#6C63FF',
  },

  genderText: { color: '#000', fontWeight: 'bold' },

  saveButton: {
    marginTop: 20,
    backgroundColor: '#6C63FF',
    padding: 12,
    borderRadius: 10,
  },

  saveText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});