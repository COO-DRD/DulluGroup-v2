import { supabase, isSupabaseReady } from './supabase';

export interface Article {
  id: string;
  title: string;
  slug: string;
  pillar: string;
  published_at: string;
  read_time_mins: number;
}

// Fallback mock payload matching the initial data array.
const mockArticles: Article[] = [
  {
    id: "uuid-1",
    title: 'The Structural Governance Crisis',
    slug: 'structural-governance-crisis',
    pillar: 'P1',
    published_at: '2026-03-15T12:00:00Z',
    read_time_mins: 12,
  },
  {
    id: "uuid-2",
    title: 'Why Delegation Fails',
    slug: 'why-delegation-fails',
    pillar: 'P2',
    published_at: '2026-03-10T12:00:00Z',
    read_time_mins: 8,
  },
  {
    id: "uuid-3",
    title: 'Ubuntu OS: First Principles',
    slug: 'ubuntu-os-first-principles',
    pillar: 'P1',
    published_at: '2026-03-05T12:00:00Z',
    read_time_mins: 15,
  },
  {
    id: "uuid-4",
    title: 'The Formalisation Trap',
    slug: 'formalisation-trap',
    pillar: 'P3',
    published_at: '2026-02-28T12:00:00Z',
    read_time_mins: 10,
  },
  {
    id: "uuid-5",
    title: 'Voice of the Client: Strategy Sessions',
    slug: 'voice-of-client-strategy-sessions',
    pillar: 'VOC',
    published_at: '2026-02-20T12:00:00Z',
    read_time_mins: 6,
  },
  {
    id: "uuid-6",
    title: 'Semantic Decay in Organizations',
    slug: 'semantic-decay',
    pillar: 'P2',
    published_at: '2026-02-15T12:00:00Z',
    read_time_mins: 11,
  },
];

export async function fetchArticles(): Promise<Article[]> {
  if (!isSupabaseReady || !supabase) {
    return mockArticles;
  }

  try {
    const { data, error } = await supabase
      .from('content_articles')
      .select('id, title, slug, pillar, published_at, read_time_mins')
      .eq('is_published', true)
      .order('published_at', { ascending: false });

    if (error || !data || data.length === 0) {
      console.warn("Could not fetch from content_articles or empty. Falling back to mock.");
      return mockArticles;
    }

    return data as Article[];
  } catch (error) {
    console.warn("Exception while fetching articles. Falling back to mock.", error);
    return mockArticles;
  }
}
