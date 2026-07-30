export type Talks = Record<string, string[]>;

export type Account = {
  name: string;
  password: string;
  talks: string[];
  activeTalk: string;
};

export type Message = {
  role: "user" | "assistant";
  content: string;
  accountName: string;
};
