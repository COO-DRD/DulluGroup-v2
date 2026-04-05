import { supabase } from './supabase';

export type VaultTier = 'none' | 'member' | 'sovereign';

export interface VaultProfile {
  vault_tier: VaultTier;
  last_message_at: string | null;
}

export interface VaultPurchase {
  id: string;
  product_id: string;
  product_name: string;
  file_path: string;
  purchased_at: string;
}

/** Fetch vault tier for a given Clerk user email */
export async function fetchVaultTier(email: string): Promise<VaultTier> {
  if (!supabase) return 'none';
  const { data, error } = await supabase
    .from('profiles')
    .select('vault_tier')
    .eq('email', email)
    .single();
  if (error || !data) return 'none';
  return (data.vault_tier as VaultTier) ?? 'none';
}

/** Fetch purchases for a member */
export async function fetchPurchases(email: string): Promise<VaultPurchase[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('vault_purchases')
    .select('*')
    .eq('user_email', email)
    .order('purchased_at', { ascending: false });
  if (error || !data) return [];
  return data as VaultPurchase[];
}

/** Fetch gap score for a sovereign member */
export async function fetchGapScore(email: string): Promise<number | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('gap_scores')
    .select('score')
    .eq('client_email', email)
    .single();
  if (error || !data) return null;
  return data.score;
}

/** Send a message to Ian (7-day rate limit enforced server-side) */
export async function sendVaultMessage(email: string, message: string): Promise<{ ok: boolean; error?: string }> {
  if (!supabase) return { ok: false, error: 'Not connected' };

  // Check rate limit locally first
  const { data: profile } = await supabase
    .from('profiles')
    .select('last_message_at')
    .eq('email', email)
    .single();

  if (profile?.last_message_at) {
    const daysSinceLastMessage =
      (Date.now() - new Date(profile.last_message_at).getTime()) / (1000 * 60 * 60 * 24);
    if (daysSinceLastMessage < 7) {
      const nextAvailable = new Date(
        new Date(profile.last_message_at).getTime() + 7 * 24 * 60 * 60 * 1000
      ).toLocaleDateString('en-KE', { weekday: 'long', month: 'short', day: 'numeric' });
      return { ok: false, error: `Next message available: ${nextAvailable}` };
    }
  }

  const { error } = await supabase.from('vault_messages').insert({
    user_email: email,
    message,
    sent_at: new Date().toISOString(),
  });

  if (error) return { ok: false, error: 'Could not send message. Try again.' };

  // Update last_message_at
  await supabase
    .from('profiles')
    .update({ last_message_at: new Date().toISOString() })
    .eq('email', email);

  return { ok: true };
}

/** Generate a signed download URL from Supabase Storage (60s expiry) */
export async function getSignedDownloadUrl(filePath: string): Promise<string | null> {
  if (!supabase) return null;
  const { data, error } = await supabase.storage
    .from('vault-files')
    .createSignedUrl(filePath, 60);
  if (error || !data) return null;
  return data.signedUrl;
}
