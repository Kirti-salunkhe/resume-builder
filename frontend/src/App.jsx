import React, { useEffect, useState } from 'react'
import jsPDF from 'jspdf'
import axios from "axios"

const App = () => {
  const [resumeData,setResumeData]=useState({})
  const [resume,setResume]=useState("")

  const downloadPDF=()=>{
    const doc = new jsPDF()
    doc.setFontSize(10)
    doc.text(resume, 15, 15, { maxWidth: 180 })
    doc.save('resume.pdf')
  }
  const handleInputChange=(e)=>{
    const {name ,value } =e.target
    setResumeData({...resumeData,[name]:value})
  }
  
  const buildResume=async()=>{
    await axios.post("http://127.0.0.1:8000/resume",resumeData)
              .then(res=>setResume(res.data.resume))
              .catch(err=>console.log(err))
  }

  return (
    <div className='w-full min-h-screen flex items-start justify-center gap-8 bg-gradient-to-br from-blue-50 to-indigo-100 p-8'>
      <div className='right shadow-2xl rounded-xl p-8 bg-white w-full max-w-2xl max-h-[calc(100vh-4rem)] overflow-y-auto'>
        <h2 className='text-2xl font-bold text-gray-800 mb-6'>Resume Builder</h2>
        <div className='mb-4'>
          <label className='block text-sm font-medium text-gray-700 mb-2'>Enter your name</label>
          <input name="name" onChange={handleInputChange} type="text" className='w-full h-11 rounded-lg border border-gray-300 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all'></input>
        </div>
        <div className='mb-4'>
          <label className='block text-sm font-medium text-gray-700 mb-2'>Enter your email</label>
          <input name="email" onChange={handleInputChange} type="email" className='w-full h-11 rounded-lg border border-gray-300 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all'></input>
        </div>
        <div className='mb-4'>
          <label className='block text-sm font-medium text-gray-700 mb-2'>Enter phone number</label>
          <input name="phone" onChange={handleInputChange} type="text" className='w-full h-11 rounded-lg border border-gray-300 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all'></input>
        </div>
        <div className='mb-4'>
          <label className='block text-sm font-medium text-gray-700 mb-2'>Location</label>
          <input name="location" onChange={handleInputChange} type="text" className='w-full h-11 rounded-lg border border-gray-300 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all'></input>
        </div>
        <div className='mb-4'>
          <label className='block text-sm font-medium text-gray-700 mb-2'>Job Role</label>
          <input name="jobRole" onChange={handleInputChange} type="text" className='w-full h-11 rounded-lg border border-gray-300 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all'></input>
        </div>
        <div className='mb-4'>
          <label className='block text-sm font-medium text-gray-700 mb-2'>Skills</label>
          <textarea name="skills" onChange={handleInputChange} className='w-full h-20 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-all'></textarea>
        </div>
        <div className='mb-4'>
          <label className='block text-sm font-medium text-gray-700 mb-2'>Experience</label>
          <textarea name="experience" onChange={handleInputChange} className='w-full h-24 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-all'></textarea>
        </div>
        <div className='mb-4'>
          <label className='block text-sm font-medium text-gray-700 mb-2'>Projects</label>
          <textarea name="projects" onChange={handleInputChange} className='w-full h-24 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-all'></textarea>
        </div>
        <div className='mb-4'>
          <label className='block text-sm font-medium text-gray-700 mb-2'>Education</label>
          <textarea name="education" onChange={handleInputChange} className='w-full h-20 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-all'></textarea>
        </div>
        <div className='mb-4'>
          <label className='block text-sm font-medium text-gray-700 mb-2'>Certifications (Optional)</label>
          <textarea name="certifications" onChange={handleInputChange} className='w-full h-20 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-all'></textarea>
        </div>
         <button onClick={buildResume} className='w-full px-6 py-3 rounded-lg bg-blue-600 text-white text-lg font-semibold hover:bg-blue-700 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all shadow-lg hover:shadow-xl'>Build Your Resume</button>
      </div>
      <div className='left shadow-2xl rounded-xl bg-white p-6 w-full max-w-2xl h-[calc(100vh-4rem)] '>
       {resume ? (
        <div className='w-full h-full flex flex-col gap-4'>
            <textarea value={resume} onChange={(e)=>setResume(e.target.value)} className='w-full flex-1 border border-gray-200 bg-gray-50 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm resize-none overflow-y-auto' placeholder='Generated resume will appear here...'></textarea>
            <button onClick={downloadPDF} className='w-full px-6 py-3 rounded-lg bg-green-600 text-white font-semibold hover:bg-green-700 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-all shadow-lg hover:shadow-xl'>Download Resume</button>
          </div>
        ) : (
          <div className='flex items-center justify-center h-full overflow-hidden text-gray-400'>
            <p className='text-center'>Your generated resume will appear here...</p>
          </div>
        )}
      </div>    
    </div>
  )
}

export default App
