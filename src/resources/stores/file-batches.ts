// File generated from our OpenAPI spec by sdkgen. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as FilesAPI from './files';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';
import {
  type FileBatchHelpers,
  type FileBatchUploadHelperParams,
  type FileBatchUploadItem,
  withFileBatchHelpers,
} from '../../lib/file-batches';
export type { FileBatchUploadItem, FileBatchUploadHelperParams, FileBatchHelpers };

export class FileBatchesBase extends APIResource {
  /**
   * Add files to store in a batch
   */
  create(
    storeIdentifier: string,
    body: FileBatchCreateParams,
    options?: RequestOptions,
  ): APIPromise<StoreFileBatch> {
    return this._client.post(path`/v1/stores/${storeIdentifier}/file_batches`, { body, ...options });
  }
}

export class FileBatches extends withFileBatchHelpers(FileBatchesBase) {}

/**
 * The outcome of a file batch.
 */
export interface StoreFileBatch {
  /**
   * Outcome of each item, in request order
   */
  data: Array<StoreFileBatch.Data>;

  /**
   * Type of the object
   */
  object: 'store.file_batch';
}

export namespace StoreFileBatch {
  /**
   * Outcome of each item, in request order
   */
  export interface Data {
    /**
     * ID of the file the item named
     */
    file_id: string;

    /**
     * External identifier the item named
     */
    external_id?: string | null;

    /**
     * Status of the created store file
     */
    status?: FilesAPI.StoreFileStatus | null;

    /**
     * Why the item was not added
     */
    error?: StoreFileBatch.DataError | null;
  }

  /**
   * Why the item was not added
   */
  export interface DataError {
    /**
     * Error code
     */
    code: string;

    /**
     * Error message
     */
    message: string;
  }
}

export interface FileBatchCreateParams {
  /**
   * Files to add
   */
  files: Array<FileBatchCreateParams.File>;
}

export namespace FileBatchCreateParams {
  /**
   * Files to add
   */
  export interface File {
    /**
     * ID of the file to add
     */
    file_id: string;

    /**
     * External identifier for this file in the store
     */
    external_id?: string | null;

    /**
     * Optional metadata for the file
     */
    metadata?: unknown;

    /**
     * Configuration for adding the file
     */
    config?: FilesAPI.StoreFileConfig;
  }
}

export declare namespace FileBatches {
  export {
    type StoreFileBatch as StoreFileBatch,
    type FileBatchCreateParams as FileBatchCreateParams,
    type FileBatchUploadItem as FileBatchUploadItem,
    type FileBatchUploadHelperParams as FileBatchUploadHelperParams,
    type FileBatchHelpers as FileBatchHelpers,
  };
}
