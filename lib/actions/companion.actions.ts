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

export const getAllCompanions = async ({
  subject,
  search,
}: {
  subject?: string;
  search?: string;
} = {}) => {
  const supabase = createSupabaseClient();

  let query = supabase
    .from("companions")
    .select("*")
    .order("created_at", { ascending: false });

 if (subject) query = query.ilike("subject", `%${subject}%`);
  if (search) {
    query = query.or(`name.ilike.%${search}%,topic.ilike.%${search}%`);
  }

  const { data, error } = await query;

  if (error) throw new Error(error.message);

  return data ?? [];
};