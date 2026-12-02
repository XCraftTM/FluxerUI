import { Tag } from '@xcrafttm/fluxer-ui';
import { CodeBlock } from '../lib/CodeBlock';
import { Example } from '../lib/Example';
import { C, PageHeader, Table } from '../lib/ui';
import type { ComponentDoc } from '../registry';

export function ComponentPage({ doc }: { doc: ComponentDoc }) {
  return (
    <div className="site-page">
      <PageHeader eyebrow={doc.group} title={doc.name}>
        {doc.summary}
      </PageHeader>
      <div className="site-exports">
        {doc.exports.map((name) => (
          <Tag key={name} tone="neutral">
            {name}
          </Tag>
        ))}
      </div>
      <CodeBlock code={`import { ${doc.exports.join(', ')} } from '@xcrafttm/fluxer-ui';`} />
      {doc.examples.map((example) => (
        <Example key={example.name} name={example.name} title={example.title} description={example.description} />
      ))}
      {doc.props ? (
        <>
          <h2 className="site-h2">Props</h2>
          <Table
            head={['Prop', 'Type', 'Default', 'Description']}
            rows={doc.props.map(([prop, type, def, desc]) => [<C key="p">{prop}</C>, <C key="t">{type}</C>, def, desc])}
          />
        </>
      ) : null}
    </div>
  );
}
