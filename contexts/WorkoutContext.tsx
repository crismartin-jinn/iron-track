import React, { createContext, ReactNode, useContext, useState } from 'react';

// Define the shape of a workout plan
interface WorkoutPlan {
  id: string;
  name: string;
  exercises: string[];
}

// Define the shape of the context data
interface WorkoutContextType {
  activePlan: WorkoutPlan | null;
  setActivePlan: (plan: WorkoutPlan | null) => void;
}

// Create the context with an undefined default value
const WorkoutContext = createContext<WorkoutContextType | undefined>(undefined);

// Create the provider component
export const WorkoutProvider = ({ children }: { children: ReactNode }) => {
  const [activePlan, setActivePlan] = useState<WorkoutPlan | null>(null);

  return (
    <WorkoutContext.Provider value={{ activePlan, setActivePlan }}>
      {children}
    </WorkoutContext.Provider>
  );
};

// Create a custom hook for easy consumption of the context
export const useWorkout = () => {
  const context = useContext(WorkoutContext);
  if (context === undefined) {
    throw new Error('useWorkout must be used within a WorkoutProvider');
  }
  return context;
};