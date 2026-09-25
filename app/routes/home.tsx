import type { Route } from "./+types/home";
import { HomePage } from "../features/home/HomePage";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "THU AT DESIGN — Interior Design" },
    { name: "description", content: "THU AT DESIGN — a contemporary design studio and collection of creative ventures." },
  ];
}

export default function Home() {
  return <HomePage />;
}
