import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Time = bigint;
export interface QuoteRequest {
    projectType: ProjectType;
    name: string;
    email: string;
    message: string;
    timestamp: Time;
}
export enum ProjectType {
    wallpaper = "wallpaper",
    flex = "flex",
    sunboard = "sunboard"
}
export interface backendInterface {
    getAllQuotes(): Promise<Array<QuoteRequest>>;
    submitQuote(name: string, email: string, projectType: ProjectType, message: string): Promise<void>;
}
