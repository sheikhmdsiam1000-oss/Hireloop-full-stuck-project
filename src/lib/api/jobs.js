// const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

// export const getCompanyJobs = async (companyId, status = 'active') =>{
//     const res = await fetch(`${baseUrl}/api/jobs?companyId=${companyId}&status={status}`);
//     return res.json();
// }




// src/lib/api/jobs.js
export const getCompanyJobs = async (companyId, status = 'active') => {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:5000';

  try {
    const res = await fetch(
      `${baseUrl}/api/jobs?companyId=${companyId}&status=${status}`,
      {
        next: { revalidate: 0 },   // SSR revalidation বন্ধ
        cache: 'no-store'          // সবসময় fresh data আনবে
      }
    );

    if (!res.ok) {
      throw new Error(`Failed to fetch jobs: ${res.status}`);
    }

    return await res.json();
  } catch (error) {
    console.error("Error in getCompanyJobs:", error);
    return []; // error হলে empty array ফেরত দেবে
  }
};
