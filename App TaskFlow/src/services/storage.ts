import AsyncStorage from '@react-native-async-storage/async-storage';
import {Task} from '../types/Task';
const KEY='@taskflow/tasks';
export async function loadTasks():Promise<Task[]>{
 const raw=await AsyncStorage.getItem(KEY); if(!raw)return [];
 try {const value:unknown=JSON.parse(raw); return Array.isArray(value)?value as Task[]:[];} catch{return [];}
}
export async function saveTasks(tasks:Task[]):Promise<void>{await AsyncStorage.setItem(KEY,JSON.stringify(tasks));}