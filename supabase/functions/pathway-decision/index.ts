import { serve } from "https://deno.land/std@0.224.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { userProfile } = await req.json();

    if (!userProfile) {
      return new Response(
        JSON.stringify({ error: "User profile is required" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    // Map userProfile to render backend input format
    const mapUserProfileToModelInput = (profile: any) => {
      // Extract numeric values from ranges where possible
      const extractBudget = (savingsRange: string) => {
        const match = savingsRange.match(/\$?(\d+),?(\d+)?/);
        return match ? parseInt(match[1]) * 1000 : 10000; // Default to $10k
      };

      const extractDuration = (timeHorizon: string) => {
        if (timeHorizon.includes('1-2')) return 1.5;
        if (timeHorizon.includes('3-5')) return 4;
        if (timeHorizon.includes('5+')) return 6;
        return 2; // Default
      };

      return {
        Level: profile.currentStatus || "Bachelor's",
        Duration_Years: extractDuration(profile.timeHorizon),
        Total_Budget: extractBudget(profile.savingsRange),
        loan_eligibility: profile.willingToTakeLoan ? 1 : 0,
        family_support: profile.stabilityPreference === 'High' ? 1 : 0,
        career_switch: profile.field ? 1 : 0, // Assume career switch if field specified
        uk_psw_available: profile.preferredCountries.includes('UK') ? 1 : 0,
        uk_skill_shortage: profile.field ? 1 : 0 // Assume skill shortage if field specified
      };
    };

    const modelInput = mapUserProfileToModelInput(userProfile);

    console.log("Calling render model backend with input:", modelInput);

    const response = await fetch("https://mvp-1-wrdn.onrender.com/predict", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(modelInput),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Render backend error:", response.status, errorText);
      return new Response(
        JSON.stringify({ error: "Failed to analyze pathway" }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const modelResponse = await response.json();
    console.log("Model response:", modelResponse);

    // Generate detailed response based on model prediction
    const generateDetailedResponse = (prediction: number, label: string, userProfile: any) => {
      const baseResponses = {
        0: { // Stay Local & Work
          decision: "Stay Local",
          final_recommendation: "Build your career locally while gaining experience for future international opportunities",
          confidence_score: 85,
          local_vs_abroad_comparison: {
            local: {
              pros: ["Lower financial risk", "No visa complications", "Family support available", "Established network"],
              cons: ["Limited international exposure", "Potentially lower salary growth", "May miss global opportunities"],
              estimated_timeline: "2-3 years to reach career goals",
              estimated_cost: "$5,000-$15,000"
            },
            abroad: {
              pros: ["Higher earning potential", "International experience", "Cultural exposure"],
              cons: ["Visa uncertainty", "Higher living costs", "Family separation", "Career break risk"],
              estimated_timeline: "3-5 years including visa process",
              estimated_cost: "$25,000-$50,000"
            }
          },
          reasoning_points: [
            "Your current stability preferences and risk tolerance suggest local development is optimal",
            "Available savings and loan eligibility support local career advancement",
            "Building local experience first provides stronger foundation for future international moves"
          ],
          alternate_pathways: [
            {
              path: "Short-term international work experience",
              pros: ["Gain global exposure", "Test international waters"],
              cons: ["Temporary commitment", "May disrupt local career"]
            },
            {
              path: "Local career advancement with remote international projects",
              pros: ["Stable income", "International exposure without relocation"],
              cons: ["Limited full cultural immersion", "May not qualify for PR"]
            }
          ]
        },
        1: { // Stay Local & Study
          decision: "Stay Local",
          final_recommendation: "Pursue advanced education locally to strengthen your qualifications",
          confidence_score: 82,
          local_vs_abroad_comparison: {
            local: {
              pros: ["Lower tuition costs", "No visa complications", "Continue current employment", "Established support network"],
              cons: ["Potentially lower prestige", "Limited international networking", "May not qualify for international PR"],
              estimated_timeline: "1-2 years for degree completion",
              estimated_cost: "$10,000-$30,000"
            },
            abroad: {
              pros: ["Higher quality education", "International recognition", "Networking opportunities"],
              cons: ["High tuition costs", "Visa challenges", "Family separation", "Career interruption"],
              estimated_timeline: "2-4 years including visa process",
              estimated_cost: "$40,000-$80,000"
            }
          },
          reasoning_points: [
            "Your budget and loan eligibility support local education investment",
            "Stability preferences favor staying in familiar environment",
            "Local qualifications can be leveraged for international opportunities later"
          ],
          alternate_pathways: [
            {
              path: "Online international degree programs",
              pros: ["Global education quality", "No relocation required"],
              cons: ["Limited networking", "May not qualify for PR", "Self-discipline required"]
            },
            {
              path: "Professional certifications with international recognition",
              pros: ["Cost-effective", "Quick completion", "Industry recognition"],
              cons: ["May not provide same career advancement", "Limited scope"]
            }
          ]
        },
        2: { // Go Abroad & Work
          decision: "Go Abroad",
          final_recommendation: "Pursue international work opportunities in your preferred destination countries",
          confidence_score: 78,
          local_vs_abroad_comparison: {
            local: {
              pros: ["Job security", "No relocation stress", "Family proximity", "Established career"],
              cons: ["Limited growth potential", "May miss international opportunities", "Currency fluctuations"],
              estimated_timeline: "1-2 years for career advancement",
              estimated_cost: "$2,000-$8,000"
            },
            abroad: {
              pros: ["Higher salary potential", "International experience", "Career advancement", "Cultural growth"],
              cons: ["Visa uncertainty", "Higher living costs", "Family separation", "Adaptation challenges"],
              estimated_timeline: "2-4 years including visa and settlement",
              estimated_cost: "$20,000-$45,000"
            }
          },
          reasoning_points: [
            "Your risk tolerance and preferred countries indicate readiness for international work",
            "Career goals align with international experience requirements",
            "Budget and loan eligibility support the transition costs"
          ],
          alternate_pathways: [
            {
              path: "Remote work for international companies",
              pros: ["No relocation", "International salary", "Global exposure"],
              cons: ["Limited visa pathways", "May not lead to PR", "Timezone challenges"]
            },
            {
              path: "Short-term work assignments abroad",
              pros: ["Test international work", "Build resume", "Lower commitment"],
              cons: ["Temporary", "May not lead to permanent move", "Limited PR options"]
            }
          ]
        },
        3: { // Go Abroad & Study
          decision: "Go Abroad",
          final_recommendation: "Pursue higher education abroad in your preferred destination countries",
          confidence_score: 80,
          local_vs_abroad_comparison: {
            local: {
              pros: ["Lower costs", "No visa stress", "Continue working", "Family support"],
              cons: ["Limited international recognition", "May not meet PR requirements", "Potentially lower quality"],
              estimated_timeline: "1-3 years for degree completion",
              estimated_cost: "$8,000-$25,000"
            },
            abroad: {
              pros: ["World-class education", "International networking", "PR pathways", "Cultural immersion"],
              cons: ["High costs", "Visa complexity", "Family separation", "Career interruption"],
              estimated_timeline: "2-5 years including visa and study",
              estimated_cost: "$35,000-$70,000"
            }
          },
          reasoning_points: [
            "Your education goals and preferred countries support international study",
            "Budget considerations and loan eligibility make this feasible",
            "Long-term PR goals align with international education pathways"
          ],
          alternate_pathways: [
            {
              path: "Study abroad for one semester",
              pros: ["International experience", "Lower commitment", "Test destination"],
              cons: ["Limited degree completion", "May not qualify for PR", "Higher per-semester cost"]
            },
            {
              path: "International online programs with optional abroad components",
              pros: ["Flexible", "Cost-effective", "Some international exposure"],
              cons: ["Limited full immersion", "May not satisfy PR requirements"]
            }
          ]
        }
      };

      return baseResponses[prediction as keyof typeof baseResponses] || baseResponses[0]; // Default to local work if prediction not found
    };

    const parsedResult = generateDetailedResponse(modelResponse.prediction, modelResponse.label, userProfile);

    return new Response(JSON.stringify(parsedResult), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Pathway decision error:", error);
    return new Response(
      JSON.stringify({
        error: error instanceof Error ? error.message : "Unknown error occurred",
      }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
