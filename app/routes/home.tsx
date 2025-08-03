import type { Route } from "./+types/home";
import Navbar from "../components/Navbar";
import { resumes } from "constants/index";
import  ResumeCard from "~/components/ResumeCard";
import { useLocation, useNavigate } from "react-router";
import { usePuterStore } from "~/lib/puter";
import { useEffect } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Resumind" },
    { name: "description", content: "resume anlyzer app" },
  ];
}

export default function Home() {

    const { auth}= usePuterStore();
    const navigate = useNavigate();



    useEffect(() => {
        if (!auth.isAuthenticated) navigate('auth?next=/');
         }, [auth.isAuthenticated]);     //if user not authenticated then go to login page page
    

  return <main className="bg-[url('/images/bg-main.svg')]">
    <Navbar />
    <section className="main-section">
      <div className="page-heading py-16">
        <h1>Track Your Application & Resume Ratings</h1>
        <h2>Review your submissions and Check AI-Powered feedback</h2>
      </div>

    {resumes.length >0 && (
      <div className="resumes-section">
        {resumes.map((resume) =>(
          <ResumeCard key={resume.id} resume={resume} />

        ))}

      </div>
    )}
    </section>
  </main>;
}
