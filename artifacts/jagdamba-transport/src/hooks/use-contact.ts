import { useMutation } from "@tanstack/react-query";

interface ContactInput {
  name: string;
  phone: string;
  message: string;
}

// Simulated backend mutation for contact form
export function useSubmitContact() {
  return useMutation({
    mutationFn: async (data: ContactInput) => {
      // Simulate network latency
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Simulate a successful response
      return { success: true, message: "Message sent successfully" };
    },
  });
}
