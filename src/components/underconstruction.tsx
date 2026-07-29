import { Construction } from "lucide-react";
import { CardTitle, CardDescription, Card, CardHeader } from "@/components/ui/card";


export function UnderConstruction() {
  return (
    <section className="w-full px-4 py-12 sm:py-16">
      <div className="mx-auto flex min-h-[50vh] max-w-2xl items-center justify-center">
        <Card className="w-full border border-gray-200 bg-white shadow-sm">
          <CardHeader className="space-y-4 p-8 text-center sm:p-10">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-50 ring-1 ring-green-100">
              <Construction className="h-8 w-8 text-green-700" />
            </div>
            <CardTitle className="text-2xl font-extrabold tracking-tight text-gray-950 sm:text-3xl">
              Page Under Construction
            </CardTitle>
            <CardDescription className="mx-auto max-w-lg text-base leading-relaxed text-gray-600">
              We are still building this section. Please check back soon while we finish the details.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    </section>
  );
}