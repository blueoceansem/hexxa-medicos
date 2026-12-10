import { createFileRoute } from "@tanstack/react-router";

import {
  Faq,
  FinalCta,
  Footer,
  Header,
  Hero,
  Pain,
  Plans,
  Solution,
  Steps,
  Transition,
} from "@/components/landing/sections";

const title = "Hexxa | Agenda do consultório e confirmação de consultas pelo WhatsApp";
const description =
  "A Hexxa organiza a agenda do seu consultório e confirma as consultas pelo WhatsApp de forma automática.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen overflow-x-clip bg-background">
      <Header />
      <main>
        <Hero />
        <Pain />
        <Transition />
        <Solution />
        <Steps />
        <Plans />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
