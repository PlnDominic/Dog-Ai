export interface DogProfile {
  name: string;
  breed: string;
  age: number;
  gender: 'Male' | 'Female';
  energyLevel: 'Low' | 'Medium' | 'High';
  neutered: boolean;
  image?: string;
}

export interface DailyTask {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  type: 'morning' | 'afternoon' | 'evening';
  icon: string;
  isHighValue?: boolean;
  notes?: string;
}
