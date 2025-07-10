import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from "@/components/ui/button";

export const Privacy = () => {
  return (
    <div className="min-h-screen bg-gradient-hero">
      <div className="container mx-auto px-6 py-12">
        {/* Back Button */}
        <div className="mb-8">
          <Link to="/">
            <Button variant="outline" className="glass-button border-border/30 rounded-lg">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold gradient-text mb-4">Privacy Policy</h1>
          <p className="text-muted-foreground text-lg">
            How TagVault handles your information
          </p>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto glass-card rounded-xl p-8">
          <div className="prose prose-invert max-w-none">
            <p className="text-muted-foreground mb-6">
              <strong>Last updated:</strong> January 2024
            </p>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold gradient-text mb-4">Information We Collect</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  TagVault is a Discord server directory that displays publicly available information about Discord servers. We collect and display:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Server names and descriptions submitted by server owners</li>
                  <li>Public Discord server invite links</li>
                  <li>Server member counts (when publicly available)</li>
                  <li>Server icons and images (when provided)</li>
                </ul>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold gradient-text mb-4">How We Use Information</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  The information we collect is used solely to:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Display Discord servers in our public directory</li>
                  <li>Allow users to discover and join Discord communities</li>
                  <li>Provide search and filtering functionality</li>
                  <li>Maintain the quality and accuracy of our directory</li>
                </ul>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold gradient-text mb-4">Data Storage and Security</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  We take data security seriously:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>All data is stored securely and encrypted</li>
                  <li>We only store publicly available Discord server information</li>
                  <li>No personal user data is collected or stored</li>
                  <li>We do not track individual users or their activities</li>
                </ul>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold gradient-text mb-4">Server Removal</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Server owners can request removal of their servers at any time by:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Revoking the invite link listed on our directory</li>
                  <li>Contacting us directly with their server ID for manual removal</li>
                  <li>Using our removal request form on the main page</li>
                </ul>
                <p>
                  Removed servers are deleted from our directory within 24 hours of verification.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold gradient-text mb-4">Third-Party Services</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  TagVault may use third-party services for:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Website analytics and performance monitoring</li>
                  <li>Hosting and content delivery</li>
                  <li>Discord API integration for server validation</li>
                </ul>
                <p>
                  These services have their own privacy policies and data handling practices.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold gradient-text mb-4">Discord Affiliation</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  TagVault is not affiliated with Discord Inc. Discord is a registered trademark of Discord Inc. 
                  We are an independent service that helps users discover Discord communities.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold gradient-text mb-4">Changes to This Policy</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  We may update this Privacy Policy from time to time. Any changes will be posted on this page 
                  with an updated "Last updated" date. We encourage you to review this policy periodically.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold gradient-text mb-4">Contact Us</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  If you have any questions about this Privacy Policy or TagVault, please contact us through 
                  our social media channels listed on the main page.
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};