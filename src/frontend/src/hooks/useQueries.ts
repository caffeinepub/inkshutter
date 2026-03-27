import { useMutation } from "@tanstack/react-query";
import type { ProjectType } from "../backend";
import { useActor } from "./useActor";

export interface QuoteFormData {
  name: string;
  email: string;
  projectType: ProjectType;
  message: string;
}

export function useSubmitQuote() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async (data: QuoteFormData) => {
      if (!actor) throw new Error("Not connected");
      return actor.submitQuote(
        data.name,
        data.email,
        data.projectType,
        data.message,
      );
    },
  });
}
