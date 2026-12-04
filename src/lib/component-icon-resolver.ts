import { iconsByCollection, iconsByDefault } from "../icons/by-name";

export interface ComponentIconResolverRequest {
    name: string;
    weight?: string;
    collection?: string;
}

export interface ComponentIconResolverOptions {
    collection?: string;
    fallbackCollections?: string[];
}

/**
 * Creates an optional icon resolver for @snowui-design-system/components IconProvider.
 * Return shape stays structural so @snowui-design-system/resources does not depend on components.
 */
export function createSnowUIComponentIconResolver(
    options: ComponentIconResolverOptions = {},
) {
    return ({ name, collection }: ComponentIconResolverRequest) => {
        const registry = iconsByCollection as Record<string, Record<string, any>>;
        const collections = [
            collection,
            options.collection,
            ...(options.fallbackCollections ?? []),
        ].filter((value): value is string => Boolean(value));

        for (const candidate of collections) {
            const component = registry[candidate]?.[name];
            if (component) return component;
        }

        return collections.length === 0
            ? (iconsByDefault as Record<string, any>)[name]
            : undefined;
    };
}
