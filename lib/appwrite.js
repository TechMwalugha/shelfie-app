import { Client, Account, Avatars } from "react-native-appwrite";

export const client = new Client()
    .setProject("6981b64f002ba4c30487")
    .setEndpoint("https://fra.cloud.appwrite.io/v1");

export const account = new Account(client);
export const avatars = new Avatars(client);