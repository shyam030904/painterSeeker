import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface PainterProfile {
  _id: string;
  userId: any;
  businessName: string;
  description: string;
  serviceTypes: string[];
  experience: number;
  hourlyRate: number;
  serviceAreas: string[];
  rating: number;
  totalReviews: number;
  completedJobs: number;
}

@Injectable({
  providedIn: 'root'
})
export class PainterService {
  constructor(private http: HttpClient) {}

  createProfile(profileData: any): Observable<{ success: boolean; profile: PainterProfile }> {
    return this.http.post<{ success: boolean; profile: PainterProfile }>(`${environment.apiUrl}/painters/profile`, profileData);
  }

  updateProfile(profileData: any): Observable<{ success: boolean; profile: PainterProfile }> {
    return this.http.put<{ success: boolean; profile: PainterProfile }>(`${environment.apiUrl}/painters/profile`, profileData);
  }

  getProfile(id?: string): Observable<{ success: boolean; profile: PainterProfile }> {
    const url = id ? `${environment.apiUrl}/painters/profile/${id}` : `${environment.apiUrl}/painters/profile`;
    return this.http.get<{ success: boolean; profile: PainterProfile }>(url);
  }

  searchPainters(filters: any): Observable<{ success: boolean; painters: PainterProfile[]; pagination: any }> {
    return this.http.get<{ success: boolean; painters: PainterProfile[]; pagination: any }>(`${environment.apiUrl}/painters`, { params: filters });
  }
}