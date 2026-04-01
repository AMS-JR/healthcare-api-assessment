import { processPatients } from "./services/runAssessment";
import { submitResults } from "./api/patientsApi";

async function main() {
  try {
    const results = await processPatients();

    console.log("Submitting results of:", results);

    const response = await submitResults(results);

    console.log("Response:", response);
    console.log("Feedback:", JSON.stringify(response.results.feedback, null, 2));
    console.log("Breakdown:", JSON.stringify(response.results.breakdown, null, 2));

  } catch (err) {
    console.error(err);
  }
}

main();