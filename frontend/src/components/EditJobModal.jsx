import { useState } from "react"


function EditJobModal ({job,onClose,onSave}) {

    const [form , setForm] = useState({
        company:job.company,
        job_title:job.job_title,
        link:job.link || "",
        status:job.status,
        notes:job.notes || ""

    })



    const handleChange = (e) =>{
        setForm({...form,[e.target.name]:e.target.value})
    }

    const handleSubmit = (e) =>{
        e.preventDefault();
        onSave(form);
    }

    return (
    <div className="overlay">
        <form onSubmit={handleSubmit}>
            <label>company name
            <input type="text" name="company" value={form.company} onChange={handleChange} />
            </label>
            <label>job title
            <input type="text" name="job_title" value={form.job_title} onChange={handleChange} />
            </label>
            <label>link
            <input type="text" name="link" value={form.link}  onChange={handleChange} />
            </label>
            <label>status
            <select name="status" value={form.status} onChange={handleChange}>
                <option value="applied">Applied</option>
                <option value="interview">Interview</option>
                <option value="offer">Offer</option>
                <option value="rejected">Rejected</option>
            </select>
            </label>
            <label>notes
            <input type="text" name="notes" value={form.notes} onChange={handleChange}/>
            </label>
            <button type="submit">Save</button>
            <button type="button" onClick={onClose}>Cancel</button>
        </form>
    </div>
    
    
    
    
    );






}



export default EditJobModal