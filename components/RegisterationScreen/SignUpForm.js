import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from 'react-native';
import Colors from '../../utils/Colors';
import { useNavigation } from '@react-navigation/native';
import axios from 'axios';

const SignUpForm = () => {
  const navigation = useNavigation();
  const [userData, setUserData] = useState({
    firstName: '',
    lastName: '',
    username: '',
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({
    firstName: '',
    lastName: '',
    username: '',
    email: '',
    password: '',
  });

  const validateField = (fieldName, value) => {
    switch (fieldName) {
      case 'firstName':
      case 'lastName':
        return value.trim() !== '' ? '' : 'This field is required.';
      case 'username':
        return value.trim() !== '' ? '' : 'Username is required.';
      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(value) ? '' : 'Please enter a valid email address.';
      case 'password':
        return value.trim().length >= 6
          ? ''
          : 'Password should be at least 6 characters long.';
      default:
        return '';
    }
  };

  const isFormValid = () => {
    const newErrors = {
      firstName: validateField('firstName', userData.firstName),
      lastName: validateField('lastName', userData.lastName),
      username: validateField('username', userData.username),
      email: validateField('email', userData.email),
      password: validateField('password', userData.password),
    };

    setErrors(newErrors);

    return Object.values(newErrors).every((error) => error === '');
  };

  const handleSignUp = async () => {
    if (isFormValid()) {
      try {
        const response = await axios.post('http://192.168.0.151:8000/user/signup', {
          firstName: userData.firstName,
          lastName: userData.lastName,
          username: userData.username,
          email: userData.email,
          password: userData.password,
        });
        console.log('Sign up successful:', response.data);
        navigation.navigate('SignIn');
      } catch (error) {
        console.error('Error signing up:', error.message);
      }
    }
  };

  const handleSignIn = () => {
    navigation.navigate('SignIn');
    console.log('Sign Up button pressed');
  };

  return (
    <View style={styles.cardContainer}>
      <View style={styles.card}>
        <Text style={styles.title}>Sign Up</Text>
        <TextInput
          style={styles.input}
          placeholder="First Name"
          value={userData.firstName}
          onChangeText={(text) => setUserData({ ...userData, firstName: text })}
          onBlur={() =>
            setErrors((prevErrors) => ({
              ...prevErrors,
              firstName: validateField('firstName', userData.firstName),
            }))
          }
        />
        {errors.firstName !== '' && <Text style={styles.errorText}>{errors.firstName}</Text>}
        <TextInput
          style={styles.input}
          placeholder="Last Name"
          value={userData.lastName}
          onChangeText={(text) => setUserData({ ...userData, lastName: text })}
          onBlur={() =>
            setErrors((prevErrors) => ({
              ...prevErrors,
              lastName: validateField('lastName', userData.lastName),
            }))
          }
        />
        {errors.lastName !== '' && <Text style={styles.errorText}>{errors.lastName}</Text>}
        <TextInput
          style={styles.input}
          placeholder="Username"
          value={userData.username}
          onChangeText={(text) => setUserData({ ...userData, username: text })}
          onBlur={() =>
            setErrors((prevErrors) => ({
              ...prevErrors,
              username: validateField('username', userData.username),
            }))
          }
        />
        {errors.username !== '' && <Text style={styles.errorText}>{errors.username}</Text>}
        <TextInput
          style={styles.input}
          placeholder="Email"
          value={userData.email}
          onChangeText={(text) => setUserData({ ...userData, email: text })}
          autoCapitalize="none"
          keyboardType="email-address"
          onBlur={() =>
            setErrors((prevErrors) => ({
              ...prevErrors,
              email: validateField('email', userData.email),
            }))
          }
        />
        {errors.email !== '' && <Text style={styles.errorText}>{errors.email}</Text>}
        <TextInput
          style={styles.input}
          placeholder="Password"
          value={userData.password}
          onChangeText={(text) => setUserData({ ...userData, password: text })}
          secureTextEntry
          onBlur={() =>
            setErrors((prevErrors) => ({
              ...prevErrors,
              password: validateField('password', userData.password),
            }))
          }
        />
        {errors.password !== '' && <Text style={styles.errorText}>{errors.password}</Text>}
        <TouchableOpacity style={{ marginTop: 15 }} onPress={handleSignUp}>
          <Text style={styles.signUpBtn}>Sign Up</Text>
        </TouchableOpacity>
        <View style={styles.signUpContainer}>
          <Text style={styles.signUpText}>Don't have an account?</Text>
          <TouchableOpacity onPress={handleSignIn}>
            <Text style={styles.signUpLink}>Sign In</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 20,
    width: '90%',
    height: 500,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  input: {
    width: '100%',
    height: 50,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 10,
  },
  signUpBtn: {
    textAlign: 'center',
    fontSize: 17,
    backgroundColor: Colors.PRIMARY,
    color: Colors.WHITE,
    padding: 13,
    borderRadius: 99,
    elevation: 2,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center'
  },
  signUpContainer: {
    flexDirection: 'row',
    marginTop: 20,
  },
  signUpText: {
    fontSize: 16,
  },
  signUpLink: {
    fontSize: 16,
    color: 'blue',
    marginLeft: 5,
    marginBottom: 5
  },
  errorText: {
    color: 'red',
    fontSize: 12,
    marginTop: 5,
  },
});

export default SignUpForm;