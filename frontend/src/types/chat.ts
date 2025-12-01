export interface Message {
  id: number;
  conversation_id: number;
  sender_id: number;
  content: string;
  type: 'text' | 'file' | 'system';
  metadata: any;
  created_at: string;
  read_at: string | null;
  sender: { id: number; name: string };
}

export interface Conversation {
  id: number;
  job: { id: number; title: string; company: string };
  other_user: { id: number; name: string };
  last_message_at: string;
  unread_count: number;
}
