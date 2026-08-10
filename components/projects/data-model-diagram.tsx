import { ArchitectureDiagram } from "@/components/projects/architecture-diagram";
import { Badge } from "@/components/ui/badge";

interface DataModelDiagramProps {
  chain: string[];
  dimensions: string[];
  entities: string[];
}

export function DataModelDiagram({ chain, dimensions, entities }: DataModelDiagramProps) {
  return (
    <div>
      <ArchitectureDiagram flow={chain} />

      {dimensions.length > 0 && (
        <div className="mx-auto mt-6 flex max-w-md flex-col items-center gap-2 rounded-lg border border-dashed border-border p-4">
          <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
            Dimensions on FinancialFact
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {dimensions.map((dimension) => (
              <Badge key={dimension} variant="secondary">
                {dimension}
              </Badge>
            ))}
          </div>
        </div>
      )}

      <div className="mt-8">
        <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">Full entity set</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {entities.map((entity) => (
            <Badge key={entity} variant="outline">
              {entity}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
}
