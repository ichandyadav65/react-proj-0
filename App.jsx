import React from 'react'
import Card from './card'

const App = () => {

const jobs = [
  {
    brandLogo: "https://static.vecteezy.com/system/resources/previews/014/018/561/non_2x/amazon-logo-on-transparent-background-free-vector.jpg",
    name: "Amazon",
    datePosted: "5 days ago",
    post: "Senior UI/UX Designer",
    tag1: "Part Time",
    tag2: "Senior Level",
    salary: "$120/hr",
    location: "Mumbai, India",
    
    
  },
  {
    brandLogo: "https://www.bing.com/th/id/OIP.KQeUzJ4a2lwF-sxRdmWNfQHaHa?w=240&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=ImgMag&rm=2",
    name: "Google",
    datePosted: "30 days ago",
    post: "Graphic Designer",
    tag1: "Part Time",
    tag2: "Flexible Schedule",
    salary: "$150-220K",
    location: "Delhi, India"
  },
  {
    brandLogo: "https://tse1.mm.bing.net/th/id/OIP.6vAaXFqh_Vq-NtE78gM60gHaDt?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    datePosted: "5 days ago",
    post: "Graphic Designer",
    tag1: "Full-Time",
    tag2: "Office",
    salary: "$200-250K",
    location: "Delhi, India"
  },
  {
    brandLogo: "https://www.bing.com/th/id/OIP.ihabIiVh1TA5oaTAcI6BEQHaE8?w=222&h=152&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=ImgMag&rm=2",
    name: "Microsoft",
    datePosted: "2 days ago",
    post: "Product Designer",
    tag1: "Full-Time",
    tag2: "Senior Level",
    salary: "$180-230K",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://www.bing.com/th/id/OIP.2oA_-VqirKk69wOnywEjhgHaGB?w=193&h=157&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=ImgAns&rm=2",
    name: "Apple",
    datePosted: "10 days ago",
    post: "UX Researcher",
    tag1: "Full-Time",
    tag2: "Mid Level",
    salary: "$140-190K",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://logodix.com/logo/2209501.jpg",
    name: "Netflix",
    datePosted: "1 day ago",
    post: "Motion Graphics Designer",
    tag1: "Contract",
    tag2: "Senior Level",
    salary: "$95/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://www.bing.com/th/id/OIP.46oHP7Q3VyjR17ON4siazQHaHa?w=118&h=128&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=ImgAns&rm=2",
    name: "Adobe",
    datePosted: "7 days ago",
    post: "Visual Designer",
    tag1: "Full-Time",
    tag2: "Junior Level",
    salary: "$80-110K",
    location: "Noida, India"
  },
  {
    brandLogo: "https://i.pinimg.com/originals/bd/3f/1c/bd3f1cb0973e3a79c894541d19855f64.png",
    name: "Spotify",
    datePosted: "3 days ago",
    post: "Product Designer",
    tag1: "Remote",
    tag2: "Mid Level",
    salary: "$130-160K",
    location: "Pune, India"
  },
  {
    brandLogo: "https://www.bing.com/th/id/OIP.4SpRYXxcSEMmfj0lmzdvyQHaFj?w=144&h=128&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=ImgAns&rm=2",
    name: "Meta",
    datePosted: "15 days ago",
    post: "Interaction Designer",
    tag1: "Full-Time",
    tag2: "Senior Level",
    salary: "$190-240K",
    location: "Gurugram, India"
  },
  {
    brandLogo: "https://www.bing.com/th/id/OIP.gYKu9WKsZuoIHu2CZ6J-0AHaEK?w=270&h=152&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=ImgMag&rm=2",
    name: "Airbnb",
    datePosted: "20 days ago",
    post: "UI Designer",
    tag1: "Part Time",
    tag2: "Junior Level",
    salary: "$60/hr",
    location: "Chennai, India"
  }
];
console.log(jobs);

  return (
    <div className='parent'>

{jobs.map(function(job){
  return <Card company={job.name} post={job.post} tag1={job.tag1} tag2={job.tag2} date={job.datePosted} salary={job.salary} location={job.location} brandLogo={job.brandLogo}/>   // ⬅ agar property 'name' hai to 'companyName' undefined dega
})}

    </div>
  )
}

export default App
