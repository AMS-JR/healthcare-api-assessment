export function parseBPRisk(bp?: string): number {
    if (!bp || !bp.includes("/")) return 0;
  
    const [systolicStr, diastolicStr] = bp.split("/");
  
    const systolic = Number(systolicStr);
    const diastolic = Number(diastolicStr);
  
    if (isNaN(systolic) || isNaN(diastolic)) return 0;
  
    if (systolic >= 140 || diastolic >= 90) return 3;
    if (systolic >= 130 || diastolic >= 80) return 2;
    if (systolic >= 120 && diastolic < 80) return 1;
    if (systolic < 120 && diastolic < 80) return 0;
  
    return 0;
  }
  
  export function parseTempRisk(temp?: number | string): number {
    const t = Number(temp);
    if (isNaN(t)) return 0;
  
    if (t >= 101) return 2;
    if (t >= 99.6) return 1;
    return 0;
  }
  
  export function parseAgeRisk(age?: number | string): number {
    if (age === null || age === undefined || age === "") return 0;
  
    const a = Number(age);
    if (isNaN(a)) return 0;
  
    if (a < 40) return 0;     
    if (a <= 65) return 1;    
    return 2;                  
  }