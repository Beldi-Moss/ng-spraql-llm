export interface Payload {
  type: string;
  name: string;
  uri: string;
  label: string;
  domain?: string | null;
  range?: string | null;
  domainUri?: string | null;
  rangeUri?: string | null;
  source: string;
}

export interface MatchItem {
  label: string;
  uri: string;
  type: string;
  name: string;
  payload: Payload;
  score: number;
}

export interface Matches {
  [key: string]: MatchItem[];
}

export interface Extracted {
  classes: string[];
  objectProperties: string[];
  dataTypeProperties: string[];
  literals: string[];
}

export interface ContextFilteredMatches {
  [key: string]: MatchItem[];
}

export interface ContextRemovedMatches {
  [key: string]: MatchItem[];
}

export interface TopSources {
  [source: string]: number;
}

export interface LLMResponse {
  question: string;
  extracted: Extracted;
  matches: Matches;
  context_filtered_matches: ContextFilteredMatches;
  context_removed_matches: ContextRemovedMatches;
  top_sources: TopSources;
  class_paths: any[];
  summarize_class_paths: any[];
  summarize_contextual_class_paths: any[];
  query: string;
}