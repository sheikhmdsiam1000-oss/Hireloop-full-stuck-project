'use client';

import { Table } from "@heroui/react";
import { File, Person, Thunderbolt, CircleCheck } from '@gravity-ui/icons';

export default function RecruiterJobsTable({ jobs = [], userName = "Alex Sterling" }) {
  return (
    <div className="space-y-8">
      {/* Welcome Message */}
      <div>
        <h1 className="text-3xl font-bold text-white">
          Welcome back, {userName || "User"}
        </h1>
      </div>

      {/* Stat Cards - Screenshot Style */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Total Job Posts */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
          <div className="w-10 h-10 bg-zinc-800 rounded-xl flex items-center justify-center mb-4">
            <File className="w-5 h-5 text-blue-400" />
          </div>
          <div className="text-zinc-400 text-sm">Total Job Posts</div>
          <div className="text-4xl font-bold text-white mt-1">48</div>
        </div>

        {/* Total Applicants */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
          <div className="w-10 h-10 bg-zinc-800 rounded-xl flex items-center justify-center mb-4">
            <Person className="w-5 h-5 text-purple-400" />
          </div>
          <div className="text-zinc-400 text-sm">Total Applicants</div>
          <div className="text-4xl font-bold text-white mt-1">1,284</div>
        </div>

        {/* Active Jobs */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
          <div className="w-10 h-10 bg-zinc-800 rounded-xl flex items-center justify-center mb-4">
            <Thunderbolt className="w-5 h-5 text-amber-400" />
          </div>
          <div className="text-zinc-400 text-sm">Active Jobs</div>
          <div className="text-4xl font-bold text-white mt-1">18</div>
        </div>

        {/* Jobs Closed */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
          <div className="w-10 h-10 bg-zinc-800 rounded-xl flex items-center justify-center mb-4">
            <CircleCheck className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="text-zinc-400 text-sm">Jobs Closed</div>
          <div className="text-4xl font-bold text-white mt-1">32</div>
        </div>

      </div>

      {/* Jobs Table */}
      <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-800">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-white">Recent Applications</h2>
          <button className="text-sm text-blue-400 hover:text-blue-300">
            View all
          </button>
        </div>

        <Table>
          <Table.ScrollContainer>
            <Table.Content 
              aria-label="Company Jobs" 
              className="min-w-[900px]"
            >
              <Table.Header>
                <Table.Column isRowHeader>Job Title</Table.Column>
                <Table.Column>Category</Table.Column>
                <Table.Column>Type</Table.Column>
                <Table.Column align="end">Min Salary</Table.Column>
                <Table.Column>Posted Date</Table.Column>
                <Table.Column>Status</Table.Column>
                <Table.Column>Actions</Table.Column>
              </Table.Header>

              <Table.Body>
                {jobs.map((job) => (
                  <Table.Row 
                    key={job.id || job._id} 
                    className="hover:bg-zinc-800/50"
                  >
                    <Table.Cell className="font-medium text-white">
                      {job.jobTitle || "Untitled Job"}
                    </Table.Cell>
                    <Table.Cell className="text-zinc-400">
                      {job.jobCategory || "N/A"}
                    </Table.Cell>
                    <Table.Cell>
                      <span className="capitalize text-zinc-300">
                        {job.jobType || "N/A"}
                      </span>
                    </Table.Cell>
                    <Table.Cell align="end" className="font-medium text-white">
                      ৳{parseInt(job.minSalary || 0).toLocaleString()}
                    </Table.Cell>
                    <Table.Cell className="text-zinc-400">
                      Oct 15, 2025
                    </Table.Cell>
                    <Table.Cell>
                      <span className="px-3 py-1 text-xs font-medium rounded-full bg-green-500/10 text-green-400 border border-green-500/30">
                        Active
                      </span>
                    </Table.Cell>
                    <Table.Cell>
                      <button className="text-blue-400 hover:text-blue-300 text-sm font-medium">
                        View Details →
                      </button>
                    </Table.Cell>
                  </Table.Row>
                ))}

                {jobs.length === 0 && (
                  <Table.Row>
                    <Table.Cell colSpan={7} className="text-center py-12 text-zinc-500">
                      No jobs found
                    </Table.Cell>
                  </Table.Row>
                )}
              </Table.Body>
            </Table.Content>
          </Table.ScrollContainer>
        </Table>
      </div>
    </div>
  );
}