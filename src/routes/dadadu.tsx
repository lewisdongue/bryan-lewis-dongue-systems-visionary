import { createFileRoute, redirect } from "@tanstack/react-router";

// Short address for the university: the pages themselves are static, in public/dadadu.
export const Route = createFileRoute("/dadadu")({
  beforeLoad: () => {
    throw redirect({ href: "/dadadu/index.html" });
  },
});
