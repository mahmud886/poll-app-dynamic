// Supabase API Integration
import { supabase } from './supabase';

// Database types (snake_case from Supabase)
export interface DBEpisode {
  id: number;
  title: string;
  description: string;
  season: number;
  episode_number: number;
  release_date: string;
  created_at?: string;
}

export interface DBPoll {
  id: number;
  episode_id: number;
  question: string;
  created_at: string;
}

export interface DBPollOption {
  id: number;
  poll_id: number;
  text: string;
  description?: string;
  votes: number;
}

// Application types (camelCase for React/TS)
export interface Episode {
  id: number;
  title: string;
  description: string;
  season: number;
  episodeNumber: number;
  releaseDate: string;
}

export interface PollOption {
  id: number;
  text: string;
  description?: string;
  votes: number;
}

export interface Poll {
  id: number;
  episodeId: number;
  question: string;
  options: PollOption[];
  createdAt: string;
}

export const api = {
  // ==================== EPISODES ====================

  async getEpisodes(): Promise<Episode[]> {
    const { data, error } = await supabase
      .from('episodes')
      .select('*')
      .order('season', { ascending: true })
      .order('episode_number', { ascending: true });

    if (error) throw new Error(`Failed to fetch episodes: ${error.message}`);

    return (data as DBEpisode[]).map(ep => ({
      id: ep.id,
      title: ep.title,
      description: ep.description,
      season: ep.season,
      episodeNumber: ep.episode_number,
      releaseDate: ep.release_date,
    }));
  },

  async getEpisode(id: number): Promise<Episode> {
    const { data, error } = await supabase
      .from('episodes')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw new Error(`Failed to fetch episode: ${error.message}`);

    const ep = data as DBEpisode;
    return {
      id: ep.id,
      title: ep.title,
      description: ep.description,
      season: ep.season,
      episodeNumber: ep.episode_number,
      releaseDate: ep.release_date,
    };
  },

  async createEpisode(episode: Omit<Episode, 'id'>): Promise<Episode> {
    const { data, error } = await supabase
      .from('episodes')
      .insert({
        title: episode.title,
        description: episode.description,
        season: episode.season,
        episode_number: episode.episodeNumber,
        release_date: episode.releaseDate,
      })
      .select()
      .single();

    if (error) throw new Error(`Failed to create episode: ${error.message}`);

    const ep = data as DBEpisode;
    return {
      id: ep.id,
      title: ep.title,
      description: ep.description,
      season: ep.season,
      episodeNumber: ep.episode_number,
      releaseDate: ep.release_date,
    };
  },

  // ==================== POLLS ====================

  async getPolls(): Promise<Poll[]> {
    const { data: polls, error: pollsError } = await supabase
      .from('polls')
      .select('*')
      .order('created_at', { ascending: false });

    if (pollsError) throw new Error(`Failed to fetch polls: ${pollsError.message}`);

    const pollsWithOptions = await Promise.all(
      (polls as DBPoll[]).map(async (poll) => {
        const { data: options, error: optionsError } = await supabase
          .from('poll_options')
          .select('*')
          .eq('poll_id', poll.id)
          .order('id', { ascending: true });

        if (optionsError) throw new Error(`Failed to fetch options: ${optionsError.message}`);

        return {
          id: poll.id,
          episodeId: poll.episode_id,
          question: poll.question,
          createdAt: poll.created_at,
          options: (options as DBPollOption[]).map(opt => ({
            id: opt.id,
            text: opt.text,
            description: opt.description,
            votes: opt.votes,
          })),
        };
      })
    );

    return pollsWithOptions;
  },

  async getPollsByEpisode(episodeId: number): Promise<Poll[]> {
    const { data: polls, error: pollsError } = await supabase
      .from('polls')
      .select('*')
      .eq('episode_id', episodeId)
      .order('created_at', { ascending: false });

    if (pollsError) throw new Error(`Failed to fetch polls: ${pollsError.message}`);

    const pollsWithOptions = await Promise.all(
      (polls as DBPoll[]).map(async (poll) => {
        const { data: options, error: optionsError } = await supabase
          .from('poll_options')
          .select('*')
          .eq('poll_id', poll.id)
          .order('id', { ascending: true });

        if (optionsError) throw new Error(`Failed to fetch options: ${optionsError.message}`);

        return {
          id: poll.id,
          episodeId: poll.episode_id,
          question: poll.question,
          createdAt: poll.created_at,
          options: (options as DBPollOption[]).map(opt => ({
            id: opt.id,
            text: opt.text,
            description: opt.description,
            votes: opt.votes,
          })),
        };
      })
    );

    return pollsWithOptions;
  },

  async getPoll(id: number): Promise<Poll> {
    const { data: poll, error: pollError } = await supabase
      .from('polls')
      .select('*')
      .eq('id', id)
      .single();

    if (pollError) throw new Error(`Failed to fetch poll: ${pollError.message}`);

    const { data: options, error: optionsError } = await supabase
      .from('poll_options')
      .select('*')
      .eq('poll_id', id)
      .order('id', { ascending: true });

    if (optionsError) throw new Error(`Failed to fetch options: ${optionsError.message}`);

    const dbPoll = poll as DBPoll;
    return {
      id: dbPoll.id,
      episodeId: dbPoll.episode_id,
      question: dbPoll.question,
      createdAt: dbPoll.created_at,
      options: (options as DBPollOption[]).map(opt => ({
        id: opt.id,
        text: opt.text,
        description: opt.description,
        votes: opt.votes,
      })),
    };
  },

  async createPoll(pollData: Omit<Poll, 'id'>): Promise<Poll> {
    // Create the poll first
    const { data: poll, error: pollError } = await supabase
      .from('polls')
      .insert({
        episode_id: pollData.episodeId,
        question: pollData.question,
      })
      .select()
      .single();

    if (pollError) throw new Error(`Failed to create poll: ${pollError.message}`);

    const createdPoll = poll as DBPoll;

    // Then create the options
    const optionsToInsert = pollData.options.map(opt => ({
      poll_id: createdPoll.id,
      text: opt.text,
      description: opt.description || null,
      votes: 0,
    }));

    const { data: options, error: optionsError } = await supabase
      .from('poll_options')
      .insert(optionsToInsert)
      .select();

    if (optionsError) throw new Error(`Failed to create poll options: ${optionsError.message}`);

    return {
      id: createdPoll.id,
      episodeId: createdPoll.episode_id,
      question: createdPoll.question,
      createdAt: createdPoll.created_at,
      options: (options as DBPollOption[]).map(opt => ({
        id: opt.id,
        text: opt.text,
        description: opt.description,
        votes: opt.votes,
      })),
    };
  },

  // ==================== VOTING ====================

  async vote(pollId: number, optionId: number): Promise<Poll> {
    // Use the Postgres function to increment vote atomically
    const { error } = await supabase.rpc('increment_vote', {
      option_id: optionId,
    });

    if (error) throw new Error(`Failed to vote: ${error.message}`);

    // Return updated poll data
    return this.getPoll(pollId);
  },
};
