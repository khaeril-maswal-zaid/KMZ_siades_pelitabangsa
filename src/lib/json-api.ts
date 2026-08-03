export type JsonApiResourceIdentifier = {
  id: string;
  type: string;
};

export type JsonApiRelationshipData =
  | JsonApiResourceIdentifier
  | JsonApiResourceIdentifier[]
  | null;

export type JsonApiRelationship = {
  data: JsonApiRelationshipData;
};

export type JsonApiRelationships = Record<string, JsonApiRelationship>;

export type JsonApiResource<
  TAttributes extends object = Record<string, unknown>,
  TRelationships extends JsonApiRelationships = JsonApiRelationships,
> = JsonApiResourceIdentifier & {
  attributes: TAttributes;
  relationships?: TRelationships;
};

export type JsonApiCollectionDocument<
  TResource extends JsonApiResource<object> = JsonApiResource,
  TIncluded extends JsonApiResource<object> = JsonApiResource,
> = {
  data: TResource[];
  included?: TIncluded[];
  meta?: Record<string, unknown>;
  links?: Record<string, unknown>;
};

export type JsonApiSingleDocument<
  TResource extends JsonApiResource<object> = JsonApiResource,
  TIncluded extends JsonApiResource<object> = JsonApiResource,
> = {
  data: TResource | null;
  included?: TIncluded[];
  meta?: Record<string, unknown>;
  links?: Record<string, unknown>;
};

export type NormalizedJsonApiResource<TAttributes extends object> = {
  id: string;
  type: string;
} & TAttributes &
  Record<string, unknown>;

function resourceKey(identifier: JsonApiResourceIdentifier) {
  return `${identifier.type}:${identifier.id}`;
}

/**
 * Flattens attributes and resolves relationships from `included` recursively.
 * Relationship lookup always uses the JSON:API compound key `type:id`.
 */
export function normalizeResource<TAttributes extends object>(
  resource: JsonApiResource<TAttributes>,
  included: readonly JsonApiResource[] = [],
): NormalizedJsonApiResource<TAttributes> {
  const includedIndex = new Map(
    included.map((item) => [resourceKey(item), item] as const),
  );

  function normalize(
    current: JsonApiResource,
    activeResources: ReadonlySet<string>,
  ): NormalizedJsonApiResource<Record<string, unknown>> {
    const currentKey = resourceKey(current);
    const base = {
      ...current.attributes,
      id: current.id,
      type: current.type,
    } as NormalizedJsonApiResource<Record<string, unknown>>;

    if (!current.relationships) {
      return base;
    }

    const nextActiveResources = new Set(activeResources).add(currentKey);

    for (const [relationshipName, relationship] of Object.entries(
      current.relationships,
    )) {
      base[relationshipName] = normalizeRelationshipData(
        relationship.data,
        nextActiveResources,
      );
    }

    return base;
  }

  function normalizeRelationshipData(
    relationshipData: JsonApiRelationshipData,
    activeResources: ReadonlySet<string>,
  ): unknown {
    if (relationshipData === null) {
      return null;
    }

    if (Array.isArray(relationshipData)) {
      return relationshipData.map((identifier) =>
        normalizeIdentifier(identifier, activeResources),
      );
    }

    return normalizeIdentifier(relationshipData, activeResources);
  }

  function normalizeIdentifier(
    identifier: JsonApiResourceIdentifier,
    activeResources: ReadonlySet<string>,
  ) {
    const key = resourceKey(identifier);
    const relatedResource = includedIndex.get(key);

    if (!relatedResource || activeResources.has(key)) {
      return { id: identifier.id, type: identifier.type };
    }

    return normalize(relatedResource, activeResources);
  }

  return normalize(
    resource as JsonApiResource,
    new Set(),
  ) as NormalizedJsonApiResource<TAttributes>;
}

export function normalizeCollection<TAttributes extends object>(
  document: JsonApiCollectionDocument<JsonApiResource<TAttributes>>,
) {
  return document.data.map((resource) =>
    normalizeResource(resource, document.included),
  );
}

export function normalizeSingle<TAttributes extends object>(
  document: JsonApiSingleDocument<JsonApiResource<TAttributes>>,
) {
  return document.data
    ? normalizeResource(document.data, document.included)
    : null;
}
