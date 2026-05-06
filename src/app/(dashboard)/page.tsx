// import Dashboard from "@/components/dashboard/Dashboard";

import Dashboard from "@/components/Dashboard/Dashboard";
import { Button } from "@/components/ui/button";

export default function Page() {
  return (
    <div className="w-full bg-primaryColor ">
      <Dashboard />
      <Button variant="default">Default</Button>
      <h1 className="text-2xl font-bold text-primaryColor">Dashboard</h1>
      
    </div>
  );
}
