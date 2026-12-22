// File generated from our OpenAPI spec by sdkgen. See CONTRIBUTING.md for details.

import Mixedbread from '@mixedbread/sdk';

const client = new Mixedbread({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource stores', () => {
  test('create: only required params', async () => {
    const responsePromise = client.stores.create({ name: 'technical-documentation' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('create: required and optional params', async () => {
    const response = await client.stores.create({
      name: 'technical-documentation',
      description: 'Contains technical specifications and guides',
      is_public: true,
      license: 'license',
      expires_after: { anchor: 'last_active_at', days: 0 },
      metadata: {},
      tags: ['string'],
      config: { contextualization: true, auto_update_model: true },
      file_ids: ['string'],
    });
  });

  test('retrieve', async () => {
    const responsePromise = client.stores.retrieve('store_identifier');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('update', async () => {
    const responsePromise = client.stores.update('store_identifier', {});
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('update: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.stores.update(
        'store_identifier',
        {
          name: 'x',
          description: 'description',
          is_public: true,
          license: 'license',
          expires_after: { anchor: 'last_active_at', days: 0 },
          metadata: {},
          tags: ['string'],
          config: { auto_update_model: true },
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Mixedbread.NotFoundError);
  });

  test('list', async () => {
    const responsePromise = client.stores.list();
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('list: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.stores.list(
        {
          limit: 1,
          after: 'after',
          before: 'before',
          include_total: true,
          q: 'x',
          tags: ['string'],
          managed: true,
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Mixedbread.NotFoundError);
  });

  test('delete', async () => {
    const responsePromise = client.stores.delete('store_identifier');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('copy: only required params', async () => {
    const responsePromise = client.stores.copy('store_identifier', { name: 'x' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('copy: required and optional params', async () => {
    const response = await client.stores.copy('store_identifier', {
      name: 'x',
      description: 'description',
      metadata: {},
      tags: ['string'],
    });
  });

  test('decide: only required params', async () => {
    const responsePromise = client.stores.decide({
      store_identifiers: ['string'],
      questions: { foo: { type: 'noul', instructions: 'x' } },
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('decide: required and optional params', async () => {
    const response = await client.stores.decide({
      store_identifiers: ['string'],
      filters: { all: [{}], any: [{}], none: [{}] },
      file_ids: [{}],
      top_k: 1,
      search_options: {
        score_threshold: 0,
        rewrite_query: true,
        rerank: true,
        agentic: true,
        return_metadata: true,
        distinct: { field: 'file_id', per_value: 1 },
        candidates_per_store: 1,
      },
      state: 'string',
      questions: { foo: { type: 'noul', instructions: 'x' } },
    });
  });

  test('grep: only required params', async () => {
    const responsePromise = client.stores.grep({ store_identifiers: ['string'], pattern: 'x' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('grep: required and optional params', async () => {
    const response = await client.stores.grep({
      'X-Mxbai-Tool-Ticket': 'X-Mxbai-Tool-Ticket',
      store_identifiers: ['string'],
      filters: { all: [{}], any: [{}], none: [{}] },
      file_ids: [{}],
      top_k: 1,
      pattern: 'x',
      targets: ['text'],
      case_sensitive: true,
      return_metadata: true,
    });
  });

  test('listChunks: only required params', async () => {
    const responsePromise = client.stores.listChunks({ store_identifiers: ['string'] });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('listChunks: required and optional params', async () => {
    const response = await client.stores.listChunks({
      store_identifiers: ['string'],
      filters: { all: [{}], any: [{}], none: [{}] },
      file_ids: [{}],
      top_k: 1,
      sort_by: 'string',
      search_options: {
        score_threshold: 0,
        rewrite_query: true,
        rerank: true,
        agentic: true,
        return_metadata: true,
        distinct: { field: 'file_id', per_value: 1 },
        candidates_per_store: 1,
      },
    });
  });

  test('metadataFacets: only required params', async () => {
    const responsePromise = client.stores.metadataFacets({ store_identifiers: ['string'] });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('metadataFacets: required and optional params', async () => {
    const response = await client.stores.metadataFacets({
      store_identifiers: ['string'],
      filters: { all: [{}], any: [{}], none: [{}] },
      file_ids: [{}],
      query: 'x',
      top_k: 1,
      search_options: {
        score_threshold: 0,
        rewrite_query: true,
        rerank: true,
        agentic: true,
        return_metadata: true,
        distinct: { field: 'file_id', per_value: 1 },
        candidates_per_store: 1,
      },
      facets: ['string'],
      max_fields: 1,
      max_values_per_field: 1,
      max_files: 1,
    });
  });

  test('questionAnswering: only required params', async () => {
    const responsePromise = client.stores.questionAnswering({ store_identifiers: ['string'] });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('questionAnswering: required and optional params', async () => {
    const response = await client.stores.questionAnswering({
      store_identifiers: ['string'],
      filters: { all: [{}], any: [{}], none: [{}] },
      file_ids: [{}],
      query: 'x',
      top_k: 1,
      search_options: {
        score_threshold: 0,
        rewrite_query: true,
        rerank: true,
        agentic: true,
        return_metadata: true,
        distinct: { field: 'file_id', per_value: 1 },
        candidates_per_store: 1,
      },
      stream: true,
      instructions: 'x',
      qa_options: { cite: true, multimodal: true },
    });
  });

  test('search: only required params', async () => {
    const responsePromise = client.stores.search({ store_identifiers: ['string'], query: 'string' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('search: required and optional params', async () => {
    const response = await client.stores.search({
      'X-Mxbai-Tool-Ticket': 'X-Mxbai-Tool-Ticket',
      store_identifiers: ['string'],
      filters: { all: [{}], any: [{}], none: [{}] },
      file_ids: [{}],
      query: 'string',
      top_k: 1,
      search_options: {
        score_threshold: 0,
        rewrite_query: true,
        rerank: true,
        agentic: true,
        return_metadata: true,
        distinct: { field: 'file_id', per_value: 1 },
        candidates_per_store: 1,
      },
      stream: true,
    });
  });
});
