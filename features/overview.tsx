import { Card } from '@components/ui/card';

export function OverviewFeature() {
  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold">Feature area</h3>
      <p className="mt-3 text-sm leading-6 text-secondary-foreground">A reusable feature module structure ready for cards, pipelines, and workspace controls.</p>
    </Card>
  );
}
