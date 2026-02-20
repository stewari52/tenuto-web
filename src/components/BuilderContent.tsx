import { builder } from '@builder.io/react';
import { BuilderComponent } from '@builder.io/react';
import { useEffect, useState } from 'react';

// Initialize the Builder SDK with your Public API Key
builder.init(import.meta.env.VITE_BUILDER_PUBLIC_KEY);

interface BuilderContentProps {
    model?: string;
}

export function BuilderContent({ model = 'page' }: BuilderContentProps) {
    const [content, setContent] = useState<any>(null);

    useEffect(() => {
        async function fetchContent() {
            const builderContent = await builder
                .get(model, {
                    url: window.location.pathname,
                })
                .promise();

            setContent(builderContent);
        }
        fetchContent();
    }, [model]);

    // If no content is found and we are not in editing mode, you can return a fallback or null
    // In editing mode, Builder will handle the preview even if content is null
    return (
        <BuilderComponent
            model={model}
            content={content}
        />
    );
}
