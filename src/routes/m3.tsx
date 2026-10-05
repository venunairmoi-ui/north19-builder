import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/m3")({
  component: () => <Outlet />,
});
