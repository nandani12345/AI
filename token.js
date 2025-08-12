import { Tiktoken } from "js-tiktoken";
import o200k_base from 'js-tiktoken/ranks/o200k_base';

const env = new Tiktoken(o200k_base);

const useQuery = "Hey I am nandani";
const tokens = env.encode(useQuery);

console.log({tokens});

const inputHandler = [25216, 357, 939, 82141, 3048]
const decoded = env.decode(inputHandler);
console.log({decoded});
