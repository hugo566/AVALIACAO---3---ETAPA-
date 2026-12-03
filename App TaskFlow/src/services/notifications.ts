import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import {Platform} from 'react-native';
export function configureNotifications(){
 Notifications.setNotificationHandler({handleNotification:async()=>({
  shouldShowAlert:true,shouldPlaySound:true,shouldSetBadge:false,shouldShowBanner:true,shouldShowList:true
 })});
}
export async function scheduleTaskReminder(title:string,iso:string):Promise<string>{
 const date=new Date(iso);
 if(Number.isNaN(date.getTime())||date.getTime()<=Date.now())throw new Error('Escolha uma data e horário futuros.');
 if(!Device.isDevice)throw new Error('Teste as notificações em um celular físico.');
 if(Platform.OS==='android')await Notifications.setNotificationChannelAsync('task-reminders',{
  name:'Lembretes de tarefas',importance:Notifications.AndroidImportance.HIGH,vibrationPattern:[0,250,250,250],lightColor:'#4F46E5'
 });
 let permission=await Notifications.getPermissionsAsync();
 if(permission.status!=='granted')permission=await Notifications.requestPermissionsAsync();
 if(permission.status!=='granted')throw new Error('Permissão negada. Ative as notificações do TaskFlow nas configurações do celular.');
 return Notifications.scheduleNotificationAsync({
  content:{title:'Lembrete do TaskFlow',body:`Está na hora de: ${title}`,sound:true,data:{taskTitle:title}},
  trigger:{type:Notifications.SchedulableTriggerInputTypes.DATE,date}
 });
}
export async function cancelTaskReminder(id:string|null){
 if(!id)return; try{await Notifications.cancelScheduledNotificationAsync(id);}catch{/* notificação já removida ou exibida */}
}