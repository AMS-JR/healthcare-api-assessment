import { fetchPatients } from "../api/patientsApi";
import { parseAgeRisk, parseBPRisk, parseTempRisk } from "../utils/scoring";
import { isNotValidAge, isNotValidBP, isNotValidTemp } from "../utils/validation";

export async function processPatients() {
  let page = 1;
  let allPatients: any[] = [];

  while (true) {
    const res = await fetchPatients(page);

    if (!Array.isArray(res?.data)) {
        console.warn(` BAD data format on page ${page}`, res);
      }

    const patients = Array.isArray(res?.data) ? res.data : [];

    allPatients.push(...patients);


    const hasNext = res?.pagination?.hasNext ?? false;

    if (!hasNext) break;
    page++;
  }

  const highRisk: string[] = [];
  const fever: string[] = [];
  const dataIssues: string[] = [];

  for (const p of allPatients) {
    const bpScore = parseBPRisk(p.blood_pressure);
    const tempScore = parseTempRisk(p.temperature);
    const ageScore = parseAgeRisk(p.age);

    const total = bpScore + tempScore + ageScore;

    if (total >= 4) highRisk.push(p.patient_id);
    const temp = Number(p.temperature);
    if (!isNaN(temp) && temp >= 99.6) {
      fever.push(p.patient_id);
    }

    if (
      isNotValidBP(p.blood_pressure) ||
      isNotValidTemp(p.temperature) ||
      isNotValidAge(p.age)
    ) {
      dataIssues.push(p.patient_id);
    }
  }

  return {
    high_risk_patients: highRisk,
    fever_patients: fever,
    data_quality_issues: dataIssues,
  };
}