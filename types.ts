export interface DialogueLine {
  speaker: string;
  text: string;
}

export interface Conversation {
  id: string;
  title: string;
  brief: string;
  dialogue: DialogueLine[];
}

export interface Scenario {
  id: string;
  name: string;
  conversations: Conversation[];
}

export interface Topic {
  id: string;
  name: string;
  icon: string;
  scenarios: Scenario[];
}

export interface AppData {
  title: string;
  version: string;
  topics: Topic[];
}

export type ViewState = 'TOPICS' | 'SCENARIOS' | 'CONVERSATIONS' | 'DIALOGUE';

export interface ExplanationResult {
    vocabulary: string[];
    grammar: string[];
    tips: string[];
}
