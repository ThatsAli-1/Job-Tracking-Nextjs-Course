"use client"
import { Column, JobApplication} from "@/lib/models/models.types";
import { Card, CardContent } from "./ui/card";

interface JobApplicationCardProps {
  job: JobApplication;
  columns: Column[];
}

export default function JobApplicationCard({
  job,
  columns,
}: JobApplicationCardProps) {
  return (
    <>
      <Card>
        <CardContent>
            <div>
                <div>
                    <h3>{job.position}</h3>
                </div>
            </div>
        </CardContent>
      </Card>
    </>
  );
}
