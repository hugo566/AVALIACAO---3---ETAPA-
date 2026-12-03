import React,{useCallback,useEffect,useState} from 'react';
import {View,Text,FlatList,StyleSheet,Pressable,Alert,ActivityIndicator} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';import {useFocusEffect} from '@react-navigation/native';
import {RootStackParamList} from '../navigation/types';import {Task} from '../types/Task';
import {loadTasks,saveTasks} from '../services/storage';import {cancelTaskReminder,scheduleTaskReminder} from '../services/notifications';
import {TaskCard} from '../components/TaskCard';import {EmptyState} from '../components/EmptyState';
type Props=NativeStackScreenProps<RootStackParamList,'Tasks'>;
export function TasksScreen({navigation}:Props){
 const [tasks,setTasks]=useState<Task[]>([]);const [loading,setLoading]=useState(true);
 const refresh=useCallback(async()=>{try{setTasks(await loadTasks());}catch{Alert.alert('Erro','Não foi possível carregar as tarefas.');}finally{setLoading(false);}},[]);
 useEffect(()=>{refresh();},[refresh]);useFocusEffect(useCallback(()=>{refresh();},[refresh]));
 async function persist(next:Task[]){setTasks(next);try{await saveTasks(next);}catch{Alert.alert('Erro','Não foi possível salvar as alterações.');}}
 async function toggle(task:Task){
  const completed=!task.completed;let notificationId=task.notificationId;
  if(completed){await cancelTaskReminder(notificationId);notificationId=null;}
  else if(task.reminderAt&&new Date(task.reminderAt).getTime()>Date.now()){
   try{notificationId=await scheduleTaskReminder(task.title,task.reminderAt);}catch(e){Alert.alert('Lembrete não agendado',e instanceof Error?e.message:'Verifique as permissões.');}
  }
  await persist(tasks.map(t=>t.id===task.id?{...t,completed,notificationId}:t));
 }
 function remove(task:Task){Alert.alert('Excluir tarefa',`Deseja excluir “${task.title}”?`,[
  {text:'Cancelar',style:'cancel'},{text:'Excluir',style:'destructive',onPress:async()=>{await cancelTaskReminder(task.notificationId);await persist(tasks.filter(t=>t.id!==task.id));}}
 ]);}
 if(loading)return <View style={s.loading}><ActivityIndicator size="large" color="#4F46E5"/></View>;
 const pending=tasks.filter(t=>!t.completed).length;
 return <View style={s.container}>
  <View style={s.hero}><Text style={s.heading}>Organize seu dia</Text><Text style={s.sub}>Tudo o que você precisa fazer, em um só lugar.</Text>
   <View style={s.stats}><View style={s.stat}><Text style={s.number}>{pending}</Text><Text style={s.caption}>Pendentes</Text></View><View style={s.stat}><Text style={s.number}>{tasks.length-pending}</Text><Text style={s.caption}>Concluídas</Text></View></View>
  </View>
  <View style={s.listHeader}><Text style={s.section}>Minhas tarefas</Text><Pressable style={s.add} onPress={()=>navigation.navigate('TaskForm')}><Text style={s.addText}>+ Nova tarefa</Text></Pressable></View>
  <FlatList data={[...tasks].sort((a,b)=>Number(a.completed)-Number(b.completed))} keyExtractor={t=>t.id}
   renderItem={({item})=><TaskCard task={item} onToggle={toggle} onEdit={t=>navigation.navigate('TaskForm',{taskId:t.id})} onDelete={remove}/>}
   ListEmptyComponent={<EmptyState/>} contentContainerStyle={tasks.length?{paddingBottom:28}:{flexGrow:1}} showsVerticalScrollIndicator={false}/>
 </View>
}
const s=StyleSheet.create({container:{flex:1,paddingHorizontal:18,paddingTop:12},loading:{flex:1,justifyContent:'center',alignItems:'center'},hero:{backgroundColor:'#E9EAFE',borderRadius:20,padding:18,marginBottom:20},heading:{color:'#24264A',fontSize:23,fontWeight:'900'},sub:{color:'#666B8B',marginTop:6,lineHeight:20},stats:{flexDirection:'row',gap:10,marginTop:18},stat:{backgroundColor:'#FFF',borderRadius:13,padding:12,flex:1},number:{color:'#4F46E5',fontSize:22,fontWeight:'900'},caption:{color:'#6F7489',fontSize:12,marginTop:2},listHeader:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginBottom:12},section:{color:'#20243A',fontSize:18,fontWeight:'800'},add:{backgroundColor:'#4F46E5',borderRadius:10,paddingVertical:10,paddingHorizontal:13},addText:{color:'#FFF',fontWeight:'800',fontSize:12}});