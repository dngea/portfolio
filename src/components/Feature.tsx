import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

interface FeatureItem {
  title: string;
  description: string;
}

interface FeatureProps {
  heading: string;
  items: FeatureItem[];
  className?: string;
}

// Same order as ui.about.origin
const IMAGES = [
  "/images/frontend/prev.webp",
  "/images/about/uxcon.webp",
  "/images/multimedia/intermediartes/prev.webp",
  "/images/about/vienna.webp",
];

const Feature = ({ heading, items, className }: FeatureProps) => {
  const features = items.map((item, i) => ({
    ...item,
    id: i + 1,
    image: IMAGES[i],
  }));

  const [activeTabId, setActiveTabId] = useState<number | null>(1);
  const [activeImage, setActiveImage] = useState(features[0].image);

  return (
    <section className={cn("py-16", className)}>
      <div className="container mx-auto space-y-8">
        <h2 className="text-3xl font-bold">{heading}</h2>

        <div className="flex w-full items-stretch justify-between gap-12">
          <div className="w-full md:w-1/2">
            <Accordion
              type="single"
              collapsible
              className="w-full"
              defaultValue="item-1"
            >
              {features.map((tab) => (
                <AccordionItem
                  key={tab.id}
                  value={`item-${String(tab.id)}`}
                  className="transition-opacity"
                >
                  <AccordionTrigger
                    onClick={() => {
                      setActiveImage(tab.image);
                      setActiveTabId(tab.id);
                    }}
                    className="group cursor-pointer py-5 no-underline! transition"
                  >
                    <h4
                      className={`text-xl ${tab.id === activeTabId ? "text-dark" : "text-muted-foreground group-hover:text-dark transition"}`}
                    >
                      {tab.title}
                    </h4>
                  </AccordionTrigger>
                  <AccordionContent className="pb-2">
                    <p
                      className="text-muted-foreground text-base"
                      dangerouslySetInnerHTML={{ __html: tab.description }}
                    ></p>
                    <div className="mt-4 md:hidden">
                      <img
                        src={tab.image}
                        alt={tab.title}
                        className="h-full max-h-80 w-full object-cover"
                      />
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
          <div className="bg-muted relative hidden max-h-[450px] w-1/2 overflow-hidden md:block">
            <div className="relative h-full w-full">
              {features.map((feature) => (
                <img
                  key={feature.id}
                  src={feature.image}
                  alt={feature.title}
                  className={cn(
                    "absolute inset-0 h-full w-full object-cover transition-opacity duration-500",
                    activeImage === feature.image ? "opacity-100" : "opacity-0",
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Based on https://shadcnblocks.com/block/feature197
export default Feature;
