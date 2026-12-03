import React,{useEffect,useState} from 'react';
import {View,Text,TextInput,StyleSheet,Pressable,ScrollView,Alert,Switch,Platform} from 'react-native';
import DateTimePicker,{DateTimePickerEvent} from '@react-native-community/datetimepicker';
import {NativeStackScreenProps} from '@react-navigation/native-stack';import {RootStackParamList} from '../navigation/types';
import {Priority,Task} from '../types/Task';import {loadTasks,saveTasks} from '../services/storage';
import {cancelTaskReminder,scheduleTaskReminder} from '../services/notifications';
type Props=NativeStackScreenProps<RootStackParamList,'TaskForm'>;const priorities:Priority[]=['Baixa','Média','Alta'];
export function TaskFormScreen({navigation,route}:Props){
 const taskId=route.params?.taskId;const editing=!!taskId;
 const [title,setTitle]=useState(''),[description,setDescription]=useState(''),[priority,setPriority]=useState<Priority>('Média');
 const [hasReminder,setHasReminder]=useState(false),[date,setDate]=useState(new Date(Date.now()+3600000));
 const [showDate,setShowDate]=useState(false),[showTime,setShowTime]=useState(false),[saving,setSaving]=useState(false);
 useEffect(()=>{if(!taskId)return;loadTasks().then(list=>{const t=list.find(x=>x.id===taskId);if(!t)return;setTitle(t.title);setDescription(t.description);setPriority(t.priority);if(t.reminderAt){setHasReminder(true);setDate(new Date(t.reminderAt));}}).catch(()=>Alert.alert('Erro','Não foi possível carregar a tarefa.'));},[taskId]);
 function dateChange(_:DateTimePickerEvent,selected?:Date){setShowDate(Platform.OS==='ios');if(selected)setDate(old=>{const d=new Date(old);d.setFullYear(selected.getFullYear(),selected.getMonth(),selected.getDate());return d;});}
 function timeChange(_:DateTimePickerEvent,selected?:Date){setShowTime(Platform.OS==='ios');if(selected)setDate(old=>{const d=new Date(old);d.setHours(selected.getHours(),selected.getMinutes(),0,0);return d;});}
 async function save(){
  const clean=title.trim();if(!clean){Alert.alert('Campo obrigatório','Informe o título da tarefa.');return;}
  if(hasReminder&&date.getTime()<=Date.now()){Alert.alert('Data inválida','Escolha uma data e horário futuros.');return;}
  setSaving(true);
  try{
   const list=await loadTasks();const old=list.find(t=>t.id===taskId);let notificationId=old?.notificationId??null;
   if(old)await cancelTaskReminder(old.notificationId);
   if(hasReminder)notificationId=await scheduleTaskReminder(clean,date.toISOString());else notificationId=null;
   const task:Task={id:old?.id??`${Date.now()}-${Math.random().toString(36).slice(2,8)}`,title:clean,description:description.trim(),priority,createdAt:old?.createdAt??new Date().toISOString(),reminderAt:hasReminder?date.toISOString():null,notificationId,completed:old?.completed??false};
   await saveTasks(old?list.map(t=>t.id===old.id?task:t):[task,...list]);navigation.goBack();
  }catch(e){Alert.alert('Não foi possível salvar',e instanceof Error?e.message:'Ocorreu um erro ao salvar.');}
  finally{setSaving(false);}
 }
 return <ScrollView contentContainerStyle={s.container} keyboardShouldPersistTaps="handled">
  <Text style={s.intro}>{editing?'Atualize as informações da tarefa.':'Adicione uma nova tarefa à sua rotina.'}</Text>
  <Text style={s.label}>Título *</Text><TextInput value={title} onChangeText={setTitle} placeholder="Ex.: Entregar trabalho da faculdade" placeholderTextColor="#9A9FB0" style={s.input} maxLength={70}/>
  <Text style={s.label}>Descrição</Text><TextInput value={description} onChangeText={setDescription} placeholder="Detalhes (opcional)" placeholderTextColor="#9A9FB0" style={[s.input,s.multiline]} multiline textAlignVertical="top" maxLength={300}/>
  <Text style={s.label}>Prioridade</Text><View style={s.priorities}>{priorities.map(p=><Pressable key={p} onPress={()=>setPriority(p)} style={[s.priority,priority===p&&s.selected]}><Text style={[s.priorityText,priority===p&&s.selectedText]}>{p}</Text></Pressable>)}</View>
  <View style={s.panel}><View style={s.reminderHeader}><View style={{flex:1}}><Text style={s.panelTitle}>Lembrete no celular</Text><Text style={s.panelSub}>Receba uma notificação na data e hora escolhidas.</Text></View><Switch value={hasReminder} onValueChange={setHasReminder} trackColor={{false:'#D8DBE6',true:'#A9A6F8'}} thumbColor={hasReminder?'#4F46E5':'#FFF'}/></View>
   {hasReminder&&<><View style={s.dateRow}><Pressable style={s.dateButton} onPress={()=>setShowDate(true)}><Text style={s.dateCaption}>DATA</Text><Text style={s.dateValue}>{date.toLocaleDateString('pt-BR')}</Text></Pressable><Pressable style={s.dateButton} onPress={()=>setShowTime(true)}><Text style={s.dateCaption}>HORÁRIO</Text><Text style={s.dateValue}>{date.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})}</Text></Pressable></View>
    {showDate&&<DateTimePicker value={date} mode="date" display={Platform.OS==='ios'?'spinner':'default'} minimumDate={new Date()} onChange={dateChange}/>}
    {showTime&&<DateTimePicker value={date} mode="time" display={Platform.OS==='ios'?'spinner':'default'} onChange={timeChange}/>}
   </>}
  </View>
  <Pressable style={[s.save,saving&&{opacity:.6}]} onPress={save} disabled={saving}><Text style={s.saveText}>{saving?'Salvando...':editing?'Salvar alterações':'Cadastrar tarefa'}</Text></Pressable>
  <Text style={s.note}>* Campo obrigatório</Text>
 </ScrollView>
}
const s=StyleSheet.create({container:{padding:20,paddingBottom:36},intro:{color:'#6F7489',lineHeight:21,marginBottom:18},label:{color:'#30354B',fontWeight:'800',marginBottom:8,marginTop:15},input:{backgroundColor:'#FFF',borderWidth:1,borderColor:'#E2E5EF',borderRadius:12,paddingHorizontal:14,paddingVertical:13,color:'#20243A',fontSize:14},multiline:{minHeight:95},priorities:{flexDirection:'row',gap:9},priority:{flex:1,borderWidth:1,borderColor:'#DDE0EA',borderRadius:10,paddingVertical:12,alignItems:'center',backgroundColor:'#FFF'},selected:{backgroundColor:'#4F46E5',borderColor:'#4F46E5'},priorityText:{color:'#555B70',fontWeight:'700',fontSize:12},selectedText:{color:'#FFF'},panel:{marginTop:24,padding:16,backgroundColor:'#FFF',borderRadius:15,borderWidth:1,borderColor:'#E5E7F0'},reminderHeader:{flexDirection:'row',alignItems:'center',gap:12},panelTitle:{color:'#292E45',fontSize:15,fontWeight:'800'},panelSub:{color:'#7A8092',fontSize:12,lineHeight:18,marginTop:4},dateRow:{flexDirection:'row',gap:10,marginTop:16},dateButton:{flex:1,backgroundColor:'#F2F2FF',borderRadius:10,padding:12},dateCaption:{color:'#7776B6',fontSize:10,fontWeight:'800',letterSpacing:1},dateValue:{color:'#34316F',fontWeight:'800',fontSize:15,marginTop:5},save:{backgroundColor:'#4F46E5',borderRadius:13,alignItems:'center',padding:16,marginTop:26},saveText:{color:'#FFF',fontWeight:'900',fontSize:15},note:{color:'#999EAF',fontSize:11,textAlign:'center',marginTop:12}});