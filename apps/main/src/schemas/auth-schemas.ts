import * as z from "zod"

export const emailSchema = z.object({
  email: z
    .email({ error: "Enter a valid email address" })
    .min(1, { error: "Email is required" }),
})

export const onboardingSchema = z.object({
  organizationName: z.string().min(1, "Organization name is required"),
  projectType: z.string().min(1, "Project type is required"),
  expectedMonthlyRequests: z
    .number({
      error: issue => {
        if (issue.code === "invalid_type") {
          return { message: "Expected monthly request must be a number" }
        }

        return "Expected monthly request is required"
      },
    })
    .positive("Expected monthly request must be greater than 0"),
  // planId: z.number({
  //   error: issue => {
  //     if (issue.code === "invalid_type") {
  //       return { message: "Expected monthly request must be a number" }
  //     }

  //     return "Expected monthly request is required"
  //   },
  // }),
})

export type OnboardingInfo = z.infer<typeof onboardingSchema>
