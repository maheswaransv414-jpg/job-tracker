import React from "react";

function JobCard({ job, onDelete }) {
  return (
    <div className="job-card">
      <h3>{job.company}</h3>
      <p><strong>Position:</strong> {job.position}</p>
      <p><strong>Status:</strong> {job.status}</p>
      <p><strong>Notes:</strong> {job.notes}</p>
      <button className="delete-btn" onClick={() => onDelete(job._id)}>Delete</button>
    </div>
  );
}

export default JobCard;
