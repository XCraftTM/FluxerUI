import { Button, Card, IconButton, MoreIcon } from '@xcrafttm/fluxer-ui';

export default function CardExample() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(15rem, 1fr))', gap: 16 }}>
      <Card
        title="Server boost"
        description="Unlock perks for everyone."
        headerAction={<IconButton size="sm" label="More" icon={<MoreIcon />} />}
        footer={<Button size="sm">Boost</Button>}
      >
        Better audio, more emoji slots and a custom invite link.
      </Card>
      <Card
        level="raised"
        media={<div style={{ height: 88, background: 'linear-gradient(135deg, var(--fx-brand), var(--fx-accent-purple))' }} />}
        title="Game Night"
        description="Friday 20:00 CET · 24 interested"
        footer={<Button size="sm" variant="success">Interested</Button>}
      />
    </div>
  );
}
