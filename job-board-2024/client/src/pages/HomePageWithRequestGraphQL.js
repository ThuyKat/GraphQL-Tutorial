import JobList from "../components/JobList";
import { useEffect,useState } from "react";
import { getJobs } from "../lib/graphql/queries-request-graphql";

export default function HomePageWithRequestGraphQL(){
    const [jobs,setJobs] = useState([])
    useEffect(()=>{
        getJobs().then(setJobs)
    },[])
    console.log('[HomePage] jobs:',jobs)
    return(
        <div>
            <h1 className="title">
                Job Board
            </h1>
            <JobList jobs={jobs}/>
        </div>
    )
}