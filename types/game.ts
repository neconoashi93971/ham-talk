export type Expression="normal"|"smile"|"blush"|"surprised"|"sleepy"|"hungry"|"eating"|"joy";export type Sender="hamster"|"player"|"system";
export interface Message{id:string;sender:Sender;text:string;expression?:Expression;createdAt:number}export interface Stats{hunger:number;thirst:number;mood:number;friendship:number}
export interface FoodItem{id:string;name:string;icon:string;count:number;hunger:number;mood:number;preference:"だいすき"|"すき"|"ふつう";lines:string[]}
export interface Toy{id:string;name:string;icon:string;mood:number;line:string}
export interface GameState{initialized:boolean;playerName:string;hamsterName:string;messages:Message[];stats:Stats;foods:FoodItem[];lastSeen:number;recentFoods:string[];recentToy:string|null;petCount:number;recentTopics:string[];recentReplies:string[];lastWatered:number;lastPetted:number}
