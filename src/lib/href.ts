import { ME } from "./data";

export const userHref = (id: string) => (id === ME ? "/me" : `/u/${id}`);
