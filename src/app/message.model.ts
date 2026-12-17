export enum MessageType {
  Success = 'success',
  Info = 'info',
  Warn = 'warn',
  Error = 'error'
}

export interface Message {
  id: number;
  text: string;
  type: MessageType
}