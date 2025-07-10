import { useState } from 'react';
import { X, Upload, Check, AlertCircle } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { submitServer } from "@/services/serverService";

interface ServerSubmissionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ServerSubmissionModal = ({ isOpen, onClose }: ServerSubmissionModalProps) => {
  const [formData, setFormData] = useState({
    tagName: '',
    serverInvite: '',
    tagImageUrl: '',
    description: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { toast } = useToast();

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.tagName.trim()) {
      newErrors.tagName = 'Tag name is required';
    }

    if (!formData.serverInvite.trim()) {
      newErrors.serverInvite = 'Server invite is required';
    } else if (!formData.serverInvite.includes('discord.gg/')) {
      newErrors.serverInvite = 'Please enter a valid Discord invite link';
    }

    if (formData.tagImageUrl && !isValidUrl(formData.tagImageUrl)) {
      newErrors.tagImageUrl = 'Please enter a valid image URL';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const isValidUrl = (url: string) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      await submitServer({
        tagName: formData.tagName,
        serverInvite: formData.serverInvite,
        tagImageUrl: formData.tagImageUrl,
        description: formData.description
      });
      
      toast({
        title: "Submission received. Awaiting approval!",
        description: "Your server will be reviewed and added to the directory soon.",
      });

      setFormData({ tagName: '', serverInvite: '', tagImageUrl: '', description: '' });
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

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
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
      <div className="relative w-full max-w-md glass-card rounded-xl p-6 animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold gradient-text">Submit Server</h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="hover:bg-muted/20 rounded-lg p-2"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Tag Name */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Tag Name <span className="text-destructive">*</span>
            </label>
            <input
              type="text"
              value={formData.tagName}
              onChange={(e) => handleChange('tagName', e.target.value)}
              placeholder="e.g., Gaming Hub"
              className={`w-full px-4 py-3 glass-card border-0 rounded-lg bg-input/50 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-300 ${
                errors.tagName ? 'ring-2 ring-destructive/50' : ''
              }`}
            />
            {errors.tagName && (
              <p className="text-destructive text-sm mt-1 flex items-center">
                <AlertCircle className="w-4 h-4 mr-1" />
                {errors.tagName}
              </p>
            )}
          </div>

          {/* Server Invite */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Permanent Server Invite <span className="text-destructive">*</span>
            </label>
            <input
              type="url"
              value={formData.serverInvite}
              onChange={(e) => handleChange('serverInvite', e.target.value)}
              placeholder="discord.gg/yourserver"
              className={`w-full px-4 py-3 glass-card border-0 rounded-lg bg-input/50 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-300 ${
                errors.serverInvite ? 'ring-2 ring-destructive/50' : ''
              }`}
            />
            {errors.serverInvite && (
              <p className="text-destructive text-sm mt-1 flex items-center">
                <AlertCircle className="w-4 h-4 mr-1" />
                {errors.serverInvite}
              </p>
            )}
          </div>

          {/* Tag Image URL */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Tag Image URL (Optional)
            </label>
            <input
              type="url"
              value={formData.tagImageUrl}
              onChange={(e) => handleChange('tagImageUrl', e.target.value)}
              placeholder="https://example.com/image.png"
              className={`w-full px-4 py-3 glass-card border-0 rounded-lg bg-input/50 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-300 ${
                errors.tagImageUrl ? 'ring-2 ring-destructive/50' : ''
              }`}
            />
            {errors.tagImageUrl && (
              <p className="text-destructive text-sm mt-1 flex items-center">
                <AlertCircle className="w-4 h-4 mr-1" />
                {errors.tagImageUrl}
              </p>
            )}
            {formData.tagImageUrl && isValidUrl(formData.tagImageUrl) && (
              <div className="mt-2">
                <img 
                  src={formData.tagImageUrl} 
                  alt="Preview" 
                  className="w-16 h-16 rounded-lg object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
              </div>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Server Description (Optional)
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              placeholder="Brief description of your server..."
              rows={3}
              className="w-full px-4 py-3 glass-card border-0 rounded-lg bg-input/50 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-300 resize-none"
            />
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-primary hover:opacity-90 border-0 rounded-lg px-6 py-3 font-medium transition-all duration-300 disabled:opacity-50"
          >
            {isSubmitting ? (
              <div className="flex items-center justify-center">
                <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
                Submitting...
              </div>
            ) : (
              <div className="flex items-center justify-center">
                <Upload className="w-5 h-5 mr-2" />
                Submit Server
              </div>
            )}
          </Button>
        </form>

        {/* Info */}
        <div className="mt-6 p-4 bg-muted/20 rounded-lg">
          <div className="flex items-start space-x-2">
            <Check className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
            <div className="text-sm text-muted-foreground">
              <p className="font-medium mb-1">Submission Guidelines:</p>
              <ul className="space-y-1 text-xs">
                <li>• Server must be family-friendly</li>
                <li>• Invite link must be permanent</li>
                <li>• No NSFW content allowed</li>
                <li>• Review takes 24-48 hours</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};