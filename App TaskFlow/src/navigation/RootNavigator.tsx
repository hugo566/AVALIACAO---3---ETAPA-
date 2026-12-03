import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {RootStackParamList} from './types';
import {TasksScreen} from '../screens/TasksScreen';
import {TaskFormScreen} from '../screens/TaskFormScreen';
const Stack=createNativeStackNavigator<RootStackParamList>();
export function RootNavigator(){return <Stack.Navigator screenOptions={{
 headerStyle:{backgroundColor:'#F5F7FB'},headerTintColor:'#20243A',headerTitleStyle:{fontWeight:'800'},contentStyle:{backgroundColor:'#F5F7FB'}
 }}>
 <Stack.Screen name="Tasks" component={TasksScreen} options={{title:'TaskFlow'}}/>
 <Stack.Screen name="TaskForm" component={TaskFormScreen} options={({route})=>({title:route.params?.taskId?'Editar tarefa':'Nova tarefa'})}/>
 </Stack.Navigator>}