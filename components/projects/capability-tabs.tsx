import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { ProjectCapability } from "@/types/project";

export function CapabilityTabs({ capabilities }: { capabilities: ProjectCapability[] }) {
  return (
    <Tabs defaultValue={capabilities[0]?.title} className="w-full gap-0">
      <TabsList
        variant="line"
        className="!h-auto w-full flex-wrap justify-start gap-y-1 border-b border-border pb-1"
      >
        {capabilities.map((capability) => (
          <TabsTrigger key={capability.title} value={capability.title} className="px-3 py-2">
            {capability.title}
          </TabsTrigger>
        ))}
      </TabsList>
      {capabilities.map((capability) => (
        <TabsContent
          key={capability.title}
          value={capability.title}
          className="mt-6 rounded-xl border border-border bg-card p-6"
        >
          <h3 className="text-lg font-medium text-foreground">{capability.title}</h3>
          <p className="mt-2 leading-relaxed text-muted-foreground">{capability.description}</p>
        </TabsContent>
      ))}
    </Tabs>
  );
}
