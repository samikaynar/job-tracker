import { useState } from "react";


function EditJobModal({ job, onClose, onSave }) {

const [form, setForm] = useState({
  company: job.company,
  job_title: job.job_title,
  link: job.link || "",
  notes: job.notes || "",
});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };


 return (
    <div className="overlay">
      <form className="modal" onSubmit={handleSubmit}>
        <h2>Edit job</h2>

        <label>Company
          <input name="company" value={form.company} onChange={handleChange} required />
        </label>
        <label>Job title
          <input name="job_title" value={form.job_title} onChange={handleChange} required />
        </label>
        <label>Link
          <input name="link" value={form.link} onChange={handleChange} />
        </label>
        <label>Notes
          <input name="notes" value={form.notes} onChange={handleChange} />
        </label>

        <div className="modal-buttons">
          <button type="button" onClick={onClose}>Cancel</button>
          <button type="submit">Save</button>
        </div>
      </form>
    </div>
  );

}
export default EditJobModal;