export interface Song {
  id: number;
  title: string;
}

export enum GameState {
  Input,
  Tournament,
  Winner,
}
