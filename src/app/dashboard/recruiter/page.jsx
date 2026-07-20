'use client';
import { useSession } from '@/lib/auth-client';
import { Briefcase, CircleCheck, Thunderbolt, House, Persons } from '@gravity-ui/icons';
import { DashboardStats } from '../../../components/dashboard/DashboardStats';

const RecruiterDashboardHomePage = () => {
  const { data: session, isPending } = useSession();

  if (isPending) {
    return <div>Loading...</div>
  }

  const recruiterStats = [
    { title: "Total Job Posts", value: "48", icon: Briefcase },
    { title: "Total Applicants", value: "1,284", icon: Persons },
    { title: "Active Jobs", value: "18", icon: Thunderbolt },
    { title: "Jobs Closed", value: "32", icon: CircleCheck },
  ];


  const user = session?.user;
  console.log("Session data in RecruiterDashboardHomePage :", session);

  return (
    <div>
      <h2 className='text-4xl font-thin flex items-center gap-2'>
        Welcome back, {user?.name}
        <House className="w-10 h-10" />
      </h2>

      <DashboardStats statsData={recruiterStats} />

    </div>
  );
};

export default RecruiterDashboardHomePage;