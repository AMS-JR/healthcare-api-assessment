export function isNotValidBP(bp?: string): boolean {
    if (!bp || !bp.includes("/")) return true;
  
    const [s, d] = bp.split("/");
    return isNaN(Number(s)) || isNaN(Number(d));
  }
  
  export function isNotValidTemp(temp?: any): boolean {
    return temp === null || temp === undefined || isNaN(Number(temp));
  }
  
  export function isNotValidAge(age?: any): boolean {
    return age === null || age === undefined || isNaN(Number(age));
  }