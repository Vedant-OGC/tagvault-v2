import { useState, useEffect } from 'react';
import { ExternalLink, Info, ChevronLeft, ChevronRight, Trash2, Filter, SortAsc, SortDesc } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { getApprovedServers, Server } from "@/services/serverService";

interface ServerTableProps {
  searchValue: string;
  onOpenRemovalModal: () => void;
  onServerSelect?: (server: Server) => void;
}

export const ServerTable = ({ searchValue, onOpenRemovalModal, onServerSelect }: ServerTableProps) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState<'name' | 'members' | 'date'>('members');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [isLoading, setIsLoading] = useState(true);
  const [servers, setServers] = useState<Server[]>([]);
  const serversPerPage = 15;

  useEffect(() => {
    const loadServers = async () => {
      setIsLoading(true);
      try {
        const data = await getApprovedServers();
        setServers(data);
      } catch (error) {
        console.error('Failed to load servers:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadServers();
  }, []);

  // Filter and sort servers
  const filteredServers = servers
    .filter(server => 
      server.tagName.toLowerCase().includes(searchValue.toLowerCase()) ||
      server.description?.toLowerCase().includes(searchValue.toLowerCase())
    )
    .sort((a, b) => {
      let comparison = 0;
      switch (sortBy) {
        case 'name':
          comparison = a.tagName.localeCompare(b.tagName);
          break;
        case 'members':
          comparison = a.memberCount - b.memberCount;
          break;
        case 'date':
          comparison = new Date(a.submittedAt).getTime() - new Date(b.submittedAt).getTime();
          break;
      }
      return sortOrder === 'asc' ? comparison : -comparison;
    });

  const totalPages = Math.ceil(filteredServers.length / serversPerPage);
  const startIndex = (currentPage - 1) * serversPerPage;
  const paginatedServers = filteredServers.slice(startIndex, startIndex + serversPerPage);

  const handleSort = (newSortBy: typeof sortBy) => {
    if (sortBy === newSortBy) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(newSortBy);
      setSortOrder('desc');
    }
  };

  const SortIcon = ({ column }: { column: typeof sortBy }) => {
    if (sortBy !== column) return <Filter className="w-4 h-4 opacity-50" />;
    return sortOrder === 'asc' ? 
      <SortAsc className="w-4 h-4 text-primary" /> : 
      <SortDesc className="w-4 h-4 text-primary" />;
  };

  if (isLoading) {
    return (
      <div className="glass-card rounded-xl p-6">
        <div className="space-y-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex items-center space-x-4 p-4 animate-pulse">
              <div className="w-16 h-16 bg-muted/50 rounded-lg"></div>
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-muted/50 rounded w-1/4"></div>
                <div className="h-3 bg-muted/50 rounded w-1/3"></div>
              </div>
              <div className="w-20 h-4 bg-muted/50 rounded"></div>
              <div className="w-24 h-8 bg-muted/50 rounded"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <section id="directory" className="py-16">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold gradient-text mb-4">Server Directory</h2>
          <p className="text-muted-foreground text-lg">
            Discover and join amazing Discord communities
          </p>
        </div>

        <div className="glass-card rounded-xl overflow-hidden">
          {/* Table Header with Sorting */}
          <div className="p-6 border-b border-border/20">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex items-center space-x-4">
                <h3 className="text-lg font-semibold">
                  {filteredServers.length} Server{filteredServers.length !== 1 ? 's' : ''} Found
                </h3>
              </div>
              
              <div className="flex items-center space-x-2">
                <span className="text-sm text-muted-foreground">Sort by:</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleSort('name')}
                  className="flex items-center space-x-1"
                >
                  <span>Name</span>
                  <SortIcon column="name" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleSort('members')}
                  className="flex items-center space-x-1"
                >
                  <span>Members</span>
                  <SortIcon column="members" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleSort('date')}
                  className="flex items-center space-x-1"
                >
                  <span>Date</span>
                  <SortIcon column="date" />
                </Button>
              </div>
            </div>
          </div>

          {/* Table Content */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border/20 bg-muted/20">
                  <th className="text-left p-4 font-medium text-muted-foreground">Tag Preview</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Server Invite</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Server ID</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Members</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedServers.map((server, index) => (
                  <tr 
                    key={server.id}
                    className="border-b border-border/10 hover:bg-muted/10 transition-all duration-300 hover-lift group"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <td className="p-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-16 h-16 bg-gradient-primary rounded-lg flex items-center justify-center text-white font-bold text-lg group-hover:scale-105 transition-transform duration-300">
                          {server.tagName.slice(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <div className="font-semibold text-foreground">{server.tagName}</div>
                          {server.description && (
                            <div className="text-sm text-muted-foreground">{server.description}</div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <a 
                        href={`https://${server.serverInvite}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:text-primary/80 font-mono text-sm flex items-center space-x-1 transition-colors duration-300"
                      >
                        <span>{server.serverInvite}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </td>
                    <td className="p-4">
                      <span className="font-mono text-sm text-muted-foreground">{server.serverId}</span>
                    </td>
                    <td className="p-4">
                      <span className="font-semibold text-foreground">
                        {server.memberCount.toLocaleString()}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center space-x-2">
                        <Button
                          size="sm"
                          onClick={() => window.open(`https://${server.serverInvite}`, '_blank')}
                          className="bg-gradient-primary hover:opacity-90 border-0 rounded-md px-3 py-1 text-sm transition-all duration-300"
                        >
                          Join
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => onServerSelect?.(server)}
                          className="glass-button border-border/30 rounded-md px-3 py-1 text-sm"
                        >
                          <Info className="w-3 h-3" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="p-6 border-t border-border/20 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="glass-button border-border/30 rounded-md px-3 py-2"
              >
                <ChevronLeft className="w-4 h-4 mr-1" />
                Previous
              </Button>
              
              <span className="text-sm text-muted-foreground">
                Page {currentPage} of {totalPages}
              </span>
              
              <Button
                variant="outline"
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="glass-button border-border/30 rounded-md px-3 py-2"
              >
                Next
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

            <Button
              variant="destructive"
              onClick={onOpenRemovalModal}
              className="bg-destructive/80 hover:bg-destructive border-0 rounded-md px-4 py-2 text-sm"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Request Removal
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};