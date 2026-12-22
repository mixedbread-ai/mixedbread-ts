// File generated from our OpenAPI spec by sdkgen. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as ContentAPI from '../extractions/content';
import * as Shared from '../shared';
import * as FileBatchesAPI from './file-batches';
import * as FilesAPI from './files';
import { APIPromise } from '../../core/api-promise';
import { Cursor, PagePromise, type CursorParams } from '../../core/pagination';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';
import {
  type StoreCopyAndPollHelperParams,
  type StoreHelpers,
  type StorePollHelperParams,
  withStoreHelpers,
} from '../../lib/stores';
import {
  FileBatchCreateParams,
  FileBatchHelpers,
  FileBatchUploadHelperParams,
  FileBatchUploadItem,
  FileBatches,
  StoreFileBatch,
} from './file-batches';
import {
  AudioURLInputChunk,
  FileCreateAndPollHelperParams,
  FileCreateParams,
  FileDeleteParams,
  FileDeleteResponse,
  FileListParams,
  FileListResponse,
  FilePollHelperParams,
  FileRetrieveParams,
  FileUpdateParams,
  FileUploadAndPollHelperParams,
  FileUploadHelperParams,
  Files,
  ImageURLInputChunk,
  StoreFile,
  StoreFileConfig,
  StoreFileHelpers,
  StoreFileStatus,
  TextInputChunk,
  VideoURLInputChunk,
} from './files';
export type { StorePollHelperParams, StoreCopyAndPollHelperParams, StoreHelpers };

export class StoresBase extends APIResource {
  files: FilesAPI.Files = new FilesAPI.Files(this._client);
  fileBatches: FileBatchesAPI.FileBatches = new FileBatchesAPI.FileBatches(this._client);

  /**
   * Create a store
   */
  create(body: StoreCreateParams, options?: RequestOptions): APIPromise<Store> {
    return this._client.post('/v1/stores', { body, ...options });
  }

  /**
   * Get a store
   */
  retrieve(storeIdentifier: string, options?: RequestOptions): APIPromise<Store> {
    return this._client.get(path`/v1/stores/${storeIdentifier}`, options);
  }

  /**
   * Update a store
   */
  update(storeIdentifier: string, body: StoreUpdateParams, options?: RequestOptions): APIPromise<Store> {
    return this._client.put(path`/v1/stores/${storeIdentifier}`, { body, ...options });
  }

  /**
   * List stores
   */
  list(
    query: StoreListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<StoresCursor, Store> {
    return this._client.getAPIList('/v1/stores', Cursor<Store>, { query, ...options });
  }

  /**
   * Delete a store
   */
  delete(storeIdentifier: string, options?: RequestOptions): APIPromise<StoreDeleteResponse> {
    return this._client.delete(path`/v1/stores/${storeIdentifier}`, options);
  }

  /**
   * Copy a store
   */
  copy(storeIdentifier: string, body: StoreCopyParams, options?: RequestOptions): APIPromise<Store> {
    return this._client.post(path`/v1/stores/${storeIdentifier}/copy`, { body, ...options });
  }

  /**
   * Decide typed questions from store evidence
   */
  decide(body: StoreDecideParams, options?: RequestOptions): APIPromise<StoreDecideResponse> {
    return this._client.post('/v1/stores/decide', { body, ...options });
  }

  /**
   * Match store chunks against a regular expression
   */
  grep(params: StoreGrepParams, options?: RequestOptions): APIPromise<StoreGrepResponse> {
    const { 'X-Mxbai-Tool-Ticket': xMxbaiToolTicket, ...body } = params;
    return this._client.post('/v1/stores/grep', {
      body,
      ...options,
      headers: buildHeaders([{ 'X-Mxbai-Tool-Ticket': xMxbaiToolTicket }, options?.headers]),
    });
  }

  /**
   * List store chunks by metadata filter and numeric ranking
   */
  listChunks(body: StoreListChunksParams, options?: RequestOptions): APIPromise<StoreListChunksResponse> {
    return this._client.post('/v1/stores/list-chunks', { body, ...options });
  }

  /**
   * Get metadata facets
   */
  metadataFacets(
    body: StoreMetadataFacetsParams,
    options?: RequestOptions,
  ): APIPromise<StoreMetadataFacetsResponse> {
    return this._client.post('/v1/stores/metadata-facets', { body, ...options });
  }

  /**
   * Question answering
   */
  questionAnswering(
    body: StoreQuestionAnsweringParams,
    options?: RequestOptions,
  ): APIPromise<StoreQuestionAnsweringResponse> {
    return this._client.post('/v1/stores/question-answering', { body, ...options });
  }

  /**
   * Perform semantic search across store chunks
   */
  search(params: StoreSearchParams, options?: RequestOptions): APIPromise<StoreSearchResponse> {
    const { 'X-Mxbai-Tool-Ticket': xMxbaiToolTicket, ...body } = params;
    return this._client.post('/v1/stores/search', {
      body,
      ...options,
      headers: buildHeaders([{ 'X-Mxbai-Tool-Ticket': xMxbaiToolTicket }, options?.headers]),
    });
  }
}

export class Stores extends withStoreHelpers(StoresBase) {}

export type StoresCursor = Cursor<Store>;

export interface ScoredVideoURLInputChunk {
  /**
   * position of the chunk in a file
   */
  chunk_index: number;

  /**
   * mime type of the chunk
   */
  mime_type?: string;

  /**
   * metadata of the chunk
   */
  generated_metadata?: ScoredVideoURLInputChunk.GeneratedMetadata | null;

  /**
   * model used for this chunk
   */
  model?: string | null;

  /**
   * score of the chunk
   */
  score: number;

  /**
   * file id
   */
  file_id: string;

  /**
   * filename
   */
  filename: string;

  /**
   * store id
   */
  store_id: string;

  /**
   * external identifier for this file
   */
  external_id?: string | null;

  /**
   * file metadata
   */
  metadata?: unknown;

  /**
   * Presigned URL to download the file this chunk belongs to; null when there is no
   * stored file
   */
  file_url?: string | null;

  /**
   * Input type identifier
   */
  type?: 'video_url';

  /**
   * speech recognition (sr) text of the video
   */
  transcription?: string | null;

  /**
   * LLM-generated context that situates this video chunk within its source file
   */
  context?: string | null;

  /**
   * summary of the video
   */
  summary?: string | null;

  /**
   * Video URL
   */
  video_url?: VideoURL | null;
}

export namespace ScoredVideoURLInputChunk {
  export type GeneratedMetadata =
    | MarkdownChunkGeneratedMetadata
    | TextChunkGeneratedMetadata
    | EmailChunkGeneratedMetadata
    | CsvChunkGeneratedMetadata
    | PdfChunkGeneratedMetadata
    | CodeChunkGeneratedMetadata
    | AudioChunkGeneratedMetadata
    | VideoChunkGeneratedMetadata
    | ImageChunkGeneratedMetadata
    | null;
}

/**
 * Represents an expiration policy for a store.
 */
export interface ExpiresAfter {
  /**
   * Anchor date for the expiration policy
   */
  anchor?: 'last_active_at';

  /**
   * Number of days after which the store expires
   */
  days?: number;
}

export interface ScoredAudioURLInputChunk {
  /**
   * position of the chunk in a file
   */
  chunk_index: number;

  /**
   * mime type of the chunk
   */
  mime_type?: string;

  /**
   * metadata of the chunk
   */
  generated_metadata?: ScoredAudioURLInputChunk.GeneratedMetadata | null;

  /**
   * model used for this chunk
   */
  model?: string | null;

  /**
   * score of the chunk
   */
  score: number;

  /**
   * file id
   */
  file_id: string;

  /**
   * filename
   */
  filename: string;

  /**
   * store id
   */
  store_id: string;

  /**
   * external identifier for this file
   */
  external_id?: string | null;

  /**
   * file metadata
   */
  metadata?: unknown;

  /**
   * Presigned URL to download the file this chunk belongs to; null when there is no
   * stored file
   */
  file_url?: string | null;

  /**
   * Input type identifier
   */
  type?: 'audio_url';

  /**
   * speech recognition (sr) text of the audio
   */
  transcription?: string | null;

  /**
   * LLM-generated context that situates this audio chunk within its source file
   */
  context?: string | null;

  /**
   * summary of the audio
   */
  summary?: string | null;

  /**
   * Audio URL
   */
  audio_url?: AudioURL | null;

  /**
   * The sampling rate of the audio.
   */
  sampling_rate: number;
}

export namespace ScoredAudioURLInputChunk {
  export type GeneratedMetadata =
    | MarkdownChunkGeneratedMetadata
    | TextChunkGeneratedMetadata
    | EmailChunkGeneratedMetadata
    | CsvChunkGeneratedMetadata
    | PdfChunkGeneratedMetadata
    | CodeChunkGeneratedMetadata
    | AudioChunkGeneratedMetadata
    | VideoChunkGeneratedMetadata
    | ImageChunkGeneratedMetadata
    | null;
}

export interface ScoredImageURLInputChunk {
  /**
   * position of the chunk in a file
   */
  chunk_index: number;

  /**
   * mime type of the chunk
   */
  mime_type?: string;

  /**
   * metadata of the chunk
   */
  generated_metadata?: ScoredImageURLInputChunk.GeneratedMetadata | null;

  /**
   * model used for this chunk
   */
  model?: string | null;

  /**
   * score of the chunk
   */
  score: number;

  /**
   * file id
   */
  file_id: string;

  /**
   * filename
   */
  filename: string;

  /**
   * store id
   */
  store_id: string;

  /**
   * external identifier for this file
   */
  external_id?: string | null;

  /**
   * file metadata
   */
  metadata?: unknown;

  /**
   * Presigned URL to download the file this chunk belongs to; null when there is no
   * stored file
   */
  file_url?: string | null;

  /**
   * Input type identifier
   */
  type?: 'image_url';

  /**
   * ocr text of the image
   */
  ocr_text?: string | null;

  /**
   * LLM-generated context that situates this image within its source document
   */
  context?: string | null;

  /**
   * summary of the image
   */
  summary?: string | null;

  /**
   * Image URL
   */
  image_url?: ImageURLOutput | null;
}

export namespace ScoredImageURLInputChunk {
  export type GeneratedMetadata =
    | MarkdownChunkGeneratedMetadata
    | TextChunkGeneratedMetadata
    | EmailChunkGeneratedMetadata
    | CsvChunkGeneratedMetadata
    | PdfChunkGeneratedMetadata
    | CodeChunkGeneratedMetadata
    | AudioChunkGeneratedMetadata
    | VideoChunkGeneratedMetadata
    | ImageChunkGeneratedMetadata
    | null;
}

export interface ScoredTextInputChunk {
  /**
   * position of the chunk in a file
   */
  chunk_index: number;

  /**
   * mime type of the chunk
   */
  mime_type?: string;

  /**
   * metadata of the chunk
   */
  generated_metadata?: ScoredTextInputChunk.GeneratedMetadata | null;

  /**
   * model used for this chunk
   */
  model?: string | null;

  /**
   * score of the chunk
   */
  score: number;

  /**
   * file id
   */
  file_id: string;

  /**
   * filename
   */
  filename: string;

  /**
   * store id
   */
  store_id: string;

  /**
   * external identifier for this file
   */
  external_id?: string | null;

  /**
   * file metadata
   */
  metadata?: unknown;

  /**
   * Presigned URL to download the file this chunk belongs to; null when there is no
   * stored file
   */
  file_url?: string | null;

  /**
   * Input type identifier
   */
  type?: 'text';

  /**
   * The offset of the text in the file relative to the start of the file.
   */
  offset?: number;

  /**
   * Text content
   */
  text?: string | null;

  /**
   * LLM-generated context that situates this chunk within its source document
   */
  context?: string | null;

  /**
   * summary of the text chunk
   */
  summary?: string | null;
}

export namespace ScoredTextInputChunk {
  export type GeneratedMetadata =
    | MarkdownChunkGeneratedMetadata
    | TextChunkGeneratedMetadata
    | EmailChunkGeneratedMetadata
    | CsvChunkGeneratedMetadata
    | PdfChunkGeneratedMetadata
    | CodeChunkGeneratedMetadata
    | AudioChunkGeneratedMetadata
    | VideoChunkGeneratedMetadata
    | ImageChunkGeneratedMetadata
    | null;
}

/**
 * Model representing a store with its base configuration.
 */
export interface Store {
  /**
   * Unique identifier for the store
   */
  id: string;

  /**
   * Name of the store
   */
  name: string;

  /**
   * Detailed description of the store's purpose and contents
   */
  description?: string | null;

  /**
   * Whether the store can be accessed by anyone with valid login credentials
   */
  is_public: boolean;

  /**
   * The license under which the store's content may be used
   */
  license?: string | null;

  /**
   * Additional metadata associated with the store
   */
  metadata?: unknown;

  /**
   * Tags that organize the store and scope access to it
   */
  tags: Array<string>;

  /**
   * Configuration settings for the store
   */
  config?: StoreConfig | null;

  /**
   * Customer bucket backing this store's storage; null = platform default
   */
  bucket_id?: string | null;

  /**
   * Counts of files in different states
   */
  file_counts: FileCounts;

  /**
   * Optional expiration policy
   */
  expires_after?: ExpiresAfter | null;

  /**
   * Processing status of the store
   */
  status: 'expired' | 'in_progress' | 'completed' | 'failed';

  /**
   * Timestamp when the store was created
   */
  created_at: string;

  /**
   * Timestamp when the store was last updated
   */
  updated_at: string;

  /**
   * Timestamp when the store was last used
   */
  last_active_at?: string | null;

  /**
   * Total storage usage in bytes
   */
  usage_bytes: number;

  /**
   * Total storage usage in tokens
   */
  usage_tokens: number;

  /**
   * Optional expiration timestamp for the store
   */
  expires_at?: string | null;

  /**
   * Set while the store is being copied from or into, and when a copy into it failed
   */
  copy_state?: Store.CopyState | null;

  /**
   * Type of the object
   */
  object: 'store';
}

export namespace Store {
  /**
   * Set while the store is being copied from or into, and when a copy into it failed
   */
  export interface CopyState {
    /**
     * Whether this store is the source or the target of the copy
     */
    role: 'source' | 'target';

    /**
     * Status of the copy
     */
    status: 'in_progress' | 'failed';

    /**
     * ID of the other store of the copy
     */
    peer_store_id: string;

    /**
     * When the copy started
     */
    started_at: string;

    /**
     * Why the copy failed
     */
    error?: string | null;
  }
}

/**
 * Options for configuring store chunk searches.
 */
export interface StoreChunkSearchOptions {
  /**
   * Minimum similarity score threshold
   */
  score_threshold?: number;

  /**
   * Whether to rewrite the query. Ignored when agentic is enabled (the agent handles
   * query decomposition).
   */
  rewrite_query?: boolean;

  /**
   * Whether to rerank results and optional reranking configuration. Ignored when
   * agentic is enabled (the agent handles ranking).
   */
  rerank?: StoreChunkSearchOptions.Rerank | null;

  /**
   * Whether to use agentic multi-query search with automatic query decomposition and
   * ranking. When enabled, rewrite_query and rerank options are ignored.
   */
  agentic?: StoreChunkSearchOptions.Agentic | null;

  /**
   * Whether to return file metadata
   */
  return_metadata?: boolean;

  /**
   * Keep at most `per_value` results per value of a field, e.g. the best chunk per
   * file. Returns up to `top_k` results, fewer when the candidates hold fewer
   * distinct values. Not supported with agentic search or the web store.
   */
  distinct?: SearchDistinct | null;

  /**
   * Number of chunks each store contributes to the results. Not supported with
   * agentic search or the web store.
   */
  candidates_per_store?: number | null;
}

export namespace StoreChunkSearchOptions {
  export type Rerank = boolean | RerankConfig | null;

  export type Agentic = boolean | AgenticSearchConfig | null;
}

export interface MarkdownChunkGeneratedMetadata {
  type?: 'markdown';

  file_type?: 'text/markdown';

  language?: string | null;

  word_count?: number | null;

  file_size?: number | null;

  chunk_headings?: Array<MarkdownHeading>;

  heading_context?: Array<MarkdownHeading>;

  start_line?: number;

  num_lines?: number;

  file_extension?: string | null;

  /**
   * The document's frontmatter; when none was parsed, the chunk's extra keys.
   */
  frontmatter?: { [key: string]: unknown };
}

export interface MarkdownHeading {
  level: number;

  text: string;
}

export interface TextChunkGeneratedMetadata {
  type?: 'text';

  file_type?: 'text/plain' | 'message/rfc822';

  language?: string | null;

  word_count?: number | null;

  file_size?: number | null;

  start_line?: number;

  num_lines?: number;

  file_extension?: string | null;
}

export interface EmailChunkGeneratedMetadata {
  type?: 'email';

  file_type?: string;

  language?: string | null;

  word_count?: number | null;

  file_size?: number | null;

  start_line?: number;

  num_lines?: number;

  file_extension?: string | null;

  subject?: string | null;

  from_email?: string | null;

  to_emails?: Array<string>;

  cc_emails?: Array<string>;

  bcc_emails?: Array<string>;

  /**
   * ISO 8601 in UTC, so it sorts and range-filters as a string.
   */
  date?: string | null;

  attachment_names?: Array<string>;
}

export interface CsvChunkGeneratedMetadata {
  type?: 'csv';

  file_type?: 'text/csv';

  language?: string | null;

  word_count?: number | null;

  file_size?: number | null;

  start_line?: number;

  num_lines?: number;

  start_row?: number;

  num_rows?: number;

  file_extension?: string | null;
}

export interface PdfChunkGeneratedMetadata {
  type?: 'pdf';

  file_type?: 'application/pdf';

  total_pages?: number | null;

  total_size?: number | null;

  file_extension?: string | null;

  /**
   * Populated in high-quality mode (also covers slides/word, which parse via PDF).
   */
  layout?: PdfChunkGeneratedMetadata.Layout | null;
}

export namespace PdfChunkGeneratedMetadata {
  /**
   * Populated in high-quality mode (also covers slides/word, which parse via PDF).
   */
  export interface Layout {
    width?: number | null;

    height?: number | null;

    elements?: Array<PdfChunkGeneratedMetadata.LayoutElement>;
  }

  /**
   * A single detected layout element and its location on the page image.
   */
  export interface LayoutElement {
    /**
     * `[x1, y1, x2, y2]` in page-image pixel space.
     */
    bbox: Array<number>;

    /**
     * The element type, e.g. "table", "figure", "text".
     */
    type: string;

    text?: string | null;

    /**
     * The layout detector's finer category (e.g. "caption", "chart"); unset on pages
     * parsed before it existed, and then left out so the stored shape is kept.
     */
    category?: string | null;

    /**
     * A section header's level below the title; unset on pages parsed before it
     * existed.
     */
    heading_level?: number | null;
  }
}

export interface CodeChunkGeneratedMetadata {
  type?: 'code';

  file_type: string;

  language?: string | null;

  word_count?: number | null;

  file_size?: number | null;

  start_line?: number;

  num_lines?: number;

  file_extension?: string | null;
}

export interface AudioChunkGeneratedMetadata {
  type?: 'audio';

  file_type?: string;

  file_size?: number | null;

  total_duration_seconds?: number | null;

  sample_rate?: number | null;

  channels?: number | null;

  audio_format?: number | null;

  bpm?: number | null;

  /**
   * Set when the whole file was transcribed with speaker labels; absent otherwise.
   */
  speakers?: Array<string> | null;

  speaker_count?: number | null;

  speaker_turns?: Array<AudioChunkGeneratedMetadata.SpeakerTurn> | null;

  file_extension?: string | null;
}

export namespace AudioChunkGeneratedMetadata {
  export interface SpeakerTurn {
    speaker?: string | null;

    text: string;

    /**
     * Seconds from the start of the file, like the chunk's own `start_time_seconds`.
     */
    start_time_seconds?: number | null;

    end_time_seconds?: number | null;
  }
}

export interface VideoChunkGeneratedMetadata {
  type?: 'video';

  file_type?: string;

  file_size?: number | null;

  total_duration_seconds?: number | null;

  fps?: number | null;

  width?: number | null;

  height?: number | null;

  frame_count?: number | null;

  has_audio_stream?: boolean;

  bpm?: number | null;

  /**
   * Set when the whole file was transcribed with speaker labels; absent otherwise.
   */
  speakers?: Array<string> | null;

  speaker_count?: number | null;

  speaker_turns?: Array<VideoChunkGeneratedMetadata.SpeakerTurn> | null;

  file_extension?: string | null;
}

export namespace VideoChunkGeneratedMetadata {
  export interface SpeakerTurn {
    speaker?: string | null;

    text: string;

    /**
     * Seconds from the start of the file, like the chunk's own `start_time_seconds`.
     */
    start_time_seconds?: number | null;

    end_time_seconds?: number | null;
  }
}

export interface ImageChunkGeneratedMetadata {
  type?: 'image';

  file_type?: string;

  file_size?: number | null;

  width?: number | null;

  height?: number | null;

  file_extension?: string | null;

  /**
   * Populated in high-quality mode.
   */
  layout?: ImageChunkGeneratedMetadata.Layout | null;
}

export namespace ImageChunkGeneratedMetadata {
  /**
   * Populated in high-quality mode.
   */
  export interface Layout {
    width?: number | null;

    height?: number | null;

    elements?: Array<ImageChunkGeneratedMetadata.LayoutElement>;
  }

  /**
   * A single detected layout element and its location on the page image.
   */
  export interface LayoutElement {
    /**
     * `[x1, y1, x2, y2]` in page-image pixel space.
     */
    bbox: Array<number>;

    /**
     * The element type, e.g. "table", "figure", "text".
     */
    type: string;

    text?: string | null;

    /**
     * The layout detector's finer category (e.g. "caption", "chart"); unset on pages
     * parsed before it existed, and then left out so the stored shape is kept.
     */
    category?: string | null;

    /**
     * A section header's level below the title; unset on pages parsed before it
     * existed.
     */
    heading_level?: number | null;
  }
}

export interface AudioURL {
  /**
   * The audio URL. Can be either a URL or a Data URI.
   */
  url: string;
}

/**
 * Model for image URL validation.
 */
export interface ImageURLOutput {
  /**
   * The image URL. Can be either a URL or a Data URI.
   */
  url: string;

  /**
   * The image format/mimetype
   */
  format?: string;
}

export interface VideoURL {
  /**
   * The video URL. Can be either a URL or a Data URI.
   */
  url: string;
}

/**
 * Configuration for a store. Unknown keys of the stored config (the copy marker,
 * the removed learned-scoring-function keys) are ignored.
 */
export interface StoreConfig {
  /**
   * Contextualize files with metadata
   */
  contextualization?: StoreConfig.Contextualization;

  /**
   * Whether Mixedbread may move the store to a newer embedding model when it
   * upgrades stores. Turn it off to keep the store's model; a store whose model is
   * retired is moved anyway.
   */
  auto_update_model?: boolean;
}

export namespace StoreConfig {
  export type Contextualization = boolean | ContextualizationConfig;
}

export interface ContextualizationConfig {
  /**
   * Include all metadata or specific fields in the contextualization. Supports dot
   * notation for nested fields (e.g., 'author.name'). When True, all metadata is
   * included (flattened). When a list, only specified fields are included.
   */
  with_metadata?: boolean | Array<string>;

  /**
   * Use an LLM to generate a short context for each chunk that situates it within
   * the full document, improving retrieval accuracy.
   */
  with_file_context?: boolean;
}

/**
 * Tracks counts of files in different states within a store.
 */
export interface FileCounts {
  /**
   * Number of files waiting to be processed
   */
  pending: number;

  /**
   * Number of files currently being processed
   */
  in_progress: number;

  /**
   * Number of files whose processing was cancelled
   */
  cancelled: number;

  /**
   * Number of successfully processed files
   */
  completed: number;

  /**
   * Number of files that failed processing
   */
  failed: number;

  /**
   * Total number of files
   */
  total: number;
}

/**
 * Represents a reranking configuration.
 */
export interface RerankConfig {
  /**
   * The name of the reranking model
   */
  model?: string;

  /**
   * Whether to include metadata in the reranked results
   */
  with_metadata?: boolean | Array<string>;

  /**
   * Maximum number of results to return after reranking. If None, returns all
   * reranked results.
   */
  top_k?: number | null;
}

/**
 * Configuration for agentic multi-query search.
 */
export interface AgenticSearchConfig {
  /**
   * Maximum number of search rounds
   */
  max_rounds?: number;

  /**
   * Maximum queries per round
   */
  queries_per_round?: number;

  /**
   * Whether the agent returns the top_k most relevant chunks it found instead of
   * only the chunks it judged relevant. When omitted or null, it is true whenever
   * top_k is set. Requires an explicit top_k when true.
   */
  strict_top_k?: boolean | null;

  /**
   * Controls when retrieved image content is provided to the agent. `auto` sends
   * images only when no OCR text or summary is available, `never` disables image
   * content, and `always` sends image content when available. Currently not
   * forwarded: the search agent runs without image content.
   */
  media_content?: 'auto' | 'never' | 'always';

  /**
   * Additional custom instructions (followed only when not in conflict with existing
   * rules)
   */
  instructions?: string | null;

  /**
   * Internal: when set, the response includes a `trace` field with the full
   * tool-call timeline. Used by the Mixedbread playground; not part of the
   * documented public API.
   */
  verbose?: boolean;
}

/**
 * Keep at most `per_value` results per value of a field.
 */
export interface SearchDistinct {
  /**
   * Field whose values must differ between results, named like a filter key:
   * `file_id` for one result per file, `user_id` for a metadata field,
   * `generated_metadata.<key>`. Results without the field are always kept. Only
   * Wholembed V4 stores support it.
   */
  field: string;

  /**
   * Results kept per field value
   */
  per_value?: number;
}

/**
 * Response model for store deletion.
 */
export interface StoreDeleteResponse {
  /**
   * ID of the deleted store
   */
  id: string;

  /**
   * Whether the deletion was successful
   */
  deleted: boolean;

  /**
   * Type of the deleted object
   */
  object: 'store';
}

/**
 * The decisions and their token usage.
 */
export interface StoreDecideResponse {
  /**
   * The answers, keyed by question name
   */
  answers: { [key: string]: StoreDecideResponse.AnswersValue };

  /**
   * Tokens the decision model read and wrote
   */
  usage: Shared.Usage;
}

export namespace StoreDecideResponse {
  /**
   * The answers, keyed by question name
   */
  export interface AnswersValueDecisionNoulAnswer {
    /**
     * Whether the store settles the question: act on the answer only when 'grounded';
     * 'not_found' means the store doesn't contain the answer, 'conflicting' that its
     * documents disagree
     */
    grounding?: 'grounded' | 'not_found' | 'conflicting' | null;

    /**
     * The chunks retrieved for this question, most relevant first
     */
    sources?: Array<StoreDecideResponse.AnswersValueDecisionNoulAnswerSource>;

    type: 'noul';

    /**
     * Probability that the statement is true
     */
    noul: number;
  }

  export type AnswersValueDecisionNoulAnswerSource =
    | ScoredTextInputChunk
    | ScoredImageURLInputChunk
    | ScoredAudioURLInputChunk
    | ScoredVideoURLInputChunk;

  /**
   * The answers, keyed by question name
   */
  export interface AnswersValueDecisionChoiceAnswer {
    /**
     * Whether the store settles the question: act on the answer only when 'grounded';
     * 'not_found' means the store doesn't contain the answer, 'conflicting' that its
     * documents disagree
     */
    grounding?: 'grounded' | 'not_found' | 'conflicting' | null;

    /**
     * The chunks retrieved for this question, most relevant first
     */
    sources?: Array<StoreDecideResponse.AnswersValueDecisionChoiceAnswerSource>;

    type: 'choice';

    /**
     * The most likely option
     */
    choice: string;

    /**
     * Probability of each option
     */
    probabilities: { [key: string]: number };

    /**
     * Confidence in the chosen option
     */
    confidence?: number | null;
  }

  export type AnswersValueDecisionChoiceAnswerSource =
    | ScoredTextInputChunk
    | ScoredImageURLInputChunk
    | ScoredAudioURLInputChunk
    | ScoredVideoURLInputChunk;

  /**
   * The answers, keyed by question name
   */
  export interface AnswersValueDecisionScoreAnswer {
    /**
     * Whether the store settles the question: act on the answer only when 'grounded';
     * 'not_found' means the store doesn't contain the answer, 'conflicting' that its
     * documents disagree
     */
    grounding?: 'grounded' | 'not_found' | 'conflicting' | null;

    /**
     * The chunks retrieved for this question, most relevant first
     */
    sources?: Array<StoreDecideResponse.AnswersValueDecisionScoreAnswerSource>;

    type: 'score';

    /**
     * Probability-weighted mean of the zero-based level indices
     */
    score: number;

    /**
     * Each level, keyed by its index
     */
    legend: { [key: string]: string };

    /**
     * Probability of each level, keyed by its index
     */
    probabilities: { [key: string]: number };

    /**
     * Confidence in the score
     */
    confidence?: number | null;
  }

  export type AnswersValueDecisionScoreAnswerSource =
    | ScoredTextInputChunk
    | ScoredImageURLInputChunk
    | ScoredAudioURLInputChunk
    | ScoredVideoURLInputChunk;

  /**
   * The answers, keyed by question name
   */
  export interface AnswersValueDecisionRefusalAnswer {
    /**
     * Whether the store settles the question: act on the answer only when 'grounded';
     * 'not_found' means the store doesn't contain the answer, 'conflicting' that its
     * documents disagree
     */
    grounding?: 'grounded' | 'not_found' | 'conflicting' | null;

    /**
     * The chunks retrieved for this question, most relevant first
     */
    sources?: Array<StoreDecideResponse.AnswersValueDecisionRefusalAnswerSource>;

    type: 'refusal';
  }

  export type AnswersValueDecisionRefusalAnswerSource =
    | ScoredTextInputChunk
    | ScoredImageURLInputChunk
    | ScoredAudioURLInputChunk
    | ScoredVideoURLInputChunk;

  export type AnswersValue =
    | StoreDecideResponse.AnswersValueDecisionNoulAnswer
    | StoreDecideResponse.AnswersValueDecisionChoiceAnswer
    | StoreDecideResponse.AnswersValueDecisionScoreAnswer
    | StoreDecideResponse.AnswersValueDecisionRefusalAnswer;
}

/**
 * The grep response.
 */
export interface StoreGrepResponse {
  /**
   * The object type of the response
   */
  object: 'list';

  /**
   * The list of chunks matching the pattern
   */
  data: Array<StoreGrepResponse.Data>;
}

export namespace StoreGrepResponse {
  export type Data =
    | ScoredTextInputChunk
    | ScoredImageURLInputChunk
    | ScoredAudioURLInputChunk
    | ScoredVideoURLInputChunk;
}

/**
 * The chunk listing response.
 */
export interface StoreListChunksResponse {
  /**
   * The object type of the response
   */
  object: 'list';

  /**
   * The list of chunks matching the metadata filters
   */
  data: Array<StoreListChunksResponse.Data>;
}

export namespace StoreListChunksResponse {
  export type Data =
    | ScoredTextInputChunk
    | ScoredImageURLInputChunk
    | ScoredAudioURLInputChunk
    | ScoredVideoURLInputChunk;
}

/**
 * Metadata facets, keyed by field.
 */
export interface StoreMetadataFacetsResponse {
  /**
   * Metadata facets
   */
  facets: { [key: string]: { [key: string]: unknown } };
}

/**
 * Results from a question answering operation.
 */
export interface StoreQuestionAnsweringResponse {
  /**
   * The answer generated by the LLM
   */
  answer: string;

  /**
   * Source documents used to generate the answer
   */
  sources: Array<StoreQuestionAnsweringResponse.Source>;
}

export namespace StoreQuestionAnsweringResponse {
  export type Source =
    | ScoredTextInputChunk
    | ScoredImageURLInputChunk
    | ScoredAudioURLInputChunk
    | ScoredVideoURLInputChunk;
}

/**
 * The search response.
 */
export interface StoreSearchResponse {
  /**
   * The object type of the response
   */
  object: 'list';

  /**
   * The list of scored store file chunks
   */
  data: Array<StoreSearchResponse.Data>;
}

export namespace StoreSearchResponse {
  export type Data =
    | ScoredTextInputChunk
    | ScoredImageURLInputChunk
    | ScoredAudioURLInputChunk
    | ScoredVideoURLInputChunk;
}

export interface StoreCreateParams {
  /**
   * Name for the new store. Can only contain lowercase letters, numbers, periods
   * (.), and hyphens (-).
   */
  name: string;

  /**
   * Description of the store
   */
  description?: string | null;

  /**
   * Whether the store can be accessed by anyone with valid login credentials
   */
  is_public?: boolean;

  /**
   * The license under which the store's content may be used
   */
  license?: string | null;

  /**
   * Represents an expiration policy for a store.
   */
  expires_after?: ExpiresAfter | null;

  /**
   * Optional metadata key-value pairs
   */
  metadata?: unknown;

  /**
   * Tags to organize the store and scope access to it. Each tag is trimmed,
   * lowercased and deduplicated.
   */
  tags?: Array<string>;

  /**
   * Configuration for a store.
   */
  config?: StoreConfig | null;

  /**
   * Optional list of file IDs
   */
  file_ids?: Array<string> | null;
}

export interface StoreUpdateParams {
  /**
   * New name for the store. Can only contain lowercase letters, numbers, periods
   * (.), and hyphens (-).
   */
  name?: string | null;

  /**
   * New description
   */
  description?: string | null;

  /**
   * Whether the store can be accessed by anyone with valid login credentials
   */
  is_public?: boolean | null;

  /**
   * The license under which the store's content may be used
   */
  license?: string | null;

  /**
   * Represents an expiration policy for a store.
   */
  expires_after?: ExpiresAfter | null;

  /**
   * Optional metadata key-value pairs
   */
  metadata?: unknown;

  /**
   * Replaces the store's tags when set. Each tag is trimmed, lowercased and
   * deduplicated.
   */
  tags?: Array<string> | null;

  /**
   * Changes the store's configuration; settings left out keep their value.
   */
  config?: StoreUpdateParams.Config | null;
}

export namespace StoreUpdateParams {
  /**
   * Changes the store's configuration; settings left out keep their value.
   */
  export interface Config {
    /**
     * Whether Mixedbread may move the store to a newer embedding model when it
     * upgrades stores. Turn it off to keep the store's model; a store whose model is
     * retired is moved anyway.
     */
    auto_update_model?: boolean | null;
  }
}

export interface StoreListParams extends CursorParams {
  /**
   * Search query for fuzzy matching over name and description fields
   */
  q?: string | null;

  /**
   * Only return stores that carry every one of these tags
   */
  tags?: Array<string> | null;

  /**
   * `true` returns only stores an integration manages, `false` only the others:
   * stores you create and stores several integration connections feed
   */
  managed?: boolean | null;
}

export interface StoreCopyParams {
  /**
   * Name of the new store. Can only contain lowercase letters, numbers, periods (.),
   * and hyphens (-).
   */
  name: string;

  /**
   * Description of the new store; the source's when omitted
   */
  description?: string | null;

  /**
   * Metadata of the new store; the source's when omitted
   */
  metadata?: unknown;

  /**
   * Tags of the new store; the source's when omitted
   */
  tags?: Array<string> | null;
}

export interface StoreDecideParams {
  /**
   * IDs or names of stores
   */
  store_identifiers: Array<string>;

  /**
   * Optional filter conditions
   */
  filters?: StoreDecideParams.Filters | null;

  /**
   * Optional list of file IDs to filter chunks by (inclusion filter)
   */
  file_ids?: Array<unknown> | Array<string> | null;

  /**
   * Number of chunks retrieved for each question
   */
  top_k?: number;

  /**
   * Search configuration options; reranking is on unless disabled
   */
  search_options?: StoreChunkSearchOptions;

  /**
   * Context shared by all questions: a text, an object or a list of texts.
   */
  state?: string | { [key: string]: unknown } | Array<string> | null;

  /**
   * The questions, keyed by name
   */
  questions: { [key: string]: StoreDecideParams.QuestionsValue };
}

export namespace StoreDecideParams {
  export type FiltersUnionMember2 = Shared.SearchFilter | Shared.SearchFilterCondition;

  export type Filters =
    | Shared.SearchFilter
    | Shared.SearchFilterCondition
    | Array<StoreDecideParams.FiltersUnionMember2>
    | null;

  /**
   * The questions, keyed by name
   */
  export interface QuestionsValueDecisionNoulQuestion {
    type: 'noul';

    /**
     * The statement or question to decide, about the state and the stores' contents
     */
    instructions: string;
  }

  /**
   * The questions, keyed by name
   */
  export interface QuestionsValueDecisionChoiceQuestion {
    type: 'choice';

    /**
     * The statement or question to decide, about the state and the stores' contents
     */
    instructions: string;

    /**
     * Each option, mapped to a description of when it applies
     */
    criteria: { [key: string]: string };
  }

  /**
   * The questions, keyed by name
   */
  export interface QuestionsValueDecisionScoreQuestion {
    type: 'score';

    /**
     * The statement or question to decide, about the state and the stores' contents
     */
    instructions: string;

    /**
     * Ordered levels, lowest first, each with a concrete description
     */
    criteria: Array<string>;
  }

  export type QuestionsValue =
    | StoreDecideParams.QuestionsValueDecisionNoulQuestion
    | StoreDecideParams.QuestionsValueDecisionChoiceQuestion
    | StoreDecideParams.QuestionsValueDecisionScoreQuestion;
}

export interface StoreGrepParams {
  /**
   * Header param: Ticket from a chat completion's `tool_tickets`, proving this call
   * runs a tool call that completion asked for. Redeems once, and bills the
   * operation at the discounted agent rate.
   */
  'X-Mxbai-Tool-Ticket'?: string;

  /**
   * Body param: IDs or names of stores
   */
  store_identifiers: Array<string>;

  /**
   * Body param: Optional filter conditions
   */
  filters?: StoreGrepParams.Filters | null;

  /**
   * Body param: Optional list of file IDs to filter chunks by (inclusion filter)
   */
  file_ids?: Array<unknown> | Array<string> | null;

  /**
   * Body param: Number of results to return
   */
  top_k?: number;

  /**
   * Body param: RE2 regular expression matched against chunk content.
   */
  pattern: string;

  /**
   * Body param: Chunk content groups to match against: `text` (original text) and/or
   * `generated` (OCR, transcription and summary).
   */
  targets?: Array<'text' | 'generated'>;

  /**
   * Body param: Whether the pattern is case-sensitive
   */
  case_sensitive?: boolean;

  /**
   * Body param: Whether to return file metadata
   */
  return_metadata?: boolean;
}

export namespace StoreGrepParams {
  export type FiltersUnionMember2 = Shared.SearchFilter | Shared.SearchFilterCondition;

  export type Filters =
    | Shared.SearchFilter
    | Shared.SearchFilterCondition
    | Array<StoreGrepParams.FiltersUnionMember2>
    | null;
}

export interface StoreListChunksParams {
  /**
   * IDs or names of stores
   */
  store_identifiers: Array<string>;

  /**
   * Optional filter conditions
   */
  filters?: StoreListChunksParams.Filters | null;

  /**
   * Optional list of file IDs to filter chunks by (inclusion filter)
   */
  file_ids?: Array<unknown> | Array<string> | null;

  /**
   * Number of results to return
   */
  top_k?: number;

  /**
   * Optional sort applied to the returned chunks. Pass a metadata field path or a
   * tuple of (field path, ascending). Unprefixed dot paths target file metadata;
   * generated_metadata.* targets chunk metadata.
   */
  sort_by?: string | Array<unknown> | null;

  /**
   * Search configuration options
   */
  search_options?: StoreChunkSearchOptions;
}

export namespace StoreListChunksParams {
  export type FiltersUnionMember2 = Shared.SearchFilter | Shared.SearchFilterCondition;

  export type Filters =
    | Shared.SearchFilter
    | Shared.SearchFilterCondition
    | Array<StoreListChunksParams.FiltersUnionMember2>
    | null;
}

export interface StoreMetadataFacetsParams {
  /**
   * IDs or names of stores
   */
  store_identifiers: Array<string>;

  /**
   * Optional filter conditions
   */
  filters?: StoreMetadataFacetsParams.Filters | null;

  /**
   * Optional list of file IDs to filter chunks by (inclusion filter)
   */
  file_ids?: Array<unknown> | Array<string> | null;

  /**
   * Search query text
   */
  query?: string | null;

  /**
   * Number of results to return
   */
  top_k?: number;

  /**
   * Search configuration options
   */
  search_options?: StoreChunkSearchOptions;

  /**
   * Optional list of facets to return. Use dot for nested fields.
   */
  facets?: Array<string> | null;

  /**
   * Maximum number of distinct metadata fields (keys) to return.
   */
  max_fields?: number;

  /**
   * Maximum number of distinct values returned per field, ranked by count.
   */
  max_values_per_field?: number;

  /**
   * Maximum number of store files scanned to compute facets.
   */
  max_files?: number;
}

export namespace StoreMetadataFacetsParams {
  export type FiltersUnionMember2 = Shared.SearchFilter | Shared.SearchFilterCondition;

  export type Filters =
    | Shared.SearchFilter
    | Shared.SearchFilterCondition
    | Array<StoreMetadataFacetsParams.FiltersUnionMember2>
    | null;
}

export interface StoreQuestionAnsweringParams {
  /**
   * IDs or names of stores
   */
  store_identifiers: Array<string>;

  /**
   * Optional filter conditions
   */
  filters?: StoreQuestionAnsweringParams.Filters | null;

  /**
   * Optional list of file IDs to filter chunks by (inclusion filter)
   */
  file_ids?: Array<unknown> | Array<string> | null;

  /**
   * Question to answer. If not provided, the question will be extracted from the
   * passed messages.
   */
  query?: string;

  /**
   * Maximum number of results to return.
   */
  top_k?: number | null;

  /**
   * Search configuration options
   */
  search_options?: StoreChunkSearchOptions;

  /**
   * Whether to stream the answer
   */
  stream?: boolean;

  /**
   * Additional custom instructions (followed only when not in conflict with existing
   * rules)
   */
  instructions?: string | null;

  /**
   * Question answering configuration options
   */
  qa_options?: StoreQuestionAnsweringParams.QaOptions;
}

export namespace StoreQuestionAnsweringParams {
  export type FiltersUnionMember2 = Shared.SearchFilter | Shared.SearchFilterCondition;

  export type Filters =
    | Shared.SearchFilter
    | Shared.SearchFilterCondition
    | Array<StoreQuestionAnsweringParams.FiltersUnionMember2>
    | null;

  /**
   * Question answering configuration options
   */
  export interface QaOptions {
    /**
     * Whether to use citations
     */
    cite?: boolean;

    /**
     * Whether to use multimodal context
     */
    multimodal?: boolean;
  }
}

export interface StoreSearchParams {
  /**
   * Header param: Ticket from a chat completion's `tool_tickets`, proving this call
   * runs a tool call that completion asked for. Redeems once, and bills the
   * operation at the discounted agent rate.
   */
  'X-Mxbai-Tool-Ticket'?: string;

  /**
   * Body param: IDs or names of stores
   */
  store_identifiers: Array<string>;

  /**
   * Body param: Optional filter conditions
   */
  filters?: StoreSearchParams.Filters | null;

  /**
   * Body param: Optional list of file IDs to filter chunks by (inclusion filter)
   */
  file_ids?: Array<unknown> | Array<string> | null;

  /**
   * Body param: Search query text
   */
  query: StoreSearchParams.Query;

  /**
   * Body param: Maximum number of results to return. When omitted or null, agentic
   * search returns all chunks selected by the agent without a final-result cap;
   * non-agentic search returns up to 10. Required when strict_top_k is true.
   */
  top_k?: number | null;

  /**
   * Body param: Search configuration options
   */
  search_options?: StoreChunkSearchOptions;

  /**
   * Body param: Whether to stream the agentic search results.
   */
  stream?: boolean;
}

export namespace StoreSearchParams {
  export type FiltersUnionMember2 = Shared.SearchFilter | Shared.SearchFilterCondition;

  export type Filters =
    | Shared.SearchFilter
    | Shared.SearchFilterCondition
    | Array<StoreSearchParams.FiltersUnionMember2>
    | null;

  export type Query = string | ContentAPI.ImageURLInput | ContentAPI.TextInput;
}

Stores.Files = Files;
Stores.FileBatches = FileBatches;

export declare namespace Stores {
  export {
    type ScoredVideoURLInputChunk as ScoredVideoURLInputChunk,
    type ExpiresAfter as ExpiresAfter,
    type ScoredAudioURLInputChunk as ScoredAudioURLInputChunk,
    type ScoredImageURLInputChunk as ScoredImageURLInputChunk,
    type ScoredTextInputChunk as ScoredTextInputChunk,
    type Store as Store,
    type StoreChunkSearchOptions as StoreChunkSearchOptions,
    type MarkdownChunkGeneratedMetadata as MarkdownChunkGeneratedMetadata,
    type MarkdownHeading as MarkdownHeading,
    type TextChunkGeneratedMetadata as TextChunkGeneratedMetadata,
    type EmailChunkGeneratedMetadata as EmailChunkGeneratedMetadata,
    type CsvChunkGeneratedMetadata as CsvChunkGeneratedMetadata,
    type PdfChunkGeneratedMetadata as PdfChunkGeneratedMetadata,
    type CodeChunkGeneratedMetadata as CodeChunkGeneratedMetadata,
    type AudioChunkGeneratedMetadata as AudioChunkGeneratedMetadata,
    type VideoChunkGeneratedMetadata as VideoChunkGeneratedMetadata,
    type ImageChunkGeneratedMetadata as ImageChunkGeneratedMetadata,
    type AudioURL as AudioURL,
    type ImageURLOutput as ImageURLOutput,
    type VideoURL as VideoURL,
    type StoreConfig as StoreConfig,
    type ContextualizationConfig as ContextualizationConfig,
    type FileCounts as FileCounts,
    type RerankConfig as RerankConfig,
    type AgenticSearchConfig as AgenticSearchConfig,
    type SearchDistinct as SearchDistinct,
    type StoreDeleteResponse as StoreDeleteResponse,
    type StoreDecideResponse as StoreDecideResponse,
    type StoreGrepResponse as StoreGrepResponse,
    type StoreListChunksResponse as StoreListChunksResponse,
    type StoreMetadataFacetsResponse as StoreMetadataFacetsResponse,
    type StoreQuestionAnsweringResponse as StoreQuestionAnsweringResponse,
    type StoreSearchResponse as StoreSearchResponse,
    type StoresCursor as StoresCursor,
    type StoreCreateParams as StoreCreateParams,
    type StoreUpdateParams as StoreUpdateParams,
    type StoreListParams as StoreListParams,
    type StoreCopyParams as StoreCopyParams,
    type StoreDecideParams as StoreDecideParams,
    type StoreGrepParams as StoreGrepParams,
    type StoreListChunksParams as StoreListChunksParams,
    type StoreMetadataFacetsParams as StoreMetadataFacetsParams,
    type StoreQuestionAnsweringParams as StoreQuestionAnsweringParams,
    type StoreSearchParams as StoreSearchParams,
    type StorePollHelperParams as StorePollHelperParams,
    type StoreCopyAndPollHelperParams as StoreCopyAndPollHelperParams,
    type StoreHelpers as StoreHelpers,
  };

  export {
    Files as Files,
    type StoreFileStatus as StoreFileStatus,
    type StoreFile as StoreFile,
    type StoreFileConfig as StoreFileConfig,
    type TextInputChunk as TextInputChunk,
    type ImageURLInputChunk as ImageURLInputChunk,
    type AudioURLInputChunk as AudioURLInputChunk,
    type VideoURLInputChunk as VideoURLInputChunk,
    type FileListResponse as FileListResponse,
    type FileDeleteResponse as FileDeleteResponse,
    type FileCreateParams as FileCreateParams,
    type FileRetrieveParams as FileRetrieveParams,
    type FileUpdateParams as FileUpdateParams,
    type FileListParams as FileListParams,
    type FileDeleteParams as FileDeleteParams,
    type FilePollHelperParams as FilePollHelperParams,
    type FileCreateAndPollHelperParams as FileCreateAndPollHelperParams,
    type FileUploadHelperParams as FileUploadHelperParams,
    type FileUploadAndPollHelperParams as FileUploadAndPollHelperParams,
    type StoreFileHelpers as StoreFileHelpers,
  };

  export {
    FileBatches as FileBatches,
    type StoreFileBatch as StoreFileBatch,
    type FileBatchCreateParams as FileBatchCreateParams,
    type FileBatchUploadItem as FileBatchUploadItem,
    type FileBatchUploadHelperParams as FileBatchUploadHelperParams,
    type FileBatchHelpers as FileBatchHelpers,
  };
}
