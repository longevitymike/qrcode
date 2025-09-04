"use client";

import { ConvexProvider, ConvexReactClient } from "convex/react";
import { ReactNode, useEffect, useState } from "react";

interface ConvexState {
  client: ConvexReactClient | null;
  error: string | null;
  isLoading: boolean;
}

export function ConvexClientProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ConvexState>({
    client: null,
    error: null,
    isLoading: true,
  });

  useEffect(() => {
    // Initialize the Convex client on the client side to avoid hydration mismatch
    const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL || "https://doting-sandpiper-125.convex.cloud";
    
    if (!convexUrl) {
      const error = "Convex URL not found. Please check your environment variables.";
      console.error(error);
      setState({ client: null, error, isLoading: false });
      return;
    }

    console.log("Initializing Convex client with URL:", convexUrl);
    
    try {
      const convexClient = new ConvexReactClient(convexUrl);
      setState({ client: convexClient, error: null, isLoading: false });
      console.log("Convex client initialized successfully");
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown error occurred";
      console.error("Failed to initialize Convex client:", error);
      setState({ client: null, error: errorMessage, isLoading: false });
    }
  }, []);

  if (state.isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
          <p className="text-gray-600">Initializing Convex...</p>
        </div>
      </div>
    );
  }

  if (state.error || !state.client) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center p-6 bg-red-50 border border-red-200 rounded-lg max-w-md">
          <h2 className="text-red-800 font-semibold mb-2">Convex Connection Error</h2>
          <p className="text-red-600 mb-4">{state.error || "Failed to initialize Convex client"}</p>
          <p className="text-sm text-gray-600">
            Please check your environment variables and try refreshing the page.
          </p>
        </div>
      </div>
    );
  }
  
  return <ConvexProvider client={state.client}>{children}</ConvexProvider>;
}