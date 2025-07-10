import tableData from '@/data/servers/table.json';

export interface Server {
  id: string;
  tagName: string;
  tagImageUrl: string;
  serverInvite: string;
  serverId: string;
  memberCount: number;
  description?: string;
  submittedAt: string;
}

export interface PendingServer {
  tagName: string;
  serverInvite: string;
  tagImageUrl: string;
  description?: string;
  submittedAt: string;
}

// Read approved servers from table.json
export const getApprovedServers = async (): Promise<Server[]> => {
  try {
    // In a real app, this would be an API call
    return tableData;
  } catch (error) {
    console.error('Failed to fetch servers:', error);
    return [];
  }
};

// Submit a new server to pending.json
export const submitServer = async (serverData: Omit<PendingServer, 'submittedAt'>): Promise<void> => {
  try {
    const newSubmission: PendingServer = {
      ...serverData,
      submittedAt: new Date().toISOString()
    };

    // In a real implementation, this would be an API call to append to pending.json
    // For now, we'll simulate the submission
    console.log('New server submission:', newSubmission);
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // In production, this would actually append to the pending.json file
    // via a backend API endpoint
  } catch (error) {
    console.error('Failed to submit server:', error);
    throw new Error('Failed to submit server');
  }
};