import { supabase } from "./supabase";
export type Story = {id:string; title:string; slug:string; excerpt:string|null; content:string|null; category:string; cover_image:string|null; author:string|null; published_at:string|null; featured:boolean; views:number};
export async function getStories() {
  const {data,error}=await supabase.from("articles").select("*").eq("status","published").order("published_at",{ascending:false}).limit(12);
  if(error) return [] as Story[];
  return (data||[]) as Story[];
}
export async function getFeatured() {
  const {data}=await supabase.from("articles").select("*").eq("status","published").eq("featured",true).order("published_at",{ascending:false}).limit(1).maybeSingle();
  return data as Story|null;
}
export async function getStory(slug:string) {
  const {data}=await supabase.from("articles").select("*").eq("slug",slug).eq("status","published").maybeSingle();
  return data as Story|null;
}
