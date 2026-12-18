"use server";

import { createSupabaseClient } from "../supabase";

 export type CreateCompanion = {
   name: string;
   subject: string;
   topic: string;
   voice: string;
   style: string;
   language: string;
 };

export const createCompanion = async (formData: CreateCompanion) => {
  const supabase = createSupabaseClient();

  const { data, error } = await supabase
    .from("companions")
    .insert(formData)
    .select()
    .single();

  if (error || !data) {
    throw new Error(error?.message || "Failed to create companion");
  }

  return data;
};
