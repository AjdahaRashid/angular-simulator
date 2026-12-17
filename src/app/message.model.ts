export enum MessageType {
  SUCCESS = 'success',
  INFO = 'info',
  WARN = 'warn',
  ERROR = 'error'
}

export interface Message {
  id: number;
  text: string;
  type: MessageType
}