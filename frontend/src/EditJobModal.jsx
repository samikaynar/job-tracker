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
            <input type="text" name="company" value={form.company} onChange={handleChange} />
            <input type="text" name="job_title" value={form.job_title} onChange={handleChange} />
            <input type="text" name="link" value={form.link}  onChange={handleChange} />
            <select name="status" value={form.status} onChange={handleChange}>
                <option value="applied">Applied</option>
                <option value="interview">Interview</option>
                <option value="offer">Offer</option>
                <option value="rejected">Rejected</option>
            </select>
            <input type="text" name="notes" value={form.notes} onChange={handleChange}/>
            <button type="submit">Save</button>
            <button type="button" onClick={onClose}>Cancel</button>
        </form>
    </div>
    
    
    
    
    );






}



export default EditJobModal