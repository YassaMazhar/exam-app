'use client';
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

export default function Queries({ children } : { children: React.ReactNode }) {
  const queryClient = new QueryClient();
  return (
    <QueryClientProvider client={queryClient}>
      {/** Your application components go here */}
      {children}
    </QueryClientProvider>
  );
}
