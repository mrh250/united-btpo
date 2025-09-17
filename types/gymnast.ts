export interface Guardian {
    name: string;
    cell?: string;
    email?: string;
  }
  
  export interface Gymnast {
    firstName: string;
    lastName: string;
    birthday: string;
    level: string;
    guardians: Guardian[];
  }
  