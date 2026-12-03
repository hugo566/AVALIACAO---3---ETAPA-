export type Priority = 'Baixa'|'Média'|'Alta';
export interface Task {
 id:string; title:string; description:string; priority:Priority;
 createdAt:string; reminderAt:string|null; notificationId:string|null; completed:boolean;
}