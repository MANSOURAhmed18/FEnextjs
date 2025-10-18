import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { WorkSites } from '../components/work-site/work-sites';

export interface WorkSiteData {
  _id?: string;
  name: string;
  location: string;
  note?: string;
  startDate?: string;
  endDate?: string;
  personnelAssignments?: { personnel: string; date: string }[];
  vehiculeAssignments?: { vehicule: string; date: string }[];
}

const API_URL = 'http://localhost:3000/chantier';

const WorkSitesPage = () => {
  const [workSites, setWorkSites] = useState<WorkSiteData[]>([]);

  const fetchWorkSites = async () => {
    try {
      const response = await axios.get<WorkSiteData[]>(API_URL);
      setWorkSites(response.data);
    } catch (error) {
      console.error('Error fetching work sites:', error);
    }
  };

  useEffect(() => {
    fetchWorkSites();
  }, []);

  const handleAddWorkSite = async (data: WorkSiteData) => {
    try {
      const response = await axios.post<WorkSiteData>(API_URL, {
        ...data,
        startDate: data.startDate ? new Date(data.startDate) : undefined,
        endDate: data.endDate ? new Date(data.endDate) : undefined,
      });
      setWorkSites(prev => [...prev, response.data]);
    } catch (error) {
      console.error('Error adding work site:', error);
    }
  };

  const handleEditWorkSite = async (data: WorkSiteData) => {
    if (!data._id) return;
    try {
      const response = await axios.patch<WorkSiteData>(`${API_URL}/${data._id}`, data);
      setWorkSites(prev => prev.map(w => (w._id === data._id ? response.data : w)));
    } catch (error) {
      console.error('Error editing work site:', error);
    }
  };

  const handleDeleteWorkSite = async (id: string) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setWorkSites(prev => prev.filter(w => w._id !== id));
    } catch (error) {
      console.error('Error deleting work site:', error);
    }
  };

  return (
    <WorkSites
      workSites={workSites}
      onAdd={handleAddWorkSite}
      onEdit={handleEditWorkSite}
      onDelete={handleDeleteWorkSite}
    />
  );
};

export default WorkSitesPage;
