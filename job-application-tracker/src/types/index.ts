export interface JobApplication {
    id: number;
    companyName: string;
    role: string;
    status: 'Applied' | 'Interviewing' | 'Offer' | 'Rejected';
    dateApplied: string;
    extraDetails?: string;
}