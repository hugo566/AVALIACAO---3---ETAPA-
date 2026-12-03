import React from 'react';import {View,Text,StyleSheet,Pressable} from 'react-native';
import {Task} from '../types/Task';
type Props={task:Task;onToggle:(t:Task)=>void;onEdit:(t:Task)=>void;onDelete:(t:Task)=>void};
const colors={Baixa:'#16A36A','Média':'#D58A12',Alta:'#D94B54'};
export function TaskCard({task,onToggle,onEdit,onDelete}:Props){
 const reminder=task.reminderAt?new Date(task.reminderAt).toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}):null;
 return <View style={s.card}>
  <View style={s.row}><View style={{flex:1}}><Text style={[s.title,task.completed&&s.strike]}>{task.title}</Text><Text style={{color:colors[task.priority],fontWeight:'700',marginTop:4}}>Prioridade {task.priority.toLowerCase()}</Text></View>
  <Text style={s.status}>{task.completed?'Concluída':'Pendente'}</Text></View>
  {!!task.description&&<Text style={s.desc}>{task.description}</Text>}
  {!!reminder&&<Text style={s.reminder}>🔔 Lembrete: {reminder}</Text>}
  <View style={s.actions}>
   <Pressable style={s.primary} onPress={()=>onToggle(task)}><Text style={s.white}>{task.completed?'Reabrir':'Concluir'}</Text></Pressable>
   <Pressable style={s.secondary} onPress={()=>onEdit(task)}><Text style={s.purple}>Editar</Text></Pressable>
   <Pressable style={s.delete} onPress={()=>onDelete(task)}><Text style={s.red}>Excluir</Text></Pressable>
  </View>
 </View>
}
const s=StyleSheet.create({card:{backgroundColor:'#FFF',borderRadius:16,padding:16,marginBottom:12,borderWidth:1,borderColor:'#E8EAF2'},row:{flexDirection:'row',justifyContent:'space-between',gap:8},title:{color:'#20243A',fontSize:16,fontWeight:'800'},strike:{textDecorationLine:'line-through',color:'#85899A'},status:{backgroundColor:'#EEF0FF',color:'#4540B5',borderRadius:20,paddingHorizontal:10,paddingVertical:6,fontSize:11,fontWeight:'700',overflow:'hidden'},desc:{color:'#62697D',marginTop:12,lineHeight:20},reminder:{color:'#4F46A5',marginTop:10,fontSize:12,fontWeight:'600'},actions:{flexDirection:'row',gap:8,marginTop:16},primary:{backgroundColor:'#4F46E5',padding:10,borderRadius:9},white:{color:'#FFF',fontWeight:'700',fontSize:12},secondary:{backgroundColor:'#EEF0FF',padding:10,borderRadius:9},purple:{color:'#4540B5',fontWeight:'700',fontSize:12},delete:{backgroundColor:'#FFF0F0',padding:10,borderRadius:9},red:{color:'#C43F49',fontWeight:'700',fontSize:12}});