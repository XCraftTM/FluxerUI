import { useState, type ComponentType } from 'react';
import { Tabs } from '@xcrafttm/fluxer-ui';
import { CodeBlock } from './CodeBlock';

const modules = import.meta.glob<{ default: ComponentType }>('../examples/*.tsx', { eager: true });
const sources = import.meta.glob<string>('../examples/*.tsx', { eager: true, query: '?raw', import: 'default' });

/** Live preview of `site/examples/<name>.tsx` with a tab to view its source. */
export function Example({ name, title, description, center = false }: { name: string; title?: string; description?: string; center?: boolean }) {
  const [tab, setTab] = useState<'preview' | 'code'>('preview');
  const path = `../examples/${name}.tsx`;
  const Component = modules[path]?.default;
  const source = sources[path];
  if (!Component || !source) return <p className="fx-field__error">Missing example: {name}</p>;

  return (
    <section className="site-example">
      <div className="site-example__head">
        <div>
          {title ? <h3 className="site-example__title">{title}</h3> : null}
          {description ? <p className="site-example__desc">{description}</p> : null}
        </div>
        <Tabs<'preview' | 'code'>
          label="View"
          value={tab}
          onValueChange={setTab}
          items={[
            { value: 'preview', label: 'Preview' },
            { value: 'code', label: 'Code' },
          ]}
        />
      </div>
      {tab === 'preview' ? (
        <div className={center ? 'site-example__preview site-example__preview--center' : 'site-example__preview'}>
          <Component />
        </div>
      ) : (
        <CodeBlock code={source} />
      )}
    </section>
  );
}
