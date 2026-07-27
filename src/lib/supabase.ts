import { createClient } from "@supabase/supabase-js";

// This client uses the public "anon" key only.
// It is safe to use in the public website because Row Level Security
// will restrict it to read-only access on public data.
export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export type Office = {
  id: string;
  name: string;
  slug: string;
  logo_url: string | null;
  hero_image_url: string | null;
  hero_title: string | null;
  hero_subtitle: string | null;
  description: string | null;
  phone: string | null;
  whatsapp: string | null;
  email: string | null;
  address: string | null;
  google_maps_url: string | null;
  working_hours: string | null;
  social_links: Record<string, string> | null;
};

export type Property = {
  id: string;
  office_id: string;
  title: string;
  description: string | null;
  price: number | null;
  area: number | null;
  bedrooms: number | null;
  bathrooms: number | null;
  property_type: string | null;
  purpose: string | null;
  city: string | null;
  district: string | null;
  google_maps_url: string | null;
  main_image_url: string | null;
  status: string | null;
  is_hidden: boolean;
};
