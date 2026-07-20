// import React from 'react';
// import { getCompanyJobs } from '../../../../lib/api/jobs';

// const RecruiterJobs = async() => {
//   const companyId = 'company_123'
//   const jobs = await getCompanyJobs(companyId)
//   console.log("Jobs for company:", jobs);
  
//   return (
//     <div>
//         <h2>Jobs are here</h2>
//     </div>
//   );
// };

// export default RecruiterJobs;




import React from 'react';
import { getCompanyJobs } from '../../../../lib/api/jobs';
import RecruiterJobsTable from '../../../../components/recruiter/RecruiterJobsTable';

const RecruiterJobs = async () => {
  const companyId = 'company_123';
  
  const jobs = await getCompanyJobs(companyId);
  
  console.log("Jobs for company:", jobs);   // এখানে দেখো কী আসে
  const userName = "Siam SK";

  return (
    <div>
      <RecruiterJobsTable
       jobs={jobs}
       userName={userName} 
        />
      {/* <pre>{JSON.stringify(jobs, null, 2)}</pre> */}
    </div>
  );
};

export default RecruiterJobs;