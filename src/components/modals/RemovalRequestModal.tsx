import { useState } from 'react';
import { X, Mail, Shield, Trash2 } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

interface RemovalRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RemovalRequestModal = ({ isOpen, onClose }: RemovalRequestModalProps) => {
  const [method, setMethod] = useState<'revoke' | 'email' | null>(null);
  const [emailData, setEmailData] = useState({
    serverId: '',
    reason: '',
    contactEmail: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!emailData.serverId || !emailData.contactEmail) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      toast({
        title: "Removal Request Submitted",
        description: "We'll contact you within 24 hours for verification.",
      });

      setEmailData({ serverId: '', reason: '', contactEmail: '' });
      setMethod(null);
      onClose();
    } catch (error) {
      toast({
        title: "Submission Failed",
        description: "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-background/80 backdrop-blur-md"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative w-full max-w-lg glass-card rounded-xl p-6 animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold gradient-text">Request Removal</h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="hover:bg-muted/20 rounded-lg p-2"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {!method ? (
          /* Method Selection */
          <div className="space-y-4">
            <p className="text-muted-foreground mb-6">
              If you would like to have your server removed from this page, you can:
            </p>

            {/* Method 1: Revoke Invite */}
            <div 
              onClick={() => setMethod('revoke')}
              className="glass-card p-6 rounded-lg cursor-pointer hover-lift transition-all duration-300 border border-border/20 hover:border-primary/30"
            >
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-green-500/20 rounded-lg">
                  <Shield className="w-6 h-6 text-green-400" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-green-400 mb-2">Automatic Removal</h3>
                  <p className="text-sm text-muted-foreground">
                    Revoke the invite listed on this page and disable the server widget in server settings. 
                    This page removes invalid invites automatically after a few hours.
                  </p>
                  <div className="mt-3">
                    <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded-full">
                      Recommended
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Method 2: Email Request */}
            <div 
              onClick={() => setMethod('email')}
              className="glass-card p-6 rounded-lg cursor-pointer hover-lift transition-all duration-300 border border-border/20 hover:border-primary/30"
            >
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-blue-500/20 rounded-lg">
                  <Mail className="w-6 h-6 text-blue-400" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-blue-400 mb-2">Manual Removal</h3>
                  <p className="text-sm text-muted-foreground">
                    Send a removal request with your Server ID. We'll ask you to add a verification text 
                    to your server description before removing it.
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : method === 'revoke' ? (
          /* Revoke Instructions */
          <div className="space-y-6">
            <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-3">
                <Shield className="w-5 h-5 text-green-400" />
                <h3 className="font-semibold text-green-400">Automatic Removal Process</h3>
              </div>
              <div className="space-y-3 text-sm text-muted-foreground">
                <p><strong>Step 1:</strong> Go to your Discord server settings</p>
                <p><strong>Step 2:</strong> Navigate to "Invites" and delete the invite link listed on this page</p>
                <p><strong>Step 3:</strong> Go to "Widget" settings and disable the server widget</p>
                <p><strong>Step 4:</strong> Your server will be automatically removed within 6-12 hours</p>
              </div>
            </div>

            <div className="bg-muted/20 rounded-lg p-4">
              <p className="text-sm text-muted-foreground">
                <strong>Note:</strong> This method is fastest and doesn't require manual verification. 
                Your server will be removed as soon as our system detects the invalid invite.
              </p>
            </div>

            <div className="flex space-x-3">
              <Button
                onClick={() => setMethod(null)}
                variant="outline"
                className="flex-1 glass-button border-border/30 rounded-lg"
              >
                Back
              </Button>
              <Button
                onClick={onClose}
                className="flex-1 bg-gradient-primary hover:opacity-90 border-0 rounded-lg"
              >
                Got It
              </Button>
            </div>
          </div>
        ) : (
          /* Email Form */
          <form onSubmit={handleEmailSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Server ID <span className="text-destructive">*</span>
              </label>
              <input
                type="text"
                value={emailData.serverId}
                onChange={(e) => setEmailData(prev => ({ ...prev, serverId: e.target.value }))}
                placeholder="123456789012345678"
                className="w-full px-4 py-3 glass-card border-0 rounded-lg bg-input/50 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-300"
                required
              />
              <p className="text-xs text-muted-foreground mt-1">
                Find this in Server Settings → General → Server ID
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Contact Email <span className="text-destructive">*</span>
              </label>
              <input
                type="email"
                value={emailData.contactEmail}
                onChange={(e) => setEmailData(prev => ({ ...prev, contactEmail: e.target.value }))}
                placeholder="your@email.com"
                className="w-full px-4 py-3 glass-card border-0 rounded-lg bg-input/50 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-300"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Reason for Removal (Optional)
              </label>
              <textarea
                value={emailData.reason}
                onChange={(e) => setEmailData(prev => ({ ...prev, reason: e.target.value }))}
                placeholder="Optional: Why do you want to remove your server?"
                rows={3}
                className="w-full px-4 py-3 glass-card border-0 rounded-lg bg-input/50 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-300 resize-none"
              />
            </div>

            <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
              <p className="text-sm text-blue-400 font-medium mb-2">Verification Process:</p>
              <p className="text-xs text-muted-foreground">
                After submission, we'll email you a verification code to add to your server description. 
                Once verified, your server will be removed within 24 hours.
              </p>
            </div>

            <div className="flex space-x-3">
              <Button
                type="button"
                onClick={() => setMethod(null)}
                variant="outline"
                className="flex-1 glass-button border-border/30 rounded-lg"
              >
                Back
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 bg-destructive hover:bg-destructive/90 border-0 rounded-lg"
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center">
                    <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
                    Submitting...
                  </div>
                ) : (
                  <div className="flex items-center justify-center">
                    <Trash2 className="w-4 h-4 mr-2" />
                    Submit Request
                  </div>
                )}
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};