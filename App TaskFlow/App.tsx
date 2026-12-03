import React, {useEffect} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {StatusBar} from 'expo-status-bar';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {RootNavigator} from './src/navigation/RootNavigator';
import {configureNotifications} from './src/services/notifications';
export default function App(){
 useEffect(()=>{configureNotifications();},[]);
 return <SafeAreaProvider><NavigationContainer><StatusBar style="dark"/><RootNavigator/></NavigationContainer></SafeAreaProvider>;
}