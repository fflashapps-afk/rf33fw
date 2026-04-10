export interface AppNotification {
  id: string;
  title: string;
  message: string;
  time: string;
  app: string;
  icon: string;
}

export interface AppConfig {
  id: string;
  name: string;
  icon: string;
  color: string;
}
