import { Card, CardBody, Title } from "@patternfly/react-core";

export default function DashboardPage() {
  return (
    <div className="p-6">
      <Title headingLevel="h2">Dashboard</Title>
      <Card className="mt-4">
        <CardBody>Contenido de métricas o tarjetas…</CardBody>
      </Card>
    </div>
  );
}
